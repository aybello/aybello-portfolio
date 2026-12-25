import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { collections } from "./wellnessCollections";
import "./WellnessSection.css";

const looks = collections.flatMap(({ name, images }) =>
  images.map((image, i) => ({
    ...image,
    name,
    number: i + 1,
    count: images.length,
  }))
);
const photo = (file: string) => import.meta.env.BASE_URL + "wellness/" + file;
const serial = (n: number) => String(n).padStart(2, "0");

export default function WellnessSection() {
  const modal = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const startX = useRef<number | null>(null);
  const selected = index === null ? null : looks[index];
  function step(amount: number) {
    setIndex(old =>
      old === null ? null : (old + amount + looks.length) % looks.length
    );
  }
  return (
    <section id="wellness" className="ay-wellness" aria-labelledby="look-title">
      <p className="ay-kicker">Activewear · Concept lookbook</p>
      <div className="ay-book-heading">
        <h2 id="look-title">Wellness Line</h2>
        <p>
          I wanted to see how the stripes of kikoi and the geometry of kente
          would move with the body. These four collections explore that idea,
          from the cut of a jacket to the placement of a print.
        </p>
      </div>
      <div className="ay-covers">
        {collections.map(({ name, images }) => (
          <button
            type="button"
            className="ay-cover"
            key={name}
            aria-haspopup="dialog"
            aria-label={
              "Open " + name + " collection, " + images.length + " images"
            }
            onClick={() => {
              setIndex(looks.findIndex(x => x.name === name));
              modal.current?.showModal();
            }}
          >
            <span className="ay-cover-frame">
              <img
                src={photo(images[0].file)}
                alt={images[0].caption}
                loading="lazy"
                decoding="async"
              />
              <span>
                <Maximize2 aria-hidden />
              </span>
            </span>
            <span className="ay-cover-label">
              <b>{name}</b>
              <span>{serial(images.length)} images</span>
            </span>
          </button>
        ))}
      </div>
      <dialog
        className="ay-viewer"
        ref={modal}
        aria-label="Wellness Line lookbook"
        onClose={() => setIndex(null)}
        onKeyDown={e => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            step(e.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        onClick={e => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
      >
        <div className="ay-viewer-inner">
          <div className="ay-viewer-head">
            <div>
              <span>Wellness Line</span> / {selected?.name}
            </div>
            <button
              type="button"
              aria-label="Close lookbook"
              onClick={() => modal.current?.close()}
            >
              <X aria-hidden />
            </button>
          </div>
          <div
            className="ay-viewer-photo"
            onTouchStart={e => {
              startX.current =
                e.touches.length === 1 ? e.touches[0].clientX : null;
            }}
            onTouchCancel={() => {
              startX.current = null;
            }}
            onTouchEnd={e => {
              const dx =
                startX.current === null
                  ? 0
                  : e.changedTouches[0].clientX - startX.current;
              startX.current = null;
              if (Math.abs(dx) > 55) step(dx < 0 ? 1 : -1);
            }}
          >
            {selected && (
              <img
                key={selected.file}
                src={photo(selected.file)}
                alt={selected.caption}
              />
            )}
          </div>
          <div className="ay-viewer-info">
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => step(-1)}
            >
              <ArrowLeft aria-hidden />
            </button>
            <div aria-live="polite" aria-atomic="true">
              {selected && (
                <>
                  <b>
                    {selected.name} · {serial(selected.number)} /{" "}
                    {serial(selected.count)}
                  </b>
                  <p>{selected.caption}</p>
                </>
              )}
            </div>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => step(1)}
            >
              <ArrowRight aria-hidden />
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
