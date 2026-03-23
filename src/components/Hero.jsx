import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { personalInfo, typingStrings } from "../data/portfolioData";

const Hero = () => {
  const typeSequence = typingStrings.flatMap((s) => [s, 1800]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Radial glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(189,0,255,0.05) 0%, transparent 70%)" }}
        />
      </div>

      {/* Floating grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,245,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Left — text */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <span className="inline-block font-rajdhani text-sm tracking-[0.4em] uppercase text-cyan-400/70 mb-4">
                ✦ Welcome to my universe ✦
              </span>
            </motion.div>

            <motion.h1
              className="font-orbitron text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-4"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              <span className="block text-white">Hi, I'm</span>
              <span className="block gradient-text">Muskaan</span>
              <span className="block text-white/90">Sharma</span>
            </motion.h1>

            {/* Typing animation */}
            <motion.div
              className="font-rajdhani text-xl md:text-2xl text-cosmic-blue/80 mb-6 h-10 flex items-center justify-center lg:justify-start gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <span className="text-white/30">›</span>
              <TypeAnimation
                sequence={typeSequence}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-cyan-300 font-semibold tracking-wide"
              />
            </motion.div>

            <motion.p
              className="font-exo text-white/50 text-base leading-relaxed max-w-lg mb-8 mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
            >
              {personalInfo.subtitle} — Building real-time web experiences with the MERN stack, 
              WebRTC, and a passion for clean, performant architecture.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
            >
              <a
                href="#projects"
                className="group relative px-8 py-3 font-orbitron text-sm font-bold tracking-widest uppercase overflow-hidden"
                style={{ background: "linear-gradient(135deg, #00F5FF22, #BD00FF22)", border: "1px solid rgba(0,245,255,0.5)" }}
              >
                <span className="relative z-10 text-cyan-400 group-hover:text-white transition-colors">View Projects</span>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(135deg, #00F5FF, #BD00FF)" }} />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-3 font-orbitron text-sm font-bold tracking-widest uppercase border border-white/20 text-white/60 hover:border-purple-400/60 hover:text-purple-300 transition-all duration-300"
              >
                GitHub ↗
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-3 font-orbitron text-sm font-bold tracking-widest uppercase border border-white/20 text-white/60 hover:border-cyan-400/60 hover:text-cyan-300 transition-all duration-300"
              >
                LinkedIn ↗
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="flex gap-8 mt-12 justify-center lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              {[["3+", "Projects"], ["150+", "DSA Solved"], ["Top 20", "Hackathon"]].map(([val, label]) => (
                <div key={label} className="text-center">
                  <div className="font-orbitron text-2xl font-bold gradient-text">{val}</div>
                  <div className="font-rajdhani text-xs tracking-widest text-white/30 uppercase mt-1">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — profile photo */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.7, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.7, type: "spring", stiffness: 80 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* Orbit rings */}
              <div className="absolute inset-0 rounded-full border border-cyan-400/10"
                style={{ animation: "orbitRing 10s linear infinite" }} />
              <div className="absolute -inset-4 rounded-full border border-purple-500/10"
                style={{ animation: "orbitRing 15s linear infinite reverse" }} />
              <div className="absolute -inset-8 rounded-full border border-pink-500/5"
                style={{ animation: "orbitRing 20s linear infinite" }} />

              {/* Orbiting dots */}
              {[
                { color: "#00F5FF", size: 8, dist: 48, dur: 4 },
                { color: "#BD00FF", size: 6, dist: 64, dur: 6 },
                { color: "#FF006E", size: 5, dist: 80, dur: 8 },
              ].map((d, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full top-1/2 left-1/2"
                  style={{
                    width: d.size, height: d.size,
                    marginTop: -d.size / 2, marginLeft: -d.size / 2,
                    background: d.color,
                    boxShadow: `0 0 ${d.size * 2}px ${d.color}`,
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: d.dur, repeat: Infinity, ease: "linear" }}
                  transformTemplate={({ rotate }) =>
                    `rotate(${rotate}) translateX(${d.dist}px) rotate(-${rotate})`
                  }
                />
              ))}

              {/* Photo container */}
              <div
                className="relative w-full h-full rounded-full overflow-hidden img-hover"
                style={{
                  border: "2px solid rgba(0,245,255,0.4)",
                  boxShadow: "0 0 40px rgba(0,245,255,0.3), 0 0 80px rgba(189,0,255,0.2), inset 0 0 40px rgba(0,245,255,0.05)",
                }}
              >
                {personalInfo.profileImage ? (
                  <img
                    src={personalInfo.profileImage}
                    alt="Muskaan Sharma"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  /* Placeholder */
                  <div className="w-full h-full flex flex-col items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #0A1628, #0D2040)" }}>
                    <div className="font-orbitron text-5xl font-black gradient-text">MS</div>
                    <div className="font-rajdhani text-xs text-white/20 tracking-widest mt-2">PROFILE PHOTO</div>
                    <div className="font-rajdhani text-xs text-cyan-400/40 tracking-wider mt-1">Replace in portfolioData.js</div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="font-rajdhani text-xs tracking-[0.3em] uppercase text-white/20">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-cyan-400/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
