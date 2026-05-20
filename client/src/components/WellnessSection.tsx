/* ============================================================
   COMPONENT: WellnessSection
   Design: Quiet Authority — editorial lookbook layout
   Layout: Collection name/text on top, large image grid below
   ============================================================ */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles } from "lucide-react";

type CollectionImage = { src: string; alt: string; wide?: boolean };

const COLLECTIONS: Array<{
  id: string;
  name: string;
  tagline: string;
  description: string;
  images: CollectionImage[];
  accent: string;
}> = [
  {
    id: "kikoi",
    name: "Kikoi Collection",
    tagline: "Coastal. Calm. Effortless.",
    description:
      "Inspired by the timeless stripes of East Africa's kikoi cloth. Woven heritage reimagined for movement, comfort, and everyday wellness.",
    images: [
      { src: "/manus-storage/wellness-kikoi_7177286f.png", alt: "Kikoi Collection — original lookbook" },
      { src: "/manus-storage/kikoi-dusk-tide-olive_65c1f2d5.png", alt: "Kikoi Dusk Tide — Olive & Rust" },
      { src: "/manus-storage/kikoi-dusk-tide-navy-blush_0db2b2f4.png", alt: "Kikoi Dusk Tide — Navy & Blush" },
      { src: "/manus-storage/kikoi-dusk-tide-allblack_7a4a57f9.png", alt: "Kikoi Dusk Tide — All Black" },
      { src: "/manus-storage/kikoi-dusk-tide-jacket_9ed0e267.png", alt: "Kikoi Collection — Zip Jacket" },
      { src: "/manus-storage/kikoi-dusk-tide-shorts_272ac760.png", alt: "Kikoi Collection — Shorts Set" },
      { src: "/manus-storage/kikoi-mauve-set_6d2066b1.png", alt: "Kikoi Collection — Mauve Stripe Set" },
      { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663446228701/3PfGRmk4vLNvnFkAk9Lyhw/kikoi-ocean-blue-design-fHB5nN6jffUAQK44fwte7z.webp", alt: "Kikoi Collection — Ocean Blue" },
      { src: "/manus-storage/kikoi-colourways_084a834a.png", alt: "Kikoi Collection — Colourways: Sand, Clay, Ocean Blue, Washed Black", wide: true },
    ],
    accent: "#8B7355",
  },
  {
    id: "kente",
    name: "Kente Collection",
    tagline: "Bold. Rooted. Powerful.",
    description:
      "The geometric brilliance of Kente cloth translated into high-performance activewear. Strength in every stitch.",
    images: [
      { src: "/manus-storage/wellness-kente-1_07a19d46.png", alt: "Kente Collection — sports bra & shorts" },
      { src: "/manus-storage/wellness-kente-yoga_c1f94a93.png", alt: "Kente Collection — yoga set" },
    ],
    accent: "#C8922A",
  },
  {
    id: "dashiki",
    name: "Dashiki Collection",
    tagline: "Vibrant. Free. Unapologetic.",
    description:
      "The iconic dashiki print reimagined for the modern athlete. Wear your culture with every movement.",
    images: [
      { src: "/manus-storage/wellness-dashiki-1_fd2b287a.png", alt: "Dashiki Collection — red set" },
      { src: "/manus-storage/wellness-dashiki-2_b4072ba6.png", alt: "Dashiki Collection — black set" },
    ],
    accent: "#B91C1C",
  },
  {
    id: "ankara",
    name: "Ankara Collection",
    tagline: "Pattern. Purpose. Pride.",
    description:
      "Rich ankara prints meet four-way stretch fabric. From studio to street, carry your heritage with confidence.",
    images: [
      { src: "/manus-storage/wellness-ankara-1_1dfbd9b6.png", alt: "Ankara Collection — white & gold" },
      { src: "/manus-storage/wellness-ankara-2_a2d25bd0.png", alt: "Ankara Collection — shorts detail" },
      { src: "/manus-storage/wellness-ankara-3_da583502.png", alt: "Ankara Collection — red set" },
      { src: "/manus-storage/wellness-apy-teal_ae08b26d.png", alt: "AfroPuppyYoga teal set" },
      { src: "/manus-storage/wellness-spiral_c765d1aa.png", alt: "Ankara spiral print full set" },
      { src: "/manus-storage/wellness-ankara-yoga_3edd0e9c.png", alt: "Ankara yoga set" },
    ],
    accent: "#0D6B8C",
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

function CollectionCard({ collection, index }: { collection: (typeof COLLECTIONS)[0]; index: number }) {
  const count = collection.images.length;
  // Choose columns: 1→1col, 2→2col, 3-4→2col, 5-6→3col
  const gridCols =
    count === 1 ? "grid-cols-1" :
    count === 2 ? "grid-cols-2" :
    count <= 4  ? "grid-cols-2 md:grid-cols-2" :
                  "grid-cols-2 md:grid-cols-3";

  return (
    <FadeUp delay={0.1 + index * 0.1}>
      <div className="mb-20 md:mb-28">
        {/* Collection header — full width, text on top */}
        <div className="mb-8">
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-['DM_Sans'] font-semibold tracking-widest uppercase mb-3"
            style={{ backgroundColor: `${collection.accent}18`, color: collection.accent }}
          >
            {collection.tagline}
          </div>
          <h3
            className="font-['Plus_Jakarta_Sans'] text-3xl md:text-4xl font-bold text-foreground leading-tight mb-3"
            style={{ fontWeight: 800 }}
          >
            {collection.name}
          </h3>
          <p className="font-['DM_Sans'] text-base text-muted-foreground leading-relaxed max-w-2xl">
            {collection.description}
          </p>
          <div className="flex items-center gap-3 mt-4">
            <span
              className="text-xs font-['DM_Sans'] font-semibold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: `${collection.accent}15`, color: collection.accent }}
            >
              {count} {count === 1 ? "piece" : "pieces"}
            </span>
            <div className="flex items-center gap-2">
              <div className="w-6 h-0.5 rounded-full" style={{ backgroundColor: collection.accent }} />
              <span className="font-['DM_Sans'] text-sm text-muted-foreground">Coming Soon</span>
            </div>
          </div>
        </div>

        {/* Image grid — full width below the text */}
        <div className={`grid ${gridCols} gap-4`}>
          {collection.images.map((img, i) => (
            img.wide ? (
              /* Wide/landscape image — spans all columns, natural aspect ratio */
              <div
                key={i}
                className="col-span-2 md:col-span-3 relative overflow-hidden rounded-2xl shadow-sm group bg-[#F5F3F0]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
            ) : (
              <div
                key={i}
                className="relative overflow-hidden rounded-2xl aspect-[3/4] shadow-sm group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              </div>
            )
          ))}
        </div>
      </div>
    </FadeUp>
  );
}

export default function WellnessSection() {
  return (
    <section id="wellness" className="py-24 md:py-32 bg-[#FAFAF8]">
      <div className="container">
        {/* Section header */}
        <FadeUp>
          <span className="section-label">Wellness Line</span>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2
            className="font-['Plus_Jakarta_Sans'] text-4xl md:text-5xl font-bold text-foreground mt-4 mb-4 leading-tight"
            style={{ fontWeight: 800 }}
          >
            Wear Your Heritage.
            <br />
            <span className="text-primary">Move with Purpose.</span>
          </h2>
        </FadeUp>
        <FadeUp delay={0.15}>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-16">
            <p className="font-['DM_Sans'] text-base text-muted-foreground max-w-xl leading-relaxed">
              A forthcoming activewear line rooted in African textile heritage — kente, dashiki,
              ankara, and kikoi prints reimagined for modern movement and everyday wellness.
              Each collection is a celebration of culture, craft, and confidence.
            </p>
            <div className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 w-fit">
              <Sparkles size={14} className="text-primary" />
              <span className="font-['DM_Sans'] text-sm font-medium text-primary whitespace-nowrap">
                In Development
              </span>
            </div>
          </div>
        </FadeUp>

        {/* Collections */}
        <div>
          {COLLECTIONS.map((collection, i) => (
            <CollectionCard key={collection.id} collection={collection} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <FadeUp delay={0.3}>
          <div className="border-t border-border pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-foreground" style={{ fontWeight: 700 }}>
                Interested in collaborating or investing?
              </p>
              <p className="font-['DM_Sans'] text-sm text-muted-foreground mt-1">
                This line is in active development. Reach out to discuss partnerships or early interest.
              </p>
            </div>
            <a
              href="mailto:abello@echeloninstitute.ca?subject=Wellness Line Collaboration"
              className="flex-shrink-0 px-6 py-3 bg-foreground text-background font-['DM_Sans'] font-medium rounded-full hover:bg-foreground/90 transition-colors text-sm whitespace-nowrap"
            >
              Get in Touch
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
