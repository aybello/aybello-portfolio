/* ============================================================
   COMPONENT: ExperienceSection
   Design: Quiet Authority — vertical timeline with teal
   connector line, staggered card entries.
   ============================================================ */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const EXPERIENCES = [
  {
    role: "Process Improvement Lead",
    company: "Bell Canada",
    period: "2024 — Present",
    type: "Full-time",
    description:
      "Leading service transformation initiatives across Bell's field operations. Designing process improvements, stakeholder engagement frameworks, and operational analytics systems. Spearheading the Eyes in the Field (EITF) program revamp — a field-to-ops feedback loop serving thousands of technicians nationwide.",
    tags: ["Process Design", "Stakeholder Management", "Analytics", "ServiceNow"],
  },
  {
    role: "Founder & CEO",
    company: "AfroPuppyYoga",
    period: "2023 — Present",
    type: "Venture",
    description:
      "Founded Canada's premier Afrobeats-themed puppy yoga events business. Scaled from 0 to $301K+ annualized revenue across Kitchener-Waterloo and Hamilton. 4.88/5 customer rating across 270 reviews. Building toward a $750K–$1M exit with Oakville as location 3.",
    tags: ["Entrepreneurship", "Operations", "Marketing", "Team Building"],
  },
  {
    role: "Founder & Builder",
    company: "Echelon Institute",
    period: "2025 — Present",
    type: "Venture",
    description:
      "Built Canada's first AI-powered exam prep platform for water and wastewater operators. 15,712 practice questions across 27 courses. Covers Ontario MECP/OWWCO and WPI certification tracks. Live at echeloninstitute.ca with Stripe payments, AI tutor, mock exams, and student dashboards.",
    tags: ["EdTech", "AI", "Full-Stack Dev", "Curriculum Design"],
  },
  {
    role: "Founder & Builder",
    company: "TradePrep",
    period: "2025 — Present",
    type: "Venture",
    description:
      "Building a Canadian Power Engineering exam prep platform for SOPEEC certification. Full platform infrastructure complete (React 19, Tailwind 4, tRPC, MySQL). 10 Stripe products. Targeting 750+ questions per paper to outpace the market leader.",
    tags: ["EdTech", "SaaS", "Full-Stack Dev", "Trades Education"],
  },
  {
    role: "Technical Operations & Project Lead",
    company: "Municipal Engineering — Peel, Durham & Mississauga",
    period: "Prior",
    type: "Operations",
    description:
      "Led technical operations and project delivery across municipal infrastructure programs. Managed cross-functional stakeholders, coordinated regulatory compliance, and drove process improvements on large-scale public works projects. This operational foundation directly informs how I build and run businesses today.",
    tags: ["Project Delivery", "Stakeholder Management", "Process Improvement", "Regulatory Compliance"],
  },
];

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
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

const TYPE_COLORS: Record<string, string> = {
  "Full-time": "bg-blue-50 text-blue-700 border-blue-200",
  "Venture": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Operations": "bg-amber-50 text-amber-700 border-amber-200",
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-warm-gray" style={{ background: "oklch(0.97 0.003 90)" }}>
      <div className="container">
        <FadeUp>
          <span className="section-label">Experience</span>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2
            className="font-['Plus_Jakarta_Sans'] text-4xl md:text-5xl font-bold text-foreground mt-4 mb-16 leading-tight"
            style={{ fontWeight: 800 }}
          >
            Where I've built
            <br />
            <span className="text-primary">and what I've shipped.</span>
          </h2>
        </FadeUp>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, i) => (
              <FadeUp key={exp.company + exp.role} delay={0.1 + i * 0.08}>
                <div className="relative pl-12 md:pl-20">
                  {/* Dot */}
                  <div className="absolute left-2.5 md:left-6 top-5 w-3 h-3 rounded-full bg-primary border-2 border-background shadow-sm" />

                  <div className="bg-white rounded-2xl border border-border p-6 md:p-7 hover:border-primary/30 hover:shadow-md transition-all duration-300 group">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-foreground text-lg group-hover:text-primary transition-colors">
                          {exp.role}
                        </h3>
                        <div className="font-['DM_Sans'] text-sm text-muted-foreground mt-0.5">
                          {exp.company}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span
                          className={`px-2.5 py-1 text-xs font-['DM_Sans'] font-medium rounded-full border ${TYPE_COLORS[exp.type] || "bg-gray-50 text-gray-600 border-gray-200"}`}
                        >
                          {exp.type}
                        </span>
                        <span className="font-['DM_Sans'] text-xs text-muted-foreground">
                          {exp.period}
                        </span>
                      </div>
                    </div>

                    <p className="font-['DM_Sans'] text-sm text-muted-foreground leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 bg-accent text-accent-foreground text-xs font-['DM_Sans'] rounded-md border border-border"
                        >
                          {tag}
                        </span>
                      ))}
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
