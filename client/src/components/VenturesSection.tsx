/* ============================================================
   COMPONENT: VenturesSection
   Design: Quiet Authority — venture cards with generated
   images, hover lift, teal accent on active state.
   ============================================================ */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, TrendingUp, Users, BookOpen, Wrench } from "lucide-react";

const APY_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663446228701/3PfGRmk4vLNvnFkAk9Lyhw/venture-apy-Emyrc95385bFxUyS9b2uXG.webp";
const ECHELON_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663446228701/3PfGRmk4vLNvnFkAk9Lyhw/venture-echelon-H3DQ3nhBVQZrwuyuGAtGuM.webp";
const TRADEPREP_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663446228701/3PfGRmk4vLNvnFkAk9Lyhw/venture-tradeprep-757BVDasLGufHpbBGo3HjN.webp";

const VENTURES = [
  {
    name: "AfroPuppyYoga",
    tagline: "Canada's premier Afrobeats-themed puppy yoga events business.",
    description:
      "Weekend yoga sessions with live puppies set to Afrobeats and Caribbean music. Operating in Kitchener-Waterloo and Hamilton, with Oakville planned as location 3. Built to be founder-independent and positioned for a $750K–$1M exit.",
    image: APY_IMG,
    url: "https://afropuppyyoga.ca",
    status: "Live & Scaling",
    statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: <Users size={16} />,
    stats: [
      { label: "Annualized Revenue", value: "$301K+" },
      { label: "Customer Rating", value: "4.88 / 5" },
      { label: "Instagram Followers", value: "10,900" },
      { label: "YoY Growth", value: "+293%" },
    ],
    tags: ["Wellness Events", "Afrobeats", "KW + Hamilton"],
  },
  {
    name: "Echelon Institute",
    tagline: "Canada's first AI-powered exam prep for water & wastewater operators.",
    description:
      "15,712 practice questions across 27 courses covering Ontario MECP/OWWCO and WPI certification tracks. Features an AI tutor, mock exams, flashcards, and a student performance dashboard. Built by a certified engineer who has worked in the same municipalities these operators serve.",
    image: ECHELON_IMG,
    url: "https://echeloninstitute.ca",
    status: "Live",
    statusColor: "bg-blue-50 text-blue-700 border-blue-200",
    icon: <BookOpen size={16} />,
    stats: [
      { label: "Practice Questions", value: "15,712" },
      { label: "Courses", value: "27" },
      { label: "Certification Tracks", value: "Ontario + WPI" },
      { label: "Free Trial", value: "15 Questions" },
    ],
    tags: ["EdTech", "AI Tutor", "Water Engineering"],
  },
  {
    name: "TradePrep",
    tagline: "Canadian Power Engineering exam prep for SOPEEC certification.",
    description:
      "Full-stack platform targeting 750+ questions per paper across 16 SOPEEC papers. Beats the market leader on volume and bundles AI tutoring, mock exams, formula sheets, and flashcards. Platform infrastructure complete — question bank seeding in progress.",
    image: TRADEPREP_IMG,
    url: "https://tradeprep-kthsd2ee.manus.space",
    status: "In Development",
    statusColor: "bg-amber-50 text-amber-700 border-amber-200",
    icon: <Wrench size={16} />,
    stats: [
      { label: "Target Questions/Paper", value: "750+" },
      { label: "SOPEEC Papers", value: "16" },
      { label: "Platform Status", value: "60% Built" },
      { label: "Stripe Products", value: "10" },
    ],
    tags: ["EdTech", "Trades", "Power Engineering"],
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

export default function VenturesSection() {
  return (
    <section id="ventures" className="py-24 md:py-32 bg-background">
      <div className="container">
        <FadeUp>
          <span className="section-label">Ventures</span>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2
            className="font-['Plus_Jakarta_Sans'] text-4xl md:text-5xl font-bold text-foreground mt-4 mb-4 leading-tight"
            style={{ fontWeight: 800 }}
          >
            Three businesses.
            <br />
            <span className="text-primary">All founder-independent.</span>
          </h2>
        </FadeUp>
        <FadeUp delay={0.15}>
          <p className="font-['DM_Sans'] text-base text-muted-foreground max-w-xl mb-16 leading-relaxed">
            Each venture is built to operate without me at the centre — with systems,
            teams, and technology that scale.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {VENTURES.map((venture, i) => (
            <FadeUp key={venture.name} delay={0.2 + i * 0.1}>
              <div className="venture-card group flex flex-col bg-white rounded-2xl border border-border overflow-hidden h-full">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={venture.image}
                    alt={venture.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span
                      className={`px-2.5 py-1 text-xs font-['DM_Sans'] font-medium rounded-full border ${venture.statusColor}`}
                    >
                      {venture.status}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3
                      className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-foreground group-hover:text-primary transition-colors"
                      style={{ fontWeight: 700 }}
                    >
                      {venture.name}
                    </h3>
                    <a
                      href={venture.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors ml-2 mt-1 flex-shrink-0"
                    >
                      <ExternalLink size={15} />
                    </a>
                  </div>

                  <p className="font-['DM_Sans'] text-sm font-medium text-primary mb-3">
                    {venture.tagline}
                  </p>

                  <p className="font-['DM_Sans'] text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                    {venture.description}
                  </p>

                  {/* Stats grid */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    {venture.stats.map((stat) => (
                      <div key={stat.label} className="bg-accent/50 rounded-lg p-3">
                        <div className="font-['Plus_Jakarta_Sans'] font-bold text-sm text-foreground" style={{ fontWeight: 700 }}>
                          {stat.value}
                        </div>
                        <div className="font-['DM_Sans'] text-xs text-muted-foreground mt-0.5 leading-tight">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {venture.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-background text-muted-foreground text-xs font-['DM_Sans'] rounded-md border border-border"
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

        {/* Revenue callout */}
        <FadeUp delay={0.5}>
          <div className="mt-16 p-8 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0">
              <TrendingUp size={40} className="text-primary" />
            </div>
            <div>
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-foreground mb-1" style={{ fontWeight: 700 }}>
                Building toward financial independence
              </h3>
              <p className="font-['DM_Sans'] text-sm text-muted-foreground leading-relaxed">
                AfroPuppyYoga generated $77,756 in Q1 2026 alone — a 293% YoY increase. Echelon Institute
                is live with 27 courses. TradePrep is 60% built. The goal: multiple cash-flowing assets
                with APY as the first exit candidate at $750K–$1M.
              </p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
