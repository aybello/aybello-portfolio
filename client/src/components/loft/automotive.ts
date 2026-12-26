import * as THREE from "three";

// A pair of long light panels and a cool skylight in reflection space.
// Parallax across the body keeps the reflections moving on an orthographic
// camera. No environment textures, secondary renders or animation callbacks.
const reflection = /* glsl */ `
  vec3 ray = reflect(-geometryViewDir, normal) * mat3(viewMatrix);
  ray = normalize(ray + carPoint * vec3(.17, .24, .17));
  float edge = 1.0 - clamp(dot(normal, geometryViewDir), 0.0, 1.0);
  float daylight = 1.0;
  #if NUM_HEMI_LIGHTS > 0
    daylight = clamp(.18 + .49 * hemisphereLights[0].skyColor.r, .25, 1.0);
  #endif
  float sky = smoothstep(.06, .87, ray.y);
  float strip = 1.0 - smoothstep(.018, .078, abs(ray.y - .33 - .115 * ray.x));
  float windowLight = 1.0 - smoothstep(.029, .151, abs(ray.x + .48 + .11 * ray.z));
  windowLight *= smoothstep(.18, .43, ray.y);
  vec3 illumination = vec3(.39, .57, .84) * sky * .20
                    + vec3(1., .95, .84) * strip
                    + vec3(.83, .95, 1.) * windowLight;
  // The low, warm wall bounces across the doors beneath the clearcoat.
  float wall = 1. - smoothstep(.035, .14, abs(ray.y + .16 - .1 * ray.x));
  illumination += vec3(.40, .27, .19) * wall * finishParams.y * 1.5;
  illumination *= mix(vec3(1.), vec3(1.05, .56, .54), diffuseColor.r - diffuseColor.b);
  outgoingLight *= mix(1. - finishParams.y, 1., smoothstep(.13, .72, carPoint.y));
  outgoingLight += daylight * finishParams.x *
    (illumination * (.48 + edge * edge) + .097 * edge * edge);
`;

export function finishCar(group: THREE.Group): void {
  function polish(
    material: THREE.MeshStandardMaterial,
    strength: number,
    shade = 0
  ) {
    material.onBeforeCompile = shader => {
      shader.uniforms.finishParams = {
        value: new THREE.Vector2(strength, shade),
      };
      shader.vertexShader =
        "varying vec3 carPoint;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\ncarPoint = position;"
        );
      shader.fragmentShader =
        "varying vec3 carPoint;\nuniform vec2 finishParams;\n" +
        shader.fragmentShader.replace(
          "#include <opaque_fragment>",
          reflection + "\n#include <opaque_fragment>"
        );
    };
    material.customProgramCacheKey = () => "loft-reflections-v1";
  }

  for (const child of group.children) {
    if (!(child instanceof THREE.Mesh)) continue;
    const mat = child.material;
    if (!(mat instanceof THREE.MeshStandardMaterial)) continue;
    switch (mat.name) {
      case "paint":
        mat.color.setHex(0xed0011);
        mat.roughness = 0.19;
        polish(mat, 0.18, 0.62);
        break;
      case "glass":
        mat.color.setHex(0x0b1721);
        mat.opacity = 0.9;
        polish(mat, 0.17);
        break;
      case "roof":
        polish(mat, 0.19);
        break;
      case "chrome":
        mat.metalness = 0.78;
        mat.emissive.setHex(0x272831);
        polish(mat, 0.87);
        break;
      case "silver":
      case "alloy":
        polish(mat, 0.65);
        break;
      case "rubber":
        mat.color.setHex(0x111216);
        break;
    }
  }
}
