/* ============================================================
   COMPONENT: ExperienceSection
   Design: Quiet Authority — vertical timeline with teal
   connector line, staggered card entries.
   ============================================================ */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const EXPERIENCES = [
  {
    role: "Process Improvement Manager, Graduate Leadership Program",
    company: "Bell Canada",
    period: "Jan 2025 — Present",
    type: "Full-time",
    description:
      "Leading digital transformation under Eyes in the Field 2.0 — improving field technician safety, productivity, and reporting accuracy. Deployed Power BI dashboards and Microsoft 365 automations reducing manual data entry by 30%. Managing cross-functional projects across Operations, IT, and Data Analytics using Lean Six Sigma and Agile frameworks.",
    tags: ["Power BI", "Lean Six Sigma", "Agile", "Digital Transformation"],
  },
  {
    role: "Founder & Product Manager",
    company: "Echelon Institute",
    period: "Jan 2025 — Present",
    type: "Venture",
    description:
      "Built Canada's first AI-powered certification prep platform for water and wastewater operators. 15,700+ practice questions across 5 provinces. Owned the full product lifecycle: market research, UI/UX, Stripe integration, freemium funnel, and agentic AI tutor. Achieved paying customers within weeks of launch.",
    tags: ["Product Management", "SaaS", "AI Integration", "Go-To-Market"],
  },
  {
    role: "CEO & Founder",
    company: "AfroPuppyYoga Inc.",
    period: "Jan 2024 — Present",
    type: "Venture",
    description:
      "Founded and scaled a multi-location wellness business across Kitchener-Waterloo, Hamilton, and Mississauga — generating $200,000+ in revenue within the first year. Built a cross-functional team of 4, grew Instagram to 10K+ followers, and secured corporate partnerships with Luma-based membership tiers for recurring revenue.",
    tags: ["Entrepreneurship", "Operations", "Marketing", "Team Leadership"],
  },
  {
    role: "Founder & CEO",
    company: "TradePrep",
    period: "2025 — Present",
    type: "Venture",
    description:
      "Building a Canadian Power Engineering exam prep platform for SOPEEC certification. Full platform infrastructure complete (React 19, Tailwind 4, tRPC, MySQL). Targeting 750+ questions per paper to outpace the market leader.",
    tags: ["EdTech", "SaaS", "Product Development", "Trades Education"],
  },
  {
    role: "Environmental Management Systems Coordinator",
    company: "Fischer Canada Stainless Steel Inc.",
    period: "Feb 2023 — Dec 2023",
    type: "Operations",
    description:
      "Led ISO 14001 environmental audits achieving 100% compliance across all departments within 6 months. Reduced operational costs by 15% through continuous improvement programs. Trained 150+ employees and managed EMS objectives for a 500+ person facility.",
    tags: ["ISO 14001", "Continuous Improvement", "Compliance", "Training"],
  },
  {
    role: "Engineering Technologist",
    company: "City of Mississauga",
    period: "Feb 2022 — Feb 2023",
    type: "Operations",
    description:
      "Analyzed storm sewer condition data for 200+ miles of infrastructure, prioritizing 100+ repair and maintenance projects for capital planning. Designed construction-ready plans for 15+ drainage projects annually; improved project delivery time by 20% through cross-functional coordination.",
    tags: ["Capital Planning", "Project Delivery", "Infrastructure", "Cross-functional"],
  },
  {
    role: "Environmental Engineering Specialist",
    company: "Toyota Motor Manufacturing Canada",
    period: "Feb 2020 — Jan 2022",
    type: "Operations",
    description:
      "Managed environmental monitoring across all TMMC plant facilities (stormwater, groundwater, noise, VOC). Maintained and audited ISO 14001 EMS for Cambridge and Woodstock plants. Prepared monthly KPI reports and led cross-departmental manager meetings to drive performance improvements.",
    tags: ["ISO 14001", "KPI Reporting", "Environmental Management", "Manufacturing"],
  },
  {
    role: "Earlier Experience",
    company: "TRCA · David Schaeffer Engineering · Region of Peel · JACOBS",
    period: "2016 — 2020",
    type: "Operations",
    description:
      "Environmental Technician at Toronto & Region Conservation Authority (2019–2020) · Site Inspector at David Schaeffer Engineering (2018–2019) · Water Treatment Intern at Region of Peel (2017) · Engineering Intern at JACOBS (2016).",
    tags: ["Engineering", "Environmental", "Infrastructure", "Government"],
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
