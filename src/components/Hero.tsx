import { motion } from 'motion/react';
import { Typewriter } from 'react-simple-typewriter';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-slate-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-neon-blue animate-pulse shadow-[0_0_10px_#38bdf8]" />
            Innovating the Future
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-bold font-display leading-[1.05] mb-8 tracking-tight">
            <span className="text-white">Crafting Intelligent</span> <br />
            <span className="text-gradient-luxury">Digital Experiences</span>
          </h1>

          <div className="text-xl md:text-3xl text-slate-400 font-light mb-12 tracking-wide min-h-[40px]">
            <span className="text-slate-500 mr-2">Specializing in</span>
            <span className="text-white font-medium">
              <Typewriter
                words={['Web Apps', 'AI Systems', 'Automation', 'Game Development']}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={80}
                deleteSpeed={40}
                delaySpeed={2000}
              />
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-10 py-4 rounded-full bg-white text-dark-bg font-bold overflow-hidden transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore Work <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.a>
            
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 rounded-full bg-white/[0.03] border border-white/[0.1] text-white font-bold hover:bg-white/[0.08] transition-all duration-300 backdrop-blur-sm"
            >
              Contact Me
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-slate-500">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={20} className="text-slate-600" />
        </motion.div>
      </motion.div>

      {/* Background Cinematic Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-blue/5 rounded-full blur-[120px] -z-10" />
    </section>
  );
}
