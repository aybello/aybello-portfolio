/* ============================================================
   COMPONENT: CredentialsSection
   Design: Quiet Authority — masonry-style credential cards,
   award highlights, education timeline.
   ============================================================ */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, GraduationCap, BadgeCheck, Trophy } from "lucide-react";

const CERTIFICATIONS = [
  {
    title: "Master of Digital Transformation & Innovation (MDTI)",
    issuer: "University of Ottawa",
    detail: "4.0 GPA — In Progress (Sep 2024 – Sep 2025)",
    icon: <GraduationCap size={20} className="text-primary" />,
    highlight: true,
  },
  {
    title: "Project Management Professional (PMP)",
    issuer: "Project Management Institute",
    detail: "Active Certification",
    icon: <BadgeCheck size={20} className="text-primary" />,
    highlight: false,
  },
  {
    title: "Certified Scrum Product Owner (CSPO)",
    issuer: "Scrum Alliance",
    detail: "Active Certification",
    icon: <BadgeCheck size={20} className="text-primary" />,
    highlight: false,
  },
  {
    title: "Lean Six Sigma Black Belt (LSSBB)",
    issuer: "Process Excellence",
    detail: "Active Certification",
    icon: <BadgeCheck size={20} className="text-primary" />,
    highlight: false,
  },
  {
    title: "LEED AP · EIT · IBM Product Manager",
    issuer: "Multiple Issuers",
    detail: "Salesforce Sales Ops · Google Data Analytics · BrainStation PM · Tableau BI Analyst",
    icon: <BadgeCheck size={20} className="text-primary" />,
    highlight: false,
  },
  {
    title: "Bachelor of Engineering, Environmental Engineering",
    issuer: "University of Guelph",
    detail: "Co-op program — foundation in systems thinking, project delivery, and technical operations",
    icon: <GraduationCap size={20} className="text-primary" />,
    highlight: false,
  },
];

const AWARDS = [
  {
    title: "NextGen Pitch Bootcamp Winner",
    org: "CCAWR / SDG Idea Factory, Waterloo Region",
    year: "2025",
    icon: <Trophy size={18} className="text-amber-500" />,
  },
  {
    title: "Brothers Who Care LEGUP Den",
    org: "Business Pitch Competition Winner",
    year: "2025",
    icon: <Trophy size={18} className="text-amber-500" />,
  },
  {
    title: "WEAO Student Design Competition",
    org: "Water Environment Association of Ontario",
    year: "2018",
    icon: <Award size={18} className="text-amber-500" />,
  },
];

const SKILLS = [
  "Product Management", "Project Management", "Process Improvement",
  "Lean Six Sigma Black Belt", "Stakeholder Management", "Power BI / Tableau",
  "React / TypeScript", "Node.js / tRPC", "SQL / MySQL",
  "AI & Generative AI", "Agile / Scrum", "Digital Transformation",
  "Go-To-Market Strategy", "Team Leadership", "Product Roadmapping",
  "Jira / Confluence / Notion", "Salesforce / HubSpot", "Stripe / Luma",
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

export default function CredentialsSection() {
  return (
    <section id="credentials" className="py-24 md:py-32" style={{ background: "oklch(0.97 0.003 90)" }}>
      <div className="container">
        <FadeUp>
          <span className="section-label">Credentials</span>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2
            className="font-['Plus_Jakarta_Sans'] text-4xl md:text-5xl font-bold text-foreground mt-4 mb-16 leading-tight"
            style={{ fontWeight: 800 }}
          >
            Certified. Recognized.
            <br />
            <span className="text-primary">Proven in the field.</span>
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Certifications */}
          <div className="lg:col-span-2">
            <FadeUp delay={0.15}>
              <h3 className="font-['Plus_Jakarta_Sans'] font-semibold text-lg text-foreground mb-6">
                Education & Certifications
              </h3>
            </FadeUp>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert, i) => (
                <FadeUp key={cert.title} delay={0.2 + i * 0.08}>
                  <div
                    className={`p-5 rounded-xl border transition-all duration-200 hover:shadow-md ${
                      cert.highlight
                        ? "bg-primary/5 border-primary/30"
                        : "bg-white border-border hover:border-primary/20"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex-shrink-0">{cert.icon}</div>
                      <div>
                        <div className="font-['Plus_Jakarta_Sans'] font-semibold text-sm text-foreground leading-snug">
                          {cert.title}
                        </div>
                        <div className="font-['DM_Sans'] text-xs text-primary/80 mt-1">
                          {cert.issuer}
                        </div>
                        <div className="font-['DM_Sans'] text-xs text-muted-foreground mt-1 leading-snug">
                          {cert.detail}
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>

            {/* Skills */}
            <FadeUp delay={0.5}>
              <h3 className="font-['Plus_Jakarta_Sans'] font-semibold text-lg text-foreground mt-10 mb-5">
                Skills & Expertise
              </h3>
            </FadeUp>
            <FadeUp delay={0.55}>
              <div className="flex flex-wrap gap-2">
                {SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-white text-foreground text-xs font-['DM_Sans'] font-medium rounded-full border border-border hover:border-primary hover:text-primary transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Awards */}
          <div>
            <FadeUp delay={0.2}>
              <h3 className="font-['Plus_Jakarta_Sans'] font-semibold text-lg text-foreground mb-6">
                Awards & Recognition
              </h3>
            </FadeUp>
            <div className="space-y-4">
              {AWARDS.map((award, i) => (
                <FadeUp key={award.title} delay={0.25 + i * 0.1}>
                  <div className="p-5 bg-white rounded-xl border border-border hover:border-amber-200 hover:shadow-md transition-all duration-200 group">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex-shrink-0">{award.icon}</div>
                      <div>
                        <div className="font-['Plus_Jakarta_Sans'] font-semibold text-sm text-foreground group-hover:text-amber-600 transition-colors leading-snug">
                          {award.title}
                        </div>
                        <div className="font-['DM_Sans'] text-xs text-muted-foreground mt-1 leading-snug">
                          {award.org}
                        </div>
                        <div className="font-['DM_Sans'] text-xs text-amber-500 font-medium mt-1.5">
                          {award.year}
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>

            {/* CCPC note */}
            <FadeUp delay={0.55}>
              <div className="mt-6 p-5 bg-primary/5 rounded-xl border border-primary/20">
                <div className="font-['Plus_Jakarta_Sans'] font-semibold text-sm text-foreground mb-2">
                  CCPC Incorporated
                </div>
                <p className="font-['DM_Sans'] text-xs text-muted-foreground leading-relaxed">
                  All ventures are structured under a Canadian-Controlled Private Corporation,
                  qualifying for the $1.25M Lifetime Capital Gains Exemption on business sale.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
