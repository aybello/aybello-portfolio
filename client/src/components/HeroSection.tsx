/* ============================================================
   COMPONENT: HeroSection
   Design: Quiet Authority — kinetic morphing headline,
   credential badges drifting in, full-viewport with
   abstract background image.
   ============================================================ */
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ExternalLink } from "lucide-react";

const ROLES = ["Product Manager", "Entrepreneur", "Founder", "Operator"];

const HERO_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663446228701/3PfGRmk4vLNvnFkAk9Lyhw/hero-abstract-R44AXE5mqv4FKuAzYZMcxS.webp";

const CREDENTIALS = ["M.Eng", "PMP", "CSPO"];

const STATS = [
  { value: "$301K+", label: "Annualized Revenue" },
  { value: "3", label: "Active Ventures" },
  { value: "4.0", label: "Master's GPA" },
  { value: "15K+", label: "Practice Questions Built" },
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const handleScrollDown = () => {
    const el = document.getElementById("about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${HERO_BG})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-background/60" />

      <div className="relative z-10 container pt-24 pb-16">
        <div className="max-w-4xl">
          {/* Credential badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {CREDENTIALS.map((c, i) => (
              <motion.span
                key={c}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="credential-badge"
              >
                {c}
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="credential-badge"
            >
              Bell Canada
            </motion.span>
          </motion.div>

          {/* Main headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1
              className="font-['Plus_Jakarta_Sans'] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-foreground leading-[1.05] tracking-tight mb-4"
              style={{ fontWeight: 800 }}
            >
              Ay Bello
            </h1>
          </motion.div>

          {/* Morphing role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="font-['DM_Sans'] text-xl sm:text-2xl md:text-3xl text-muted-foreground font-light">
              Ay Bello —{" "}
            </span>
            <span className="relative inline-block overflow-hidden h-9 sm:h-10 md:h-12">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="block font-['Plus_Jakarta_Sans'] text-xl sm:text-2xl md:text-3xl font-bold text-primary"
                  style={{ fontWeight: 700 }}
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          {/* Bio tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="font-['DM_Sans'] text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-10"
          >
            Process Improvement Lead at Bell Canada. Founder of{" "}
            <span className="text-foreground font-medium">AfroPuppyYoga</span>,{" "}
            <span className="text-foreground font-medium">Echelon Institute</span>, and{" "}
            <span className="text-foreground font-medium">TradePrep</span>. Building
            scalable businesses while completing a Master's degree at 4.0 GPA.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => {
                const el = document.getElementById("ventures");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-7 py-3.5 bg-primary text-primary-foreground font-['DM_Sans'] font-medium rounded-full hover:bg-primary/90 transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
            >
              View My Work
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-7 py-3.5 border border-border text-foreground font-['DM_Sans'] font-medium rounded-full hover:border-primary hover:text-primary transition-all duration-200 flex items-center gap-2"
            >
              Get in Touch <ExternalLink size={14} />
            </a>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1 + i * 0.1 }}
              className="group"
            >
              <div
                className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl font-bold text-foreground group-hover:text-primary transition-colors duration-200"
                style={{ fontWeight: 800 }}
              >
                {stat.value}
              </div>
              <div className="font-['DM_Sans'] text-xs text-muted-foreground mt-1 leading-tight">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-200 group"
      >
        <span className="font-['DM_Sans'] text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  );
}
