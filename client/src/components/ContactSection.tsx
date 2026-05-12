/* ============================================================
   COMPONENT: ContactSection + Footer
   Design: Quiet Authority — clean contact form with teal
   accent, social links, footer with minimal branding.
   ============================================================ */
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Linkedin, Globe, Send, MapPin } from "lucide-react";

const LINKS = [
  {
    icon: <Linkedin size={18} />,
    label: "LinkedIn",
    href: "https://linkedin.com/in/aybello",
    display: "linkedin.com/in/aybello",
  },
  {
    icon: <Globe size={18} />,
    label: "AfroPuppyYoga",
    href: "https://afropuppyyoga.ca",
    display: "afropuppyyoga.ca",
  },
  {
    icon: <Globe size={18} />,
    label: "Echelon Institute",
    href: "https://echeloninstitute.ca",
    display: "echeloninstitute.ca",
  },
  {
    icon: <Mail size={18} />,
    label: "Email",
    href: "mailto:abello@echeloninstitute.ca",
    display: "abello@echeloninstitute.ca",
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

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build mailto link
    const subject = encodeURIComponent(form.subject || `Message from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:abello@echeloninstitute.ca?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <section id="contact" className="py-24 md:py-32" style={{ background: "oklch(0.97 0.003 90)" }}>
        <div className="container">
          <FadeUp>
            <span className="section-label">Contact</span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2
              className="font-['Plus_Jakarta_Sans'] text-4xl md:text-5xl font-bold text-foreground mt-4 mb-4 leading-tight"
              style={{ fontWeight: 800 }}
            >
              Let's connect.
            </h2>
          </FadeUp>
          <FadeUp delay={0.15}>
            <p className="font-['DM_Sans'] text-base text-muted-foreground max-w-lg mb-16 leading-relaxed">
              Whether you're a recruiter, a potential partner, or someone who wants to
              collaborate — I'm happy to hear from you.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact form */}
            <FadeUp delay={0.2}>
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Send size={24} className="text-primary" />
                  </div>
                  <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-foreground mb-2">Message sent!</h3>
                  <p className="font-['DM_Sans'] text-sm text-muted-foreground">
                    Your email client should have opened. I'll get back to you soon.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm font-['DM_Sans'] text-primary hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-['DM_Sans'] text-xs font-medium text-foreground mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full px-4 py-3 bg-white border border-border rounded-xl font-['DM_Sans'] text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      />
                    </div>
                    <div>
                      <label className="block font-['DM_Sans'] text-xs font-medium text-foreground mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 bg-white border border-border rounded-xl font-['DM_Sans'] text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-['DM_Sans'] text-xs font-medium text-foreground mb-2">
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-border rounded-xl font-['DM_Sans'] text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    >
                      <option value="">Select a subject</option>
                      <option value="Job Opportunity">Job Opportunity</option>
                      <option value="Partnership Inquiry">Partnership Inquiry</option>
                      <option value="Corporate Event">Corporate Event (APY)</option>
                      <option value="Educational Partnership">Educational Partnership</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-['DM_Sans'] text-xs font-medium text-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell me what's on your mind..."
                      className="w-full px-4 py-3 bg-white border border-border rounded-xl font-['DM_Sans'] text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-primary text-primary-foreground font-['DM_Sans'] font-medium rounded-xl hover:bg-primary/90 transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 flex items-center justify-center gap-2"
                  >
                    Send Message <Send size={15} />
                  </button>
                </form>
              )}
            </FadeUp>

            {/* Contact info */}
            <div className="space-y-8">
              <FadeUp delay={0.3}>
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-['DM_Sans'] text-sm font-medium text-foreground">Location</div>
                    <div className="font-['DM_Sans'] text-sm text-muted-foreground">Kitchener-Waterloo, Ontario, Canada</div>
                  </div>
                </div>
              </FadeUp>

              <FadeUp delay={0.35}>
                <div>
                  <h3 className="font-['Plus_Jakarta_Sans'] font-semibold text-base text-foreground mb-4">
                    Find me online
                  </h3>
                  <div className="space-y-3">
                    {LINKS.map((link, i) => (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        target={link.href.startsWith("mailto") ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + i * 0.07 }}
                        className="flex items-center gap-3 p-3.5 bg-white rounded-xl border border-border hover:border-primary/30 hover:shadow-sm transition-all duration-200 group"
                      >
                        <div className="text-muted-foreground group-hover:text-primary transition-colors">
                          {link.icon}
                        </div>
                        <div>
                          <div className="font-['DM_Sans'] text-xs text-muted-foreground">{link.label}</div>
                          <div className="font-['DM_Sans'] text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            {link.display}
                          </div>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </FadeUp>

              <FadeUp delay={0.5}>
                <div className="p-5 bg-primary/5 rounded-xl border border-primary/20">
                  <p className="font-['DM_Sans'] text-sm text-muted-foreground leading-relaxed">
                    <span className="font-medium text-foreground">Response time:</span> I typically
                    respond within 24–48 hours. For urgent partnership inquiries, please mention
                    that in your subject line.
                  </p>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border bg-background">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="font-['Plus_Jakarta_Sans'] font-bold text-foreground" style={{ fontWeight: 700 }}>
              Ay Bello
            </div>
            <div className="font-['DM_Sans'] text-xs text-muted-foreground text-center">
              Product Manager · Entrepreneur · Founder · KW, Ontario
            </div>
            <div className="font-['DM_Sans'] text-xs text-muted-foreground">
              © {new Date().getFullYear()} Ay Bello
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
