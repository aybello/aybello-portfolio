import { useId } from "react";

type Point = [number, number, number];
type Paint = [top: string, west: string, east: string];
const ink = "#172d30";
const cream = "#fff9e9";
const ember = "#f75a2b";
const cement: Paint = ["#fff9e9", "#e4dfce", "#a2b4ab"];
const steel: Paint = ["#90b6b4", "#42656a", "#233e46"];
const iron: Paint = ["#456568", "#203d41", "#14292f"];
const clay: Paint = ["#ff9e64", "#f75a2b", "#a7371d"];
const units = (n: number) => Array.from({ length: n }, (_, i) => i);
const slope = Math.sqrt(3) / 2;
const project = ([x, y, z]: Point) => [
  339 + (x - y) * slope,
  112 + (x + y) / 2 - z,
];
const round = (n: number) => Number(n.toFixed(2));
const pos = (p: Point) => project(p).map(round).join(",");
const path = (pts: Point[]) => pts.map(pos).join(" ");
const seat = (p: Point) => "translate(" + pos(p) + ")";
const isoY = 1 / Math.sqrt(3);

function block(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  paint: Paint = cement
) {
  const a: Point = [x, y, z + h];
  const b: Point = [x + w, y, z + h];
  const c: Point = [x + w, y + d, z + h];
  const e: Point = [x, y + d, z + h];
  const foot: Point = [x + w, y + d, z];
  return (
    <g>
      <polygon fill={paint[1]} points={path([e, c, foot, [x, y + d, z]])} />
      <polygon fill={paint[2]} points={path([c, b, [x + w, y, z], foot])} />
      <polygon fill={paint[0]} points={path([a, b, c, e])} />
    </g>
  );
}

function pad(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  fill: string,
  edge = "none"
) {
  return (
    <polygon
      fill={fill}
      stroke={edge}
      points={path([
        [x, y, z],
        [x + w, y, z],
        [x + w, y + d, z],
        [x, y + d, z],
      ])}
    />
  );
}

// local horizontal coordinate follows the facade, local vertical runs up the wall
function wall(x: number, y: number, z: number, east = false) {
  return (
    seat([x, y, z]) +
    " matrix(" +
    [slope, east ? -0.5 : 0.5, 0, -1, 0, 0].join(" ") +
    ")"
  );
}

function rail(a: Point, b: Point, panels: number, height = 11) {
  const along = (t: number, h: number): Point => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t + h,
  ];
  return (
    <g fill="none" strokeLinecap="round">
      {units(panels + 1).map(i => (
        <polyline
          key={i}
          points={path([along(i / panels, 0), along(i / panels, height)])}
          stroke={ember}
          strokeWidth="1.65"
        />
      ))}
      <polyline
        points={path([along(0, height / 2), along(1, height / 2)])}
        stroke="#c44925"
        strokeWidth="1.1"
      />
      <polyline
        points={path([along(0, height), along(1, height)])}
        stroke={ember}
        strokeWidth="2.1"
      />
    </g>
  );
}

function pipe(
  pts: Point[],
  width: number,
  tone = "#598b91",
  shine = "#b2d9d4"
) {
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <polyline points={path(pts)} stroke={ink} strokeWidth={width + 2.1} />
      <polyline points={path(pts)} stroke={tone} strokeWidth={width} />
      <polyline
        points={path(pts)}
        transform={"translate(0 " + -width * 0.23 + ")"}
        stroke={shine}
        strokeWidth={width * 0.27}
      />
    </g>
  );
}

function flange(point: Point, r: number, yAxis = false, tone = "#d1e0d6") {
  return (
    <g
      transform={seat(point) + " rotate(" + (yAxis ? -30 : 30) + ")"}
      strokeWidth="1"
    >
      <ellipse rx={r * 0.48} ry={r} fill={tone} />
      <ellipse cx="2.6" rx={r * 0.47} ry={r} fill="#3b555a" />
      <path
        d={`M1.8 ${-r * 0.68} l1 .12 M1.8 ${r * 0.68} l1 .12`}
        stroke={cream}
        strokeWidth="1.25"
      />
    </g>
  );
}

function gate(point: Point) {
  return (
    <g transform={seat(point)}>
      <path d="M-5 2 L-5 -6 L-2 -9 H2 L5 -6 V2 L0 5Z" fill="#779e9d" />
      <path d="M0 -6V-16" strokeWidth="2.5" />
      <path d="M-4 -8H4" stroke={ink} strokeWidth="2.5" />
      <ellipse
        cy="-16"
        rx="8"
        ry="4"
        stroke="#95391f"
        strokeWidth="3.7"
        fill="none"
      />
      <path d="M-7 -16H7 M-2 -19L2 -13" stroke={ember} strokeWidth="1.8" />
      <ellipse
        cy="-16"
        rx="8"
        ry="4"
        stroke={ember}
        strokeWidth="2.2"
        fill="none"
      />
    </g>
  );
}

function poplar(x: number, y: number, h: number) {
  return (
    <g transform={seat([x, y, 0]) + " scale(" + h / 80 + ")"}>
      <path
        d="M-6 0 Q15 -17 37 -15 Q27 -3 1 3Z"
        fill="#183b37"
        stroke="none"
        opacity=".18"
      />
      <path d="M-1 1L-3 -30H2L1 1Z" fill="#62523b" />
      <path
        d="M-2 -10 C-14 -12 -16 -29 -12 -44 Q-9 -64 0 -80 Q11 -64 12 -42 Q18 -17 2 -10Z"
        fill="#1a5348"
      />
      <path
        d="M-6 -16Q-15 -30 -10 -44Q-8 -60 0 -78Q4 -69 0 -53L-4 -43L0 -45L-3 -32L1 -34L-3 -19Z"
        stroke="none"
        fill="#76aa79"
      />
      <path
        d="M0 -9L2 -51M1 -21L8 -32M1 -30L-5 -38M2 -41L8 -50"
        fill="none"
        stroke={ink}
        strokeWidth="1"
      />
      <path
        d="M-9 -42L-7 -50M-6 -55L-3 -63M-9 -25L-10 -30"
        stroke="#cfda92"
        fill="none"
        strokeWidth="2"
      />
    </g>
  );
}

function operator(x: number, y: number, z: number) {
  return (
    <g transform={seat([x, y, z])}>
      <ellipse
        rx="9"
        ry="2.8"
        cx="4"
        cy="1"
        fill={ink}
        opacity=".2"
        stroke="none"
      />
      <path d="M-2 -11L-3 0H-4 M1 -11L2 -1H4" strokeWidth="3.5" fill="none" />
      <path
        d="M-3 -18L-5 -11L-4 -8M2 -18L5 -12"
        stroke={ink}
        strokeWidth="2.6"
        fill="none"
      />
      <path
        d="M-4 -18Q0 -21 3 -18L3 -10L-3 -9Z"
        strokeWidth=".9"
        fill={ember}
      />
      <path
        d="M-3 -13L3 -14M-1.8 -18L-1 -14"
        stroke="#fff4b2"
        fill="none"
        strokeWidth="1.3"
      />
      <circle cy="-21" r="2.7" fill="#bd7957" />
      <path
        d="M-3 -21Q-3 -27 2 -25L4 -22L-2 -21L-5 -22Z"
        fill={cream}
        strokeWidth=".9"
      />
    </g>
  );
}

