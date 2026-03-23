import { motion } from "framer-motion";
import { projects } from "../data/portfolioData";
import { SectionHeading } from "./About";

const ProjectCard = ({ project, index }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative glass rounded-2xl overflow-hidden tilt-card cursor-pointer"
      style={{ borderColor: `${project.color}22` }}
      onClick={() => window.open(project.github, "_blank")}
    >
      {/* Top glow line */}
      <div className="h-0.5 w-full" style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }} />

      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover img-hover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center relative"
            style={{ background: `linear-gradient(135deg, #0A1628, #0D2040)` }}
          >
            {/* Animated grid */}
            <div className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `linear-gradient(${project.color}44 1px, transparent 1px), linear-gradient(90deg, ${project.color}44 1px, transparent 1px)`,
                backgroundSize: "30px 30px",
              }} />
            <div className="font-orbitron text-5xl font-black opacity-20" style={{ color: project.color }}>
              {String(project.id).padStart(2, "0")}
            </div>
            <div className="font-rajdhani text-xs tracking-widest text-white/20 mt-2">PROJECT IMAGE</div>
            <div className="font-rajdhani text-xs mt-1" style={{ color: `${project.color}66` }}>Replace in portfolioData.js</div>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${project.color}22, transparent)` }}>
          <div className="font-orbitron text-sm tracking-widest uppercase text-white bg-black/40 px-4 py-2 border border-white/20">
            View on GitHub ↗
          </div>
        </div>

        {/* Date badge */}
        <div className="absolute top-3 right-3 glass px-3 py-1 rounded-full">
          <span className="font-rajdhani text-xs text-white/50">{project.date}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-orbitron text-base font-bold text-white group-hover:text-cyan-300 transition-colors leading-tight">
            {project.title}
          </h3>
          <span className="font-orbitron text-2xl font-black opacity-15 ml-2 flex-shrink-0" style={{ color: project.color }}>
            {String(project.id).padStart(2, "0")}
          </span>
        </div>

        <p className="font-exo text-white/50 text-sm leading-relaxed mb-4">{project.description}</p>

        {/* Highlights */}
        <div className="space-y-1 mb-5">
          {project.highlights.map((h) => (
            <div key={h} className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: project.color }} />
              <span className="font-rajdhani text-xs text-white/40">{h}</span>
            </div>
          ))}
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="font-rajdhani text-xs px-2.5 py-1 rounded tracking-wider"
              style={{
                background: `${project.color}11`,
                border: `1px solid ${project.color}33`,
                color: project.color,
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => (
  <section id="projects" className="relative">
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(255,0,110,0.04) 0%, transparent 70%)" }} />
    </div>

    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <SectionHeading
        label="My Work"
        title={<>Featured <span className="gradient-text-2">Projects</span></>}
        subtitle="Click any project card to view it on GitHub"
      />

      <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>

      <motion.div
        className="text-center mt-12"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      >
        <a
          href="https://github.com/muskaan-Sharma10"
          target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-3 px-8 py-3 font-orbitron text-sm tracking-widest uppercase border border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10 transition-all"
        >
          View All on GitHub ↗
        </a>
      </motion.div>
    </div>
  </section>
);

export default Projects;
