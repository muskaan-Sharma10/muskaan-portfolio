import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { personalInfo } from "../data/portfolioData";


const SectionHeading = ({ label, title, subtitle }) => (
  <div className="text-center mb-16">
    <motion.span
      className="inline-block font-rajdhani text-xs tracking-[0.4em] uppercase text-cyan-400/60 mb-3"
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
    >
      ✦ {label} ✦
    </motion.span>
    <motion.h2
      className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-4"
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: 0.1 }}
    >
      {title}
    </motion.h2>
    {subtitle && (
      <p className="font-rajdhani text-white/40 max-w-xl mx-auto">{subtitle}</p>
    )}
    <motion.div
      className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
      initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
      viewport={{ once: true }} transition={{ delay: 0.3 }}
    />
  </div>
);

export { SectionHeading };

const infoItems = [
  { label: "University", value: "Lovely Professional University", icon: "🎓" },
  { label: "Degree", value: "B.Tech CSE – 3rd Year", icon: "📐" },
  { label: "Minor", value: "Full Stack Web Development", icon: "💻" },
  { label: "Location", value: "Jalandhar, Punjab, India", icon: "📍" },
  { label: "Email", value: personalInfo.email, icon: "📧" },
  { label: "CGPA", value: "6.97", icon: "⭐" },
];

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" className="relative">
      {/* Section glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(189,0,255,0.04) 0%, transparent 70%)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 z-10 relative">
        <SectionHeading label="Who I Am" title={<>About <span className="gradient-text">Me</span></>} />

        <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="glass rounded-2xl p-8 tilt-card">
              <p className="font-exo text-white/70 leading-relaxed text-base mb-6">
                {personalInfo.bio}
              </p>
              <p className="font-exo text-white/50 leading-relaxed text-sm mb-8">
                When I'm not writing code, I express myself through painting and creative arts — participating in LPU's cultural fests like One India, One World, and Spectra.
              </p>
              <div className="flex gap-4 flex-wrap">
                <a href={personalInfo.github} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 font-rajdhani text-sm tracking-widest uppercase border border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10 transition-all rounded-sm">
                  GitHub ↗
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 font-rajdhani text-sm tracking-widest uppercase border border-purple-500/30 text-purple-400 hover:bg-purple-400/10 transition-all rounded-sm">
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </motion.div>

          {/* Info grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {infoItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i + 0.3 }}
                className="glass rounded-xl p-4 hover:border-cyan-400/30 transition-all duration-300 group"
              >
                <div className="text-xl mb-2">{item.icon}</div>
                <div className="font-rajdhani text-xs tracking-widest uppercase text-white/30 mb-1">{item.label}</div>
                <div className="font-rajdhani text-sm text-white/80 group-hover:text-cyan-300 transition-colors">{item.value}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
  
    </section>
  );
};

export default About;
