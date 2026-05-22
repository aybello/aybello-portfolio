/* ============================================================
   COMPONENT: WorkSection
   Design: Quiet Authority — clean portfolio grid
   Layout: Section header + project cards with preview, tags, description, live link
   ============================================================ */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Globe } from "lucide-react";

type Project = {
  title: string;
  client: string;
  description: string;
  tags: string[];
  url: string;
  preview: string;
  year: string;
};

const PROJECTS: Project[] = [
  {
    title: "Fluffy Glaze Donut",
    client: "Client Project",
    description:
      "Full website for an artisan donut shop serving Kitchener & Guelph, Ontario. Includes an online menu, plant-based collection, customer reviews, two-location finder, and online ordering integration.",
    tags: ["Web Design", "React", "Small Business", "Food & Beverage"],
    url: "https://fluffyglaze.manus.space",
    preview: "/manus-storage/fluffy-glaze-preview_274166a8.webp",
    year: "2025",
  },
];

export default function WorkSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="work" ref={ref} className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span
            className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-4"
            style={{ color: "#0D9488", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Client Work
          </span>
          <h2
            className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Selected Projects
          </h2>
          <p className="text-lg text-gray-500 max-w-xl" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Beyond my ventures, I help businesses build their digital presence — from concept to launch.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:border-teal-200 hover:shadow-xl transition-all duration-500"
            >
              {/* Preview Image */}
              <div className="relative overflow-hidden aspect-[16/9] bg-gray-100">
                <img
                  src={project.preview}
                  alt={`${project.title} website preview`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 flex items-center gap-2 bg-white text-gray-900 font-semibold px-5 py-2.5 rounded-full text-sm shadow-lg"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    <Globe size={15} />
                    View Live Site
                  </a>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span
                      className="text-xs font-semibold tracking-widest uppercase"
                      style={{ color: "#0D9488", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {project.client} · {project.year}
                    </span>
                    <h3
                      className="text-xl font-bold text-gray-900 mt-1"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {project.title}
                    </h3>
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 p-2 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-teal-600 hover:border-teal-300 transition-colors duration-200 ml-4 mt-1"
                    aria-label="View live site"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>

                <p
                  className="text-gray-500 text-sm leading-relaxed mb-4"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-500"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* "More coming soon" placeholder card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-gray-50 rounded-2xl border border-dashed border-gray-200 flex flex-col items-center justify-center p-12 text-center min-h-[320px]"
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
              style={{ backgroundColor: "#F0FDFA" }}
            >
              <Globe size={22} style={{ color: "#0D9488" }} />
            </div>
            <h3
              className="text-lg font-semibold text-gray-700 mb-2"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Your Project Here
            </h3>
            <p
              className="text-sm text-gray-400 max-w-xs"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Interested in working together? I help businesses build their digital presence from the ground up.
            </p>
            <a
              href="mailto:abello@echeloninstitute.ca"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full border border-teal-500 text-teal-600 hover:bg-teal-50 transition-colors duration-200"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
