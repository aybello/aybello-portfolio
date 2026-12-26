import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import type { buildStage } from "./stage";
import "./loft.css";

const destinations = ["Desk", "Bench", "Pull-ups", "Bed"];
export default function Loft() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<ReturnType<typeof buildStage> | null>(null);
  const [paused, setPaused] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const pref = useRef(paused);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (motion.matches) setPaused(true);
    };
    motion.addEventListener("change", sync);
    sync();
    return () => motion.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    let alive = true;
    const el = canvas.current!;
    function fail() {
      if (alive) {
        setFailed(true);
        setReady(false);
        stage.current?.destroy();
        stage.current = null;
      }
    }
    el.addEventListener("webglcontextlost", fail);
    import("./stage")
      .then(({ buildStage }) => {
        if (!alive) return;
        const instance = buildStage(el, n => {
          setActive(n);
          setSelected(prev => (prev === n ? null : prev));
        });
        stage.current = instance;
        instance.pause(pref.current);
        setReady(true);
      })
      .catch(fail);
    return () => {
      alive = false;
      el.removeEventListener("webglcontextlost", fail);
      stage.current?.destroy();
      stage.current = null;
    };
  }, []);
  useEffect(() => {
    pref.current = paused;
    stage.current?.pause(paused);
  }, [paused]);
  return (
    <figure className="ay-figure loft">
      <div className="ay-paper">
        <img
          className="loft-poster"
          hidden={ready}
          src={import.meta.env.BASE_URL + "loft.webp"}
          alt="Ay’s loft, with a dual-monitor workstation, gym, red Mercedes-AMG GT and bed"
        />
        <canvas
          ref={canvas}
          className={ready ? "is-ready" : ""}
          role="img"
          tabIndex={ready ? 0 : -1}
          aria-label="Ay moves from his desk to the bench press and pull-up bar, then winds down for the evening. Drag horizontally or use the left and right arrow keys to turn the loft. Press Home to reset the view."
          onKeyDown={event => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              stage.current?.rotate(event.key === "ArrowLeft" ? -0.12 : 0.12);
            } else if (event.key === "Home") {
              event.preventDefault();
              stage.current?.reset();
            }
          }}
        />
      </div>
      <figcaption>
        <span className="loft-title">A day in my life</span>
        {!failed && (
          <div role="group" aria-label="Explore my loft">
            {destinations.map((name, i) => (
              <button
                type="button"
                key={name}
                disabled={!ready}
                aria-pressed={i === active}
                data-queued={i === selected}
                onClick={() => {
                  setSelected(i === active || paused ? null : i);
                  stage.current?.select(i);
                }}
              >
                {name}
              </button>
            ))}
            <button
              type="button"
              aria-label="Reset view"
              title="Reset view"
              disabled={!ready}
              onClick={() => stage.current?.reset()}
            >
              <RotateCcw />
            </button>
            <button
              type="button"
              disabled={!ready}
              aria-label={paused ? "Play animation" : "Pause animation"}
              onClick={() => setPaused(v => !v)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
          </div>
        )}
      </figcaption>
    </figure>
  );
}