function PlantHouse() {
  return (
    <g>
      {pad(15, 2, 0.1, 145, 76, "#617d76", "none")}
      {block(16, 9, 0, 117, 76, 5, steel)}
      {block(19, 12, 5, 111, 70, 75)}
      <g transform={wall(19, 82, 5)}>
        {units(10).map(i => (
          <path
            key={i}
            d={`M${6 + i * 11} 2v71`}
            stroke="#9caa9f"
            strokeWidth=".65"
          />
        ))}
        <rect x="4" y="46" width="102" height="23" fill={ink} />
        {units(9).map(i => (
          <g key={i} transform={`translate(${6.2 + i * 11} 48)`} stroke="none">
            <rect
              width="8.8"
              height="18.5"
              fill={i === 1 || i === 4 ? "#f08953" : "#508084"}
            />
            <path d="M0 15 L8.8 5 V9 L0 18Z" fill="#c2dfd6" opacity=".3" />
            <path d="M0 6H9" stroke={ink} />
          </g>
        ))}
        <rect x="8" width="36" height="35" fill="#839f9a" strokeWidth="2" />
        {units(8).map(i => (
          <path
            key={i}
            d={`M9 ${3.9 + i * 4}h34`}
            stroke="#405e60"
            strokeWidth="1"
          />
        ))}
        <rect x="53" y="0" width="15" height="31" fill={ink} />
        <rect x="54" y="1" width="12" height="29" fill={ember} />
        <rect x="56" y="16" width="8" height="11" fill={ink} />
        <path d="M63 12H65" stroke={cream} />
        <rect x="77" y="10" width="27" height="20" fill={ink} />
        {units(5).map(i => (
          <path
            key={i}
            d={`M79 ${13 + i * 3.4}h23`}
            stroke="#769595"
            strokeWidth="1.5"
          />
        ))}
      </g>
      <g transform={wall(130, 82, 5, true)}>
        <rect x="4" y="46" width="62" height="23" fill={ink} />
        {units(6).map(i => (
          <rect
            key={i}
            x={6 + i * 10}
            y="47.7"
            width="8.2"
            height="18.7"
            fill="#426667"
            strokeWidth=".6"
          />
        ))}
        <path
          d="M5 53H66M14 0V46M28 0V46M42 0V46M56 0V46"
          strokeWidth=".7"
          stroke="#667e76"
        />
      </g>
      {block(16, 9, 78, 117, 76, 5, iron)}
      {block(15, 8, 83, 119, 78, 4)}
      {pad(20, 13, 87.05, 109, 68, "#bfd0c4", ink)}
      {block(44, 19, 87.1, 74, 24, 9, cement)}
      {[58, 81, 104].map(x => (
        <g key={x} transform={seat([x, 31, 96.1]) + " scale(1 .57735)"}>
          <circle r="11.3" fill={ink} />
          {units(6).map(i => (
            <path
              key={i}
              transform={`rotate(${i * 60})`}
              d="M0 0 Q0 -10 5 -8 Q9 -4 0 0Z"
              fill="#80aaa4"
              strokeWidth=".9"
            />
          ))}
          <circle r="3" fill={cream} />
        </g>
      ))}
      {[34, 50].map((x, i) => (
        <g key={x} transform={seat([x, 57, 87])}>
          <ellipse rx="9" ry="4.4" fill={ink} />
          <g transform={i ? "scale(1 .7)" : undefined}>
            <path d="M-6 0V-40H6V0Q0 6 -6 0Z" fill="#91b3ac" />
            <path d="M-3 1V-39" stroke="#dce9d8" strokeWidth="3" />
            <path d="M-6 -30Q0 -25 6 -30V-37H-6Z" fill={ember} />
            <ellipse
              cy="-40"
              rx="6.7"
              ry="3.5"
              fill={ink}
              stroke={cream}
              strokeWidth="1.4"
            />
          </g>
        </g>
      ))}
      {rail([71, 79, 87], [128, 79, 87], 4)}
      {rail([128, 79, 87], [128, 48, 87], 2)}
      {block(67, 83, 30, 24, 9, 3, clay)}
      {block(65, 85, 0, 29, 12, 4)}
      {block(68, 97, 0, 22, 4, 2)}
    </g>
  );
}

function FilterLanes() {
  return (
    <g>
      {block(149, 7, 0, 199, 64, 45)}
      <g transform={wall(149, 71, 0)}>
        {units(14).map(i => (
          <path
            key={i}
            d={`M${5 + i * 14} 1v42`}
            stroke="#899b91"
            strokeWidth=".75"
          />
        ))}
        <path d="M0 37H198" stroke="#7d927f" strokeWidth="4" />
      </g>
      <g transform={wall(348, 71, 0, true)}>
        <path d="M0 37H64M0 6H64" stroke="#748980" strokeWidth="2" />
        {units(5).map(i => (
          <path
            key={i}
            d={`M${8 + i * 12} 1v42`}
            stroke="#70847c"
            strokeWidth=".75"
          />
        ))}
      </g>
      {block(147, 5, 44, 203, 68, 4)}
      {[12, 41].map(y => (
        <g key={y}>
          {pad(153, y, 48, 190, 24, "#086166", ink)}
          {pad(157, y + 4, 48, 186, 20, "#57cbbd")}
          {units(19).map(i => (
            <g
              key={i}
              className={i % 2 ? "ww-drift" : undefined}
              strokeWidth="1.3"
              strokeLinecap="round"
            >
              <polyline
                points={path([
                  [160 + i * 9.6, y + 7 + (i % 4) * 3, 48],
                  [165 + i * 9.6, y + 7 + (i % 4) * 3, 48],
                ])}
                stroke={i % 3 ? "#fbfbe9" : "#168184"}
              />
              <polyline
                points={path([
                  [159 + i * 9.6, y + 20 - (i % 3) * 3, 48],
                  [167 + i * 9.6, y + 20 - (i % 3) * 3, 48],
                ])}
                stroke="#11777d"
              />
            </g>
          ))}
        </g>
      ))}
      {rail([152, 8, 48], [345, 8, 48], 11)}
      {[180, 240, 300].map(x => (
        <g key={x}>
          {pad(x + 2, 11, 48, 10, 53, "#114f57")}
          {block(x, 7, 48, 8, 64, 3, steel)}
          {rail([x + 8, 8, 51], [x + 8, 69, 51], 4, 9)}
          {block(x, 29, 51, 9, 10, 8, clay)}
          {block(x - 0.5, 28, 59, 10, 12, 2, iron)}
        </g>
      ))}
      {rail([151, 70, 48], [345, 70, 48], 11)}
      {rail([345, 70, 48], [345, 8, 48], 4)}
      {pipe(
        [
          [348, 48, 24],
          [354, 48, 24],
          [354, 48, 9],
          [354, 73, 9],
          [330, 73, 9],
        ],
        9
      )}
      {flange([354, 61, 9], 6.5, true)}
    </g>
  );
}

