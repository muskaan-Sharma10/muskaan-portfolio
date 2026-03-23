import { useState } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import { SectionHeading } from "./About";

const socialLinks = [
  { label: "GitHub", href: personalInfo.github, color: "#4FC3F7", icon: "⌨️" },
  { label: "LinkedIn", href: personalInfo.linkedin, color: "#00F5FF", icon: "🔗" },
  { label: "Email", href: `mailto:${personalInfo.email}`, color: "#BD00FF", icon: "📧" },
  { label: "Phone", href: `tel:${personalInfo.phone}`, color: "#FF006E", icon: "📱" },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can integrate EmailJS here:
    // import emailjs from '@emailjs/browser'
    // emailjs.send(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY)
    setStatus("sent");
    setTimeout(() => setStatus(null), 4000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const inputClass =
    "w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 font-rajdhani text-white/80 text-sm placeholder-white/20 outline-none focus:border-cyan-400/50 focus:bg-cyan-400/5 transition-all duration-300";

  return (
    <section id="contact" className="relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(0,245,255,0.05) 0%, transparent 70%)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeading
          label="Let's Connect"
          title={<>Get In <span className="gradient-text">Touch</span></>}
          subtitle="Open to opportunities, collaborations, and interesting projects"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left - info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-exo text-white/50 leading-relaxed mb-10 text-base">
              I'm currently looking for internship opportunities and open to freelance projects. 
              If you have an exciting project or just want to say hi — my inbox is always open!
            </p>

            <div className="space-y-4">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  whileHover={{ x: 8 }}
                  className="flex items-center gap-4 p-4 glass rounded-xl group transition-all duration-300"
                  style={{ borderColor: `${link.color}22` }}
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                    style={{ background: `${link.color}15`, border: `1px solid ${link.color}33` }}>
                    {link.icon}
                  </div>
                  <div>
                    <div className="font-orbitron text-xs tracking-widest uppercase text-white/30 mb-0.5">{link.label}</div>
                    <div className="font-rajdhani text-sm group-hover:text-cyan-300 transition-colors text-white/70">
                      {link.href.replace("mailto:", "").replace("tel:", "")}
                    </div>
                  </div>
                  <div className="ml-auto text-white/20 group-hover:text-cyan-400 transition-colors">→</div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right - form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-rajdhani text-xs tracking-widest uppercase text-white/30 mb-2">Name</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange}
                    placeholder="Your name" className={inputClass} required />
                </div>
                <div>
                  <label className="block font-rajdhani text-xs tracking-widest uppercase text-white/30 mb-2">Email</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange}
                    placeholder="your@email.com" className={inputClass} required />
                </div>
              </div>
              <div>
                <label className="block font-rajdhani text-xs tracking-widest uppercase text-white/30 mb-2">Subject</label>
                <input type="text" name="subject" value={form.subject} onChange={handleChange}
                  placeholder="What's this about?" className={inputClass} required />
              </div>
              <div>
                <label className="block font-rajdhani text-xs tracking-widest uppercase text-white/30 mb-2">Message</label>
                <textarea name="message" value={form.message} onChange={handleChange}
                  placeholder="Tell me more..." rows={5} className={`${inputClass} resize-none`} required />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 font-orbitron text-sm font-bold tracking-widest uppercase relative overflow-hidden group"
                style={{ background: "linear-gradient(135deg, #00F5FF22, #BD00FF22)", border: "1px solid rgba(0,245,255,0.4)" }}
              >
                <span className="relative z-10 text-cyan-400 group-hover:text-white transition-colors">
                  {status === "sent" ? "✓ Message Sent!" : "Send Message →"}
                </span>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(135deg, #00F5FF, #BD00FF)" }} />
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          className="text-center mt-20 pt-10 border-t border-white/5"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        >
          <div className="font-orbitron text-lg gradient-text font-bold mb-2">MUSKAAN SHARMA</div>
          <p className="font-rajdhani text-white/20 text-sm tracking-widest">
            B.Tech CSE · Full Stack Developer · LPU · 2023–Present
          </p>
          <p className="font-rajdhani text-white/10 text-xs mt-4 tracking-widest">
            Built with React · Framer Motion · Tailwind CSS
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
