import { motion } from 'motion/react';
import { User, Code, Rocket, Cpu, Gamepad } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const focusAreas = [
  { label: 'Web Development', icon: Code, color: 'text-neon-blue' },
  { label: 'AI Chatbots', icon: Cpu, color: 'text-neon-purple' },
  { label: 'Automation', icon: Rocket, color: 'text-emerald-400' },
  { label: 'Unity', icon: Gamepad, color: 'text-orange-400' },
];

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden glass-luxury p-4">
              <div className="w-full h-full rounded-[1.5rem] overflow-hidden relative group">
                <img
                  src="images/Make_first_image_202603281509.jpeg"
                  alt="Professional"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-transparent to-transparent" />
              </div>
            </div>
            
            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-10 -right-10 p-8 glass-luxury rounded-3xl border-white/10 hidden md:block"
            >
              <div className="text-4xl font-bold text-white mb-1">5+</div>
              <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Years of Innovation</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-10"
          >
            <div className="space-y-4">
              <div className="text-neon-blue font-bold uppercase tracking-[0.4em] text-xs">The Visionary</div>
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                Crafting the <span className="text-white">Next Generation</span> of Digital Solutions
              </h2>
            </div>

            <p className="text-slate-400 text-xl leading-relaxed font-light">
              With a focus on high-end aesthetics and technical precision, I bridge the gap between complex engineering and elegant user experiences. My approach is rooted in clean architecture and innovative problem-solving.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              {focusAreas.map((area, i) => (
                <motion.div
                  key={area.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 glass-card-luxury rounded-2xl group"
                >
                  <area.icon className={cn("mb-4 transition-transform group-hover:scale-110", area.color)} size={28} />
                  <div className="text-sm font-bold text-white tracking-wide">{area.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