function PumpBank() {
  return (
    <g>
      {block(7, 169, 0, 60, 140, 5, cement)}
      {pipe(
        [
          [16, 154, 15],
          [16, 305, 15],
          [16, 316, 15],
          [9, 323, 15],
          [9, 323, 1],
        ],
        11
      )}
      {flange([12, 320, 15], 9, true)}
      {[187, 231, 275].map(y => (
        <g key={y}>
          {pad(22, y - 7, 5, 39, 26, "#8c9d90")}
          {block(25, y - 8, 5, 31, 18, 4, iron)}
          {pipe(
            [
              [16, y + 13, 15],
              [28, y + 13, 15],
              [28, y + 3, 15],
              [28, y, 18],
            ],
            7
          )}
          {block(38, y - 7, 9, 15, 14, 3, steel)}
          <g transform={wall(38, y, 20)}>
            <path d="M0 -9H17Q24 -6 24 0Q24 7 17 9H0Z" fill="#276569" />
            {units(5).map(i => (
              <path
                key={i}
                d={`M${3 + i * 3} -7V7`}
                stroke="#7ac2ba"
                strokeWidth="1"
              />
            ))}
          </g>
          <g transform={seat([30, y, 20])}>
            <circle r="11" fill="#284f58" />
            <circle cx="-2" r="9.7" fill="#418e93" />
            <circle cx="-3" r="6" fill="#78c8be" />
            <circle cx="-3" r="3.6" fill={ink} />
          </g>
          {pipe(
            [
              [30, y, 27],
              [30, y, 37],
              [49, y, 37],
              [59, y, 37],
              [60, y, 31],
              [60, y, 18],
            ],
            6,
            ember,
            "#ffb875"
          )}
          {flange([43, y, 37], 5)}
          {gate([54, y, 37])}
          {flange([16, y + 20, 15], 8, true)}
        </g>
      ))}
      {pipe(
        [
          [60, 154, 17],
          [60, 298, 17],
          [60, 316, 17],
          [81, 316, 17],
          [81, 274, 17],
        ],
        10
      )}
      {[166, 214, 260, 301].map(y => (
        <g key={y}>{flange([60, y, 17], 7.5, true)}</g>
      ))}
      {rail([7, 171, 5], [7, 306, 5], 7, 10)}
    </g>
  );
}

function TransferLine() {
  return (
    <g>
      {block(307, 90, 0, 42, 143, 3)}
      {[104, 149, 193, 223].map(y => (
        <g key={y}>{block(308, y, 3, 39, 6, 11, steel)}</g>
      ))}
      {[315, 339].map((x, i) => (
        <g key={x}>
          {pipe(
            [
              [x, 71, 18],
              [x, 230, 18],
              [x, 242, 18],
              [x, 242, 6],
            ],
            12,
            i ? "#607c7c" : "#08606b",
            i ? "#adc9c3" : "#55beba"
          )}
          {[102, 131, 171, 203, 224].map(y => (
            <g key={y}>{flange([x, y, 18], 8, true)}</g>
          ))}
          {gate([x, i ? 163 : 146, 18])}
        </g>
      ))}
      {rail([349, 109, 3], [349, 221, 3], 6)}
    </g>
  );
}

