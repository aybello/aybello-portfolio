/* ============================================================
   COMPONENT: AboutSection
   Design: Quiet Authority — asymmetric two-column layout,
   abstract geometric decorative element on right,
   bio on left with teal accent details.
   ============================================================ */
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const PROFILE_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663446228701/3PfGRmk4vLNvnFkAk9Lyhw/profile-abstract-MJMMV35g7VnAcaaq4JKcLx.webp";

const HIGHLIGHTS = [
  {
    icon: "⚙️",
    title: "Process Improvement Lead",
    subtitle: "Bell Canada — Full-time",
    desc: "Driving operational excellence and service transformation at one of Canada's largest telecoms.",
  },
  {
    icon: "🎓",
    title: "Master's Degree",
    subtitle: "4.0 GPA — In Progress",
    desc: "Graduate-level engineering studies alongside a full-time career and three active ventures.",
  },
  {
    icon: "🏆",
    title: "Award-Winning Entrepreneur",
    subtitle: "3 Pitch Competition Wins",
    desc: "NextGen Pitch Bootcamp, Brothers Who Care LEGUP Den, and 2018 WEAO Student Design Competition.",
  },
  {
    icon: "🌍",
    title: "Community Builder",
    subtitle: "Kitchener-Waterloo & Hamilton",
    desc: "Creating inclusive wellness experiences and professional development pathways for underserved communities.",
  },
];

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Bio */}
          <div>
            <FadeUp>
              <span className="section-label">About</span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h2
                className="font-['Syne'] text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6 leading-tight"
                style={{ fontWeight: 800 }}
              >
                Engineer by training.
                <br />
                <span className="text-primary">Entrepreneur by choice.</span>
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p className="font-['Outfit'] text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
                I'm Ay Bello — a certified Environmental Engineer (M.Eng, PMP, CSPO) with
                hands-on experience across municipal water systems in Peel, Durham, and
                Mississauga. By day, I lead process improvement initiatives at Bell Canada.
                Outside of that, I build businesses.
              </p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <p className="font-['Outfit'] text-base md:text-lg text-muted-foreground leading-relaxed mb-8">
                My ventures span wellness events, education technology, and trades certification
                prep. Each one is built to solve a real problem, operate without me at the
                centre, and scale. I use he/him pronouns.
              </p>
            </FadeUp>

            <FadeUp delay={0.4}>
              <div className="flex flex-wrap gap-2">
                {["Environmental Engineering", "Process Improvement", "EdTech", "Wellness Events", "AI-Powered Products"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 bg-accent text-accent-foreground text-xs font-['Outfit'] font-medium rounded-full border border-border"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Right: Highlights + abstract image */}
          <div className="space-y-5">
            {/* Abstract decorative image */}
            <FadeUp delay={0.15}>
              <div className="relative mb-8">
                <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-accent/60 blur-2xl" />
                <img
                  src={PROFILE_IMG}
                  alt="Abstract geometric composition"
                  className="w-40 h-40 object-cover rounded-2xl shadow-xl mx-auto lg:mx-0 float-right lg:float-none"
                />
              </div>
            </FadeUp>

            {HIGHLIGHTS.map((h, i) => (
              <FadeUp key={h.title} delay={0.2 + i * 0.1}>
                <div className="flex gap-4 p-4 rounded-xl border border-border hover:border-primary/30 hover:bg-accent/30 transition-all duration-200 group">
                  <div className="text-2xl flex-shrink-0 mt-0.5">{h.icon}</div>
                  <div>
                    <div className="font-['Syne'] font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                      {h.title}
                    </div>
                    <div className="font-['Outfit'] text-xs text-primary/80 mb-1">{h.subtitle}</div>
                    <div className="font-['Outfit'] text-sm text-muted-foreground leading-snug">
                      {h.desc}
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
