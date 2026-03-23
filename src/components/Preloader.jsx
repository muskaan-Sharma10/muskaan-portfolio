import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const Preloader = ({ onDone }) => {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => { setShow(false); setTimeout(onDone, 600); }, 400);
          return 100;
        }
        return p + Math.random() * 8 + 2;
      });
    }, 60);
    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="preloader"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* Orbit rings */}
          <div className="relative w-32 h-32 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full border border-cyan-400/20"
              style={{ animation: "orbitRing 4s linear infinite" }}
            />
            <div
              className="absolute inset-4 rounded-full border border-purple-500/30"
              style={{ animation: "orbitRing 3s linear infinite reverse" }}
            />
            <div
              className="absolute inset-8 rounded-full border border-pink-500/40"
              style={{ animation: "orbitRing 2s linear infinite" }}
            />
            {/* Center dot */}
            <div className="w-4 h-4 rounded-full bg-cyan-400 glow-cyan" />
            {/* Orbiting dot */}
            <motion.div
              className="absolute w-2 h-2 rounded-full bg-purple-400"
              style={{ top: "50%", left: "50%", marginTop: "-4px", marginLeft: "-4px" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              transformTemplate={({ rotate }) => `rotate(${rotate}) translateX(48px)`}
            />
          </div>

          <div className="text-center">
            <h1 className="font-orbitron text-2xl gradient-text font-bold tracking-widest">
              MUSKAAN SHARMA
            </h1>
            <p className="font-rajdhani text-cosmic-blue/60 text-sm tracking-[0.3em] mt-1">
              INITIALIZING PORTFOLIO
            </p>
          </div>

          {/* Progress */}
          <div className="w-64">
            <div className="flex justify-between mb-2">
              <span className="font-rajdhani text-xs text-cyan-400/60 tracking-widest">LOADING</span>
              <span className="font-orbitron text-xs text-cyan-400">{Math.min(Math.round(progress), 100)}%</span>
            </div>
            <div className="h-px bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #00F5FF, #BD00FF, #FF006E)" }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
