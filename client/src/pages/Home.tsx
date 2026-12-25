import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowUp,
  Pause,
  Play,
  Plus,
} from "lucide-react";
import WellnessSection from "@/components/WellnessSection";
import Recognition from "@/components/Recognition";
import Career from "@/components/Career";
import VentureStories from "@/components/VentureStories";
import Waterworks from "@/components/Waterworks";
import "./Portfolio.css";

const linkedIn = "https://linkedin.com/in/aybello";
const email = "abello@echeloninstitute.ca";

function Illustration() {
  const [paused, setPaused] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  return (
    <figure className="ay-figure" data-paused={paused}>
      <div className="ay-paper">
        <Waterworks />
      </div>
      <figcaption>
        <span>Fig. 01</span> Echelon Institute <span aria-hidden="true">/</span>{" "}
        Water treatment
        <button
          type="button"
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </figcaption>
    </figure>
  );
}

function Results() {
  return (
    <section className="ay-results" aria-label="Selected results">
      <div>
        <p className="ay-kicker">AfroPuppyYoga</p>
        <strong>
          CA$439K<span>*</span>
        </strong>
        <p>Estimated sales since launch in 2024</p>
      </div>
      <div>
        <p className="ay-kicker">Guest feedback</p>
        <strong>
          4.77<span>/5</span>
        </strong>
        <p>56 ratings across 19 events in late 2026</p>
      </div>
      <div>
        <p className="ay-kicker">Echelon Institute</p>
        <strong>2 countries</strong>
        <p>Operator exam prep in Canada and the US</p>
      </div>
      <details>
        <summary>
          <Plus aria-hidden />
          How I calculated these figures
        </summary>
        <p>
          * I estimated sales from our first year’s reported revenue (August
          2024 to August 2025) and gross Stripe payments from September 2025
          through December 24, 2026. The Stripe total includes payments later
          refunded.
        </p>
        <p>
          The average uses 56 individual Luma ratings from 19 of the 28
          AfroPuppyYoga events I reviewed between October 1 and December 25,
          2026. Events without ratings are excluded.
        </p>
      </details>
    </section>
  );
}

export default function Home() {
  // Keep direct links to work and sections from the original site usable.
  useEffect(() => {
    function reveal() {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      if (el instanceof HTMLDetailsElement) el.open = true;
      el.scrollIntoView({ behavior: "instant" });
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return (
    <div className="ay" id="top">
      <a className="ay-skip" href="#about">
        Skip to content
      </a>
      <header className="ay-header ay-wrap">
        <a className="ay-brand" href="#top" aria-label="Ay Bello home">
          <img
            width="41"
            height="41"
            src={import.meta.env.BASE_URL + "ay.svg"}
            alt=""
          />
          Ay Bello
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#wellness">Lookbook</a>
          <a className="ay-recognition-link" href="#recognition">
            Recognition
          </a>
          <a href="#background">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          className="ay-social"
          href={linkedIn}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn <ArrowUpRight />
        </a>
      </header>
      <main className="ay-wrap">
        <section id="about" className="ay-hero" aria-labelledby="name">
          <div className="ay-intro">
            <p className="ay-kicker">
              <i /> Ontario, Canada
            </p>
            <h1 id="name">
              Ay Bello<span>.</span>
            </h1>
            <h2>Founder &amp; product builder</h2>
            <p>
              At <a href="#echelon">Echelon Institute</a>, I build simulations
              that help water operators study for certification. I also run{" "}
              <a href="#afropuppyyoga">AfroPuppyYoga</a>, where Afrobeats and a
              room full of puppies are part of the class.
            </p>
            <div className="ay-links">
              <a className="ay-cta" href="#work">
                Explore my work <ArrowDownRight />
              </a>
              <a href="#contact">
                Get in touch <ArrowUpRight />
              </a>
            </div>
          </div>
          <Illustration />
        </section>
        <Results />
        <section id="work" className="ay-work" aria-labelledby="work-title">
          <p className="ay-kicker" id="ventures">
            Ventures &amp; projects
          </p>
          <h2 id="work-title">Selected work</h2>
          <VentureStories />
        </section>
        <WellnessSection />
        <Recognition />
        <Career />
      </main>
      <footer className="ay-footer" id="contact">
        <div className="ay-wrap">
          <p className="ay-kicker" id="partnerships">
            Contact &amp; partnerships
          </p>
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <p>
            Have an idea for operator training, a private yoga class or a
            project we could build together?
          </p>
          <div className="ay-links">
            <a href={"mailto:" + email}>
              {email} <ArrowUpRight />
            </a>
            <a href={linkedIn} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight />
            </a>
          </div>
          <div className="ay-end">
            © {new Date().getFullYear()} Ay Bello{" "}
            <a href="#top">
              Back to top <ArrowUp />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
