import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { skills } from "../data/portfolioData";
import { SectionHeading } from "./About";

const SkillBar = ({ name, level, color, inView, delay }) => (
  <div className="mb-4">
    <div className="flex justify-between mb-1.5">
      <span className="font-rajdhani text-sm text-white/70">{name}</span>
      <span className="font-orbitron text-xs" style={{ color }}>{level}%</span>
    </div>
    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
      <motion.div
        className="h-full rounded-full"
        style={{ background: `linear-gradient(90deg, ${color}88, ${color})`, boxShadow: `0 0 8px ${color}` }}
        initial={{ width: 0 }}
        animate={inView ? { width: `${level}%` } : { width: 0 }}
        transition={{ duration: 1.2, delay, ease: "easeOut" }}
      />
    </div>
  </div>
);

const SkillCard = ({ category, color, icon, items, index }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass rounded-2xl p-6 tilt-card group hover:border-opacity-60 transition-all duration-300"
      style={{ borderColor: `${color}33` }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
          style={{ background: `${color}15`, border: `1px solid ${color}33` }}
        >
          {icon}
        </div>
        <div>
          <h3 className="font-orbitron text-sm font-bold" style={{ color }}>{category}</h3>
          <div className="text-xs text-white/20 font-rajdhani">{items.length} skills</div>
        </div>
        {/* Glow line */}
        <div className="ml-auto h-px flex-1 max-w-12"
          style={{ background: `linear-gradient(90deg, transparent, ${color}66)` }} />
      </div>

      {/* Progress bars */}
      {items.map((skill, i) => (
        <SkillBar
          key={skill.name}
          name={skill.name}
          level={skill.level}
          color={color}
          inView={inView}
          delay={0.2 + i * 0.1}
        />
      ))}
    </motion.div>
  );
};

const Skills = () => (
  <section id="skills" className="relative">
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 70%)" }} />
    </div>

    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <SectionHeading
        label="Technical Arsenal"
        title={<>My <span className="gradient-text">Skills</span></>}
        subtitle="Technologies and tools I use to bring ideas to life"
      />

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {skills.map((s, i) => (
          <SkillCard key={s.category} {...s} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