function AccessStairs() {
  return (
    <g>
      {pad(157, 314, 1, 124, 21, "#9caba1")}
      {[163, 211, 257].map((x, i) => (
        <g key={x}>
          {block(x, 315, 0, 4, 4, [71, 44, 13][i], steel)}
          {block(x, 335, 0, 4, 4, [71, 44, 13][i], iron)}
        </g>
      ))}
      {block(156, 291, 67, 26, 48, 5, steel)}
      {rail([156, 293, 72], [156, 339, 72], 3)}
      {rail([156, 339, 72], [182, 339, 72], 2)}
      {units(18).map(i => (
        <g key={i}>
          {block(182 + i * 5.5, 315, 68 - i * 4, 5.5, 24, 4, cement)}
          {pad(186.6 + i * 5.5, 315, 72 - i * 4, 1, 24, ember)}
        </g>
      ))}
      {pipe(
        [
          [184, 339, 65],
          [279, 339, 2],
        ],
        3,
        ink,
        ink
      )}
      {rail([182, 315, 72], [281, 315, 0], 6)}
      {rail([182, 339, 72], [281, 339, 0], 6)}
    </g>
  );
}

function landscape(x: number, y: number, w: number, d: number) {
  return (
    <g>
      {block(x, y, 0, w, d, 3, cement)}
      {pad(x + 2, y + 2, 3, w - 4, d - 4, "#85ab7a", ink)}
      {units(8).map(i => (
        <g
          key={i}
          transform={seat([
            x + 5 + (i * (w - 10)) / 7,
            y + d - 4 - (i % 2) * 2,
            3,
          ])}
        >
          <path
            d="M-6 0Q-9 -5 -5 -6Q-2 -12 2 -7Q8 -8 6 -1Q2 2 -6 0Z"
            strokeWidth=".7"
            fill={i % 2 ? "#417e5d" : "#60996a"}
          />
          <path
            d="M-4 -4Q-1 -8 2 -5"
            stroke="#b2cf88"
            fill="none"
            strokeWidth="1.3"
          />
        </g>
      ))}
    </g>
  );
}

function apron(id: string) {
  return (
    <g>
      <polygon
        points={path([
          [4, 1, -23],
          [372, 1, -23],
          [372, 359, -23],
          [4, 359, -23],
        ])}
        stroke="none"
        fill="#72928b"
        opacity=".16"
        filter={`url(#${id}-soft)`}
      />
      {block(0, 0, -18, 360, 360, 10, iron)}
      {block(0, 0, -10, 360, 360, 10, cement)}
      {units(12).map(i => (
        <g key={i} strokeWidth=".7">
          <polyline
            points={path([
              [0, i * 30, 0],
              [360, i * 30, 0],
              [360, i * 30, -9],
            ])}
            stroke="#b9bfb0"
            fill="none"
          />
          <polyline
            points={path([
              [i * 30, 0, 0],
              [i * 30, 360, 0],
              [i * 30, 360, -9],
            ])}
            stroke="#bcc3b5"
            fill="none"
          />
        </g>
      ))}
      <polyline
        points={path([
          [0, 360, 0],
          [360, 360, 0],
          [360, 0, 0],
        ])}
        fill="none"
      />
      <g strokeWidth=".7">
        {units(15).map(i => (
          <g key={i}>
            {pad(5 + 22 * i, 348, 0.1, 13, 1.8, "#aa9074")}
            {pad(353, 8 + 22 * i, 0.1, 1.8, 13, "#aa9074")}
          </g>
        ))}
        {[78, 142, 291].map(x => (
          <g key={x} transform={seat([x, 345, 0]) + " scale(1 .57735)"}>
            <circle r="5.5" fill="#8b9c8e" />
            <path d="M-3 -2H3 M-4 0H4 M-3 2H3" fill="none" />
          </g>
        ))}
      </g>
      {pad(143, 77, 0.1, 204, 8, "#cad4c6")}
      {pad(285, 88, 0.1, 14, 141, "#c8d5c7")}
      {pad(11, 93, 0.1, 89, 12, "#ced7c9")}
      {pad(69, 92, 0.1, 12, 210, "#cbd6ca")}
    </g>
  );
}

