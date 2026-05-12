/* ============================================================
   COMPONENT: WellnessSection
   Design: Quiet Authority — editorial lookbook layout for the
   upcoming African heritage activewear wellness line.
   Collections: Kikoi, Kente, Dashiki, Ankara
   ============================================================ */
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Sparkles } from "lucide-react";

const COLLECTIONS = [
  {
    id: "kikoi",
    name: "Kikoi Collection",
    tagline: "Coastal. Calm. Effortless.",
    description:
      "Inspired by the timeless stripes of East Africa's kikoi cloth. Woven heritage reimagined for movement, comfort, and everyday wellness.",
    images: [
      { src: "/manus-storage/wellness-kikoi_7177286f.png", alt: "Kikoi Collection — full lookbook" },
      { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663446228701/3PfGRmk4vLNvnFkAk9Lyhw/kikoi-new-design-1-A4vVKX5gSdaNtBhQ3VUs9U.webp", alt: "Kikoi Night Coast — navy sports bra & leggings" },
      { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663446228701/3PfGRmk4vLNvnFkAk9Lyhw/kikoi-new-design-2-3SYAbh8E2wuQvqTN6anX6K.webp", alt: "Kikoi Dusk Tide — wide-leg yoga set" },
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

function CollectionCard({
  collection,
  index,
}: {
  collection: (typeof COLLECTIONS)[0];
  index: number;
}) {
  const [hoveredImg, setHoveredImg] = useState<number | null>(null);
  const isEven = index % 2 === 0;

  return (
    <FadeUp delay={0.1 + index * 0.1}>
      <div
        className={`flex flex-col ${
          isEven ? "md:flex-row" : "md:flex-row-reverse"
        } gap-8 md:gap-12 items-center mb-20 md:mb-28`}
      >
        {/* Image grid */}
        <div className="w-full md:w-1/2">
          {collection.images.length === 1 ? (
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] max-w-sm mx-auto md:mx-0">
              <img
                src={collection.images[0].src}
                alt={collection.images[0].alt}
                className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          ) : collection.images.length === 2 ? (
            <div className="grid grid-cols-2 gap-3">
              {collection.images.map((img, i) => (
                <div
                  key={i}
                  className={`relative overflow-hidden rounded-xl ${
                    i === 0 ? "aspect-[2/3]" : "aspect-[2/3] mt-8"
                  }`}
                  onMouseEnter={() => setHoveredImg(i)}
                  onMouseLeave={() => setHoveredImg(null)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className={`w-full h-full object-cover object-top transition-transform duration-700 ${
                      hoveredImg === i ? "scale-105" : "scale-100"
                    }`}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {collection.images.map((img, i) => (
                <div
                  key={i}
                  className={`relative overflow-hidden rounded-xl ${
                    i === 0 ? "col-span-2 aspect-[3/4]" : "aspect-[2/3]"
                  } ${i === 3 ? "col-span-2" : ""}`}
                  onMouseEnter={() => setHoveredImg(i)}
                  onMouseLeave={() => setHoveredImg(null)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className={`w-full h-full object-cover object-top transition-transform duration-700 ${
                      hoveredImg === i ? "scale-105" : "scale-100"
                    }`}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Text */}
        <div className="w-full md:w-1/2 space-y-4">
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-['DM_Sans'] font-semibold tracking-widest uppercase"
            style={{ backgroundColor: `${collection.accent}18`, color: collection.accent }}
          >
            {collection.tagline}
          </div>
          <h3
            className="font-['Plus_Jakarta_Sans'] text-3xl md:text-4xl font-bold text-foreground leading-tight"
            style={{ fontWeight: 800 }}
          >
            {collection.name}
          </h3>
          <p className="font-['DM_Sans'] text-base text-muted-foreground leading-relaxed max-w-md">
            {collection.description}
          </p>
          <div className="flex items-center gap-2 pt-2">
            <div
              className="w-8 h-0.5 rounded-full"
              style={{ backgroundColor: collection.accent }}
            />
            <span className="font-['DM_Sans'] text-sm text-muted-foreground">
              Coming Soon
            </span>
          </div>
        </div>
      </div>
    </FadeUp>
  );
}

export default function WellnessSection() {
  return (
    <section id="wellness" className="py-24 md:py-32 bg-[#FAFAF8]">
      <div className="container">
        {/* Header */}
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
