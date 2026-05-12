/* ============================================================
   COMPONENT: PartnershipsSection
   Design: Quiet Authority — dedicated partnerships page section
   with clear value propositions and CTA.
   ============================================================ */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Handshake, Building2, GraduationCap, Heart, Mail } from "lucide-react";

const PARTNERSHIP_TYPES = [
  {
    icon: <Building2 size={24} className="text-primary" />,
    title: "Corporate Wellness",
    description:
      "Bring AfroPuppyYoga to your team. Private puppy yoga events for corporate wellness days, team building, and employee appreciation. Past clients include Manulife, Wilfrid Laurier University, and Manitoba Ringette.",
    cta: "Book a Corporate Event",
    href: "mailto:hello@afropuppyyoga.ca",
  },
  {
    icon: <GraduationCap size={24} className="text-primary" />,
    title: "Educational Partnerships",
    description:
      "Partner with Echelon Institute or TradePrep to offer exam prep resources to your students, employees, or members. Ideal for municipalities, unions, trade associations, and engineering schools.",
    cta: "Explore Partnership",
    href: "mailto:hello@echeloninstitute.ca",
  },
  {
    icon: <Heart size={24} className="text-primary" />,
    title: "Breeder & Venue Partners",
    description:
      "AfroPuppyYoga works with a curated network of breeders and studio venues across Ontario. If you have puppies, a studio space, or a community that aligns with our values, let's talk.",
    cta: "Partner with APY",
    href: "mailto:hello@afropuppyyoga.ca",
  },
  {
    icon: <Handshake size={24} className="text-primary" />,
    title: "Strategic Collaborations",
    description:
      "Open to co-marketing, sponsorships, content collaborations, and strategic introductions across wellness, education, and technology. If you see a fit, reach out directly.",
    cta: "Start a Conversation",
    href: "mailto:abello@echeloninstitute.ca",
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

export default function PartnershipsSection() {
  return (
    <section id="partnerships" className="py-24 md:py-32 bg-background">
      <div className="container">
        <FadeUp>
          <span className="section-label">Partnerships</span>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2
            className="font-['Plus_Jakarta_Sans'] text-4xl md:text-5xl font-bold text-foreground mt-4 mb-4 leading-tight"
            style={{ fontWeight: 800 }}
          >
            Let's build something
            <br />
            <span className="text-primary">together.</span>
          </h2>
        </FadeUp>
        <FadeUp delay={0.15}>
          <p className="font-['DM_Sans'] text-base text-muted-foreground max-w-xl mb-16 leading-relaxed">
            I'm open to partnerships that create real value — for businesses, communities,
            and individuals. Here's where I see the most opportunity.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {PARTNERSHIP_TYPES.map((p, i) => (
            <FadeUp key={p.title} delay={0.2 + i * 0.08}>
              <div className="group p-7 bg-white rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 bg-accent rounded-xl">{p.icon}</div>
                  <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-foreground group-hover:text-primary transition-colors" style={{ fontWeight: 700 }}>
                    {p.title}
                  </h3>
                </div>
                <p className="font-['DM_Sans'] text-sm text-muted-foreground leading-relaxed flex-1 mb-5">
                  {p.description}
                </p>
                <a
                  href={p.href}
                  className="inline-flex items-center gap-2 text-sm font-['DM_Sans'] font-medium text-primary hover:text-primary/80 transition-colors group/link"
                >
                  {p.cta}
                  <span className="transition-transform duration-200 group-hover/link:translate-x-1">→</span>
                </a>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* General partnership CTA */}
        <FadeUp delay={0.5}>
          <div className="p-8 md:p-10 rounded-2xl bg-primary text-primary-foreground flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0">
              <Mail size={36} className="text-primary-foreground/80" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl mb-2" style={{ fontWeight: 700 }}>
                Don't see your use case?
              </h3>
              <p className="font-['DM_Sans'] text-sm text-primary-foreground/80 leading-relaxed">
                If you have an idea for how we could work together, I'd love to hear it.
                Reach out directly and let's explore the possibilities.
              </p>
            </div>
            <a
              href="mailto:abello@echeloninstitute.ca"
              className="flex-shrink-0 px-6 py-3 bg-white text-primary font-['DM_Sans'] font-medium rounded-full hover:bg-white/90 transition-colors text-sm whitespace-nowrap"
            >
              Send a Message
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