function WaterSurface({ id }: { id: string }) {
  return (
    <g transform={`scale(1 ${isoY})`}>
      <circle r="111" fill={`url(#${id}-water)`} />
      <g clipPath={`url(#${id}-crop)`}>
        <g strokeWidth="1.2">
          {units(10).map(i => (
            <path
              key={i}
              d={`M${-197 + i * 43} -130l-23 260h${8 + ((i * 19) % 28)}l23 -260Z`}
              stroke="none"
              fill={i % 2 ? "#157177" : "#e4fff4"}
              opacity=".08"
              transform="rotate(36)"
            />
          ))}
        </g>
        <g fill="none" stroke="#d4fff3" strokeWidth="2.3" strokeLinecap="round">
          {units(35).map(i => {
            const x = ((91 * i + 33) % 210) - 105;
            const y = ((47 * i + 16) % 205) - 103;
            return (
              <path
                key={i}
                className={i % 2 ? "ww-drift" : "ww-drift-alt"}
                d={`M${x} ${y} l${7 + (i % 11)} 0`}
                stroke={i % 4 === 0 ? "#0d676a" : undefined}
                opacity={i % 3 ? 0.8 : 0.45}
              />
            );
          })}
        </g>
        <g className="ww-rotor" opacity=".54" stroke="none" fill="#186563">
          {[0, 180].map(deg => (
            <g key={deg} transform={`rotate(${deg})`}>
              <rect x="10" y="-2" width="99" height="4" />
              {units(5).map(i => (
                <path key={i} d={`M${14 + i * 17} -3l18 15v4l-18 -15Z`} />
              ))}
            </g>
          ))}
        </g>
        <g fill="none" strokeLinecap="round">
          {[40, 54, 75, 84, 91, 98].map((r, i) => (
            <circle
              key={r}
              r={r}
              transform={`rotate(${i * 63})`}
              strokeWidth={i % 2 ? 2 : 1.35}
              stroke={i % 2 ? "#cdfff0" : "#08787a"}
              opacity=".68"
              strokeDasharray="13 8 37 54 19 71"
            />
          ))}
          <circle
            r="27"
            fill="#0a8483"
            stroke="#c4f9ea"
            strokeWidth="4"
            strokeDasharray="4 6 14 5"
          />
          <circle r="23.5" fill="#095d64" stroke="#133a40" strokeWidth="1.5" />
          <circle r="21" fill="#36bcb0" stroke="#bed5be" strokeWidth="2" />
        </g>
      </g>
    </g>
  );
}

// A horizontal rotation inside an affine scale is the projection of a
// circular path. Counter-rotating each post keeps every support vertical.
function RotaryBridge() {
  const plane = `scale(1 ${isoY})`;
  const posts = [-114, -96, -78, -60, -42, -24, 24, 42, 60, 78, 96, 114];
  return (
    <g>
      <g
        transform={`translate(1 9) ${plane}`}
        opacity=".37"
        fill="#063d44"
        stroke="none"
      >
        <g className="ww-rotor">
          <rect x="-112" y="-7" width="224" height="15" />
        </g>
      </g>
      <g transform={plane}>
        <g className="ww-rotor">
          {[-114, 114].map(x => (
            <g key={x} transform={`translate(${x} 0)`}>
              <g className="ww-counter">
                <path d="M-6 5V-9H6V5Z" fill="#253f40" />
                <path
                  d="M-4 0L4 -7M4 0L-4 -7"
                  fill="none"
                  stroke="#ff9860"
                  strokeWidth="2"
                />
                <ellipse rx="5" ry="6" cy="5" fill={ink} />
              </g>
            </g>
          ))}
        </g>
      </g>
      {[0, -1.8, -3.6, -5.4].map((height, i) => (
        <g key={height} transform={`translate(0 ${height}) ${plane}`}>
          <g className="ww-rotor">
            <rect
              x="-118"
              y="-7"
              width="236"
              height="14"
              fill={i === 3 ? "#d5e2db" : "#25424b"}
              strokeWidth={i === 3 ? 1.6 : 0.35}
            />
            {i === 3 && (
              <path
                d="M-116 -3H116M-116 0H116M-116 3H116"
                strokeWidth="1"
                stroke="#829997"
                strokeDasharray="2.3 1.8"
              />
            )}
          </g>
        </g>
      ))}
      <g transform={`translate(0 -5.4) ${plane}`}>
        <g className="ww-rotor" fill="none" strokeWidth="1.8" stroke={ember}>
          {posts.map(x =>
            [-6, 6].map(y => (
              <g key={x + "-" + y} transform={`translate(${x} ${y})`}>
                <g className="ww-counter">
                  <path d="M0 0V-20" />
                </g>
              </g>
            ))
          )}
        </g>
      </g>
      {[-11, -17].map(h => (
        <g key={h} transform={`translate(0 ${h}) ${plane}`}>
          <g
            className="ww-rotor"
            fill="none"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <path
              d="M-115 -6H-21M21 -6H115M-115 6H-21M21 6H115"
              stroke="#993b20"
              strokeWidth={h === -17 ? 3.4 : 2.4}
            />
            <path
              d="M-115 -6H-21M21 -6H115M-115 6H-21M21 6H115"
              stroke="#ff652e"
              strokeWidth={h === -17 ? 2.7 : 1.9}
            />
          </g>
        </g>
      ))}
      <g>
        <path d="M-10 -11V3C-10 10 10 10 10 3V-11Z" fill="#2d6770" />
        <path d="M-6 5V-8" strokeWidth="3" stroke="#92b8ac" />
        <path d="M-19 -10V-5C-19 8 19 8 19 -5V-10Z" fill="#24454b" />
        <ellipse cy="-10" rx="19" ry="11" fill="#fffae6" />
        <ellipse cy="-11" rx="13" ry="7" fill="#218694" />
        <path d="M-8 -28V-12C-8 -6 8 -6 8 -12V-28Z" fill="#356870" />
        <path d="M-5 -27V-10" stroke="#99c7c0" strokeWidth="2.7" />
        {[-15, -18, -21, -24].map(y => (
          <path
            key={y}
            d={`M-8 ${y}q8 6 16 0`}
            strokeWidth="1.4"
            stroke="#15373d"
            fill="none"
          />
        ))}
        <ellipse cy="-28" rx="8" ry="4.8" fill={ember} />
        <ellipse cy="-29" rx="5" ry="3" fill={cream} strokeWidth=".8" />
      </g>
    </g>
  );
}

