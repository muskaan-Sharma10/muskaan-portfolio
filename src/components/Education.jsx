import { motion } from "framer-motion";
import { education } from "../data/portfolioData";
import { SectionHeading } from "./About";

const EducationCard = ({ item, index }) => (
  <motion.div
    initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay: index * 0.15 }}
    className="flex gap-6 group"
  >
    {/* Timeline */}
    <div className="flex flex-col items-center flex-shrink-0">
      <motion.div
        className="w-12 h-12 rounded-full flex items-center justify-center text-xl z-10"
        style={{
          background: `${item.color}15`,
          border: `2px solid ${item.color}44`,
          boxShadow: `0 0 20px ${item.color}22`,
        }}
        whileHover={{
          scale: 1.1,
          boxShadow: `0 0 30px ${item.color}66`,
        }}
      >
        {item.icon}
      </motion.div>

      {index < education.length - 1 && (
        <div
          className="w-px flex-1 mt-3"
          style={{
            background: `linear-gradient(180deg, ${item.color}44, transparent)`,
          }}
        />
      )}
    </div>

    {/* Card */}
    <div
      className="glass rounded-2xl p-6 flex-1 mb-6 tilt-card group-hover:border-opacity-40 transition-all duration-300"
      style={{ borderColor: `${item.color}22` }}
    >
      {/* Image */}
      <div className="relative h-40 rounded-xl overflow-hidden mb-4">
        {item.image ? (
          <img
            src={item.image}
            alt={item.institution}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #0A1628, #0D2040)",
            }}
          >
            <span className="text-white/40 text-sm">No Image</span>
          </div>
        )}
      </div>

      {/* 🔥 CGPA BELOW IMAGE */}
      <div
        className="text-center font-orbitron text-base font-bold mb-4"
        style={{
          color: item.color,
          textShadow: `0 0 8px ${item.color}, 0 0 16px ${item.color}, 0 0 24px ${item.color}88`,
        }}
      >
        {item.score}
      </div>

      {/* Text Content */}
      <div className="font-rajdhani text-xs tracking-widest text-white/30 uppercase mb-1">
        {item.period}
      </div>

      <h3 className="font-orbitron text-sm font-bold text-white mb-1 leading-tight">
        {item.institution}
      </h3>

      {item.minor && (
        <p
          className="font-rajdhani text-xs mb-2"
          style={{ color: item.color }}
        >
          {item.minor}
        </p>
      )}

      <p className="font-rajdhani text-sm text-white/50">
        {item.degree}
      </p>

      <p className="font-rajdhani text-xs text-white/30">
        {item.location}
      </p>
    </div>
  </motion.div>
);

const Education = () => (
  <section id="education" className="relative">
    {/* Background Glow */}
    <div className="absolute inset-0 pointer-events-none">
      <div
        className="absolute top-1/2 left-0 w-96 h-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 70%)",
        }}
      />
    </div>

    <div className="max-w-5xl mx-auto px-6 relative z-10">
      <SectionHeading
        label="Academic Journey"
        title={
          <>
            My <span className="gradient-text">Education</span>
          </>
        }
      />

      <div className="mt-12">
        <h3 className="font-orbitron text-sm text-white/40 tracking-widest uppercase mb-8 text-center">
          Institutions
        </h3>

        {education.map((item, i) => (
          <EducationCard key={item.id} item={item} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Education;