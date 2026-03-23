import { motion } from "framer-motion";
import { achievements, participation, experience } from "../data/portfolioData";
import { SectionHeading } from "./About";
import { certifications } from "../data/portfolioData";


const AchievementCard = ({ item, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.85 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
    whileHover={{ y: -6, transition: { duration: 0.2 } }}
    className="glass rounded-2xl p-6 tilt-card group relative overflow-hidden"
    style={{ borderColor: `${item.color}22` }}
  >
    {/* Background number */}
    <div className="absolute top-3 right-4 font-orbitron text-5xl font-black opacity-5 select-none"
      style={{ color: item.color }}>
      {item.rank.replace(/[^0-9a-z]/gi, "").slice(0, 4)}
    </div>

    <div className="text-3xl mb-3">{item.icon}</div>
    <div className="font-orbitron text-xs font-bold mb-2 tracking-widest" style={{ color: item.color }}>
      {item.rank}
    </div>
    <h4 className="font-orbitron text-sm text-white font-bold mb-2 leading-snug group-hover:text-cyan-300 transition-colors">
      {item.title}
    </h4>
    <p className="font-exo text-white/40 text-xs leading-relaxed mb-3">{item.desc}</p>
    <div className="font-rajdhani text-xs text-white/20 tracking-widest">{item.date}</div>

    {/* Bottom glow */}
    <div className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      style={{ background: `linear-gradient(90deg, transparent, ${item.color}, transparent)` }} />
  </motion.div>
);


const ParticipationCard = ({ item, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.12 }}
    className="glass rounded-2xl p-6 tilt-card group"
    style={{ borderColor: `${item.color}22` }}
  >

    <img 
      src={item.image} 
      alt={item.name} 
      className="w-full h-40 object-cover rounded-lg mb-3"
    />

    <div className="font-rajdhani text-xs tracking-widest uppercase mb-1" style={{ color: item.color }}>
      {item.type}
    </div>

    <h4 className="font-orbitron text-sm font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
      {item.name}
    </h4>

    <p className="font-exo text-white/40 text-xs leading-relaxed">
      {item.description}
    </p>
  </motion.div>
);

const Achievements = () => (
  <section id="achievements" className="relative">
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(255,215,0,0.03) 0%, transparent 70%)" }} />
    </div>

    <div className="max-w-7xl mx-auto px-6 relative z-10">

      {/* Training / Experience */}
      <SectionHeading label="Experience" title={<>Training & <span className="gradient-text">Experience</span></>} />
      <div className="mb-20">
        {experience.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 max-w-3xl mx-auto"
            style={{ borderColor: `${exp.color}33` }}
          >
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="px-3 py-1 rounded-full font-rajdhani text-xs tracking-widest uppercase"
                style={{ background: `${exp.color}15`, border: `1px solid ${exp.color}33`, color: exp.color }}>
                {exp.type}
              </span>
              <span className="font-rajdhani text-xs text-white/30 tracking-widest">{exp.period}</span>
            </div>
            <h3 className="font-orbitron text-base font-bold text-white mb-1">{exp.title}</h3>
            <p className="font-rajdhani text-sm mb-5" style={{ color: exp.color }}>{exp.org}</p>
            <ul className="space-y-2">
              {exp.points.map((pt, j) => (
                <li key={j} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: exp.color }} />
                  <span className="font-exo text-white/50 text-sm">{pt}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      

      {/* Achievements */}
      <SectionHeading label="Recognition" title={<>Achievements & <span className="gradient-text-gold">Awards</span></>} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {achievements.map((item, i) => (
          <AchievementCard key={item.title} item={item} index={i} />
        ))}
      </div>

    

{/* Certifications Section */}
<SectionHeading 
  label="Learning" 
  title={<>My <span className="gradient-text">Certifications</span></>} 
/>


<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

  {certifications.map((cert, i) => (
    <a 
      key={i}
      href={cert.link} 
      target="_blank" 
      rel="noopener noreferrer"
    >
      <motion.div
        className="glass rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer"
      >
        <div className="text-2xl mb-2">📜</div>

        <h4 className="font-orbitron text-sm text-white font-bold mb-2">
  {cert.name}
</h4>

{/* ✨ GLOWING ISSUER */}
<div 
  className="text-xs mb-1 font-rajdhani"
  style={{ 
    color: cert.color,
    textShadow: `0 0 6px ${cert.color}, 0 0 12px ${cert.color}66`
  }}
>
  {cert.issuer}
</div>

<p className="text-white/30 text-xs">
  {cert.date}
</p>

        <p className="text-white/50 text-sm mb-1">
          {cert.org}
        </p>
        <div 
  className="text-xs mb-1 font-rajdhani"
  style={{ 
    color: cert.color,
    textShadow: `0 0 6px ${cert.color}, 0 0 12px ${cert.color}66`
  }}
>
  {cert.org}
</div>
        <p className="text-white/30 text-xs">
          {cert.date}
        </p>
      </motion.div>
    </a>
  ))}

</div>

      {/* Participation */}
      <SectionHeading label="University Life" title={<>Fests & <span className="gradient-text-2">Participation</span></>} />
      <div className="grid md:grid-cols-3 gap-6 mb-20">
        {participation.map((item, i) => (
          <ParticipationCard key={item.name} item={item} index={i} />
        ))}
      </div>
      
    </div>
  </section>
);

export default Achievements;