function Clarifier({ id }: { id: string }) {
  return (
    <g transform={seat([188, 185, 0])}>
      <ellipse
        cx="11"
        cy="6"
        rx="130"
        ry="76"
        fill="#56756f"
        stroke="none"
        opacity=".23"
      />
      <ellipse rx="121" ry="70" fill="#416168" />
      <path
        d="M-119 -66V-4A119 68.7 0 0 0 119 -4V-66Z"
        fill={`url(#${id}-wall)`}
      />
      <g strokeWidth="1">
        {units(17).map(i => {
          const x = 119 * Math.cos((Math.PI * (i + 1)) / 18);
          const y = 68.7 * Math.sin((Math.PI * (i + 1)) / 18);
          return (
            <g key={i} transform={`translate(${round(x)} ${round(y)})`}>
              <path d="M0 -65V-4" stroke="#68867f" strokeWidth=".9" />
              <path
                d="M-1 -64V-5"
                stroke={cream}
                strokeWidth=".8"
                opacity=".8"
              />
              <path
                d="M-5 -47h1M-5 -29h1M-5 -11h1"
                stroke="#547067"
                strokeWidth="1.6"
              />
            </g>
          );
        })}
        <path
          d="M-119 -56A119 68.7 0 0 0 119 -56"
          strokeWidth="3.7"
          stroke="#345359"
          fill="none"
          opacity=".46"
        />
        <path
          d="M-119 -12A119 68.7 0 0 0 119 -12"
          strokeWidth="1.5"
          stroke="#476058"
          opacity=".7"
          fill="none"
        />
      </g>
      <path d="M-123 -72V-66A123 71 0 0 0 123 -66V-72Z" fill="#c2c8b9" />
      <g transform="translate(0 -72)">
        <ellipse rx="123" ry="71" fill={cream} />
        <ellipse rx="114" ry="65.8" fill="#123e44" strokeWidth="1.3" />
        <WaterSurface id={id} />
        <g fill="none" transform={`scale(1 ${isoY})`}>
          <circle r="104" stroke="#17393a" strokeWidth="5.5" />
          <circle r="104" stroke="#e2d9b9" strokeWidth="3.5" />
          <circle
            r="106.6"
            stroke="#fffdf1"
            strokeWidth="3.8"
            strokeDasharray="1.4 4.2"
          />
          <circle r="118" stroke="#739088" strokeWidth="1.5" />
          <circle r="120" stroke="#b29b79" strokeWidth=".9" />
        </g>
        <RotaryBridge />
      </g>
    </g>
  );
}

function ServiceDeck() {
  return (
    <g>
      {block(261, 253, 0, 85, 72, 4, cement)}
      {block(267, 259, 4, 73, 59, 4, steel)}
      {pipe(
        [
          [260, 243, 31],
          [283, 260, 31],
          [283, 280, 31],
          [306, 280, 31],
          [306, 304, 31],
          [306, 304, 7],
        ],
        14
      )}
      {flange([293, 280, 31], 10)}
      {flange([306, 292, 31], 10, true)}
      {gate([304, 280, 31])}
      {block(319, 259, 8, 15, 26, 23, cement)}
      <g transform={wall(319, 285, 8)}>
        <rect x="2" y="11" width="11" height="8" fill={ink} />
        <rect x="3" y="12" width="8" height="5" fill="#62d5bd" stroke="none" />
        <path d="M4 6H6" stroke={ember} strokeWidth="2.3" />
        <path d="M9 6H11" stroke="#167c6e" strokeWidth="2.3" />
      </g>
      {rail([341, 259, 8], [341, 316, 8], 4)}
      {rail([316, 316, 8], [341, 316, 8], 2)}
      {operator(324, 299, 8)}
    </g>
  );
}

export default function Waterworks() {
  const id = "ww" + useId().replace(/[^a-z0-9_-]/gi, "");
  return (
    <svg
      viewBox="0 0 680 520"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby={id + "-title"}
      style={{
        display: "block",
        width: "100%",
        height: "auto",
        overflow: "visible",
      }}
    >
      <title id={id + "-title"}>
        Water treatment plant with a rotating clarifier bridge, filter channels
        and pump station
      </title>
      <defs>
        <style>{`
          @keyframes ww-turn { from { transform:rotate(-17deg) } to { transform:rotate(343deg) } }
          @keyframes ww-counterturn { from { transform:rotate(17deg) } to { transform:rotate(-343deg) } }
          @keyframes ww-current { from { transform:translate(-2px,0); opacity:.45 } to { transform:translate(3px,0); opacity:.88 } }
          .ww-rotor,.ww-counter { transform-origin:0px 0px; animation: ww-turn 40s linear infinite }
          .ww-counter { animation-name:ww-counterturn }
          .ww-drift,.ww-drift-alt { animation: ww-current 2.5s ease-in-out infinite alternate }
          .ww-drift-alt { animation-direction:alternate-reverse; animation-duration:3.6s }
          @media (prefers-reduced-motion:reduce) {
            .ww-rotor,.ww-counter,.ww-drift,.ww-drift-alt { animation-play-state:paused }
            .ww-rotor { transform:rotate(-17deg) }
            .ww-counter { transform:rotate(17deg) }
          }
        `}</style>
        <linearGradient id={id + "-wall"}>
          <stop stopColor="#d7d8c9" />
          <stop offset=".13" stopColor="#fff9e9" />
          <stop offset=".38" stopColor="#ece8d8" />
          <stop offset=".68" stopColor="#c2cabe" />
          <stop offset=".85" stopColor="#91a7a2" />
          <stop offset="1" stopColor="#617e7b" />
        </linearGradient>
        <linearGradient id={id + "-water"} x2=".4" y2="1">
          <stop stopColor="#0b6973" />
          <stop offset=".42" stopColor="#18aaa6" />
          <stop offset=".8" stopColor="#48c9b5" />
          <stop offset="1" stopColor="#85d7be" />
        </linearGradient>
        <clipPath id={id + "-crop"}>
          <circle r="110" />
        </clipPath>
        <filter id={id + "-soft"} x="-20%" y="-20%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <g
        stroke={ink}
        strokeWidth="1.25"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {apron(id)}
        <PlantHouse />
        <FilterLanes />
        {landscape(11, 111, 54, 43)}
        {poplar(23, 122, 75)}
        {poplar(44, 126, 94)}
        {poplar(55, 142, 54)}
        {pipe(
          [
            [16, 154, 15],
            [16, 146, 15],
            [16, 146, 0],
          ],
          11
        )}
        {pipe(
          [
            [60, 154, 17],
            [60, 125, 17],
            [80, 125, 17],
            [80, 125, 5],
          ],
          10
        )}
        <PumpBank />
        {landscape(80, 310, 56, 29)}
        {poplar(96, 322, 53)}
        {poplar(115, 327, 67)}
        {operator(19, 94, 0)}
        <TransferLine />
        <Clarifier id={id} />
        {block(156, 276, 67, 26, 16, 5, steel)}
        <AccessStairs />
        {operator(172, 320, 72)}
        <ServiceDeck />
        {landscape(298, 329, 46, 16)}
      </g>
    </svg>
  );
}
