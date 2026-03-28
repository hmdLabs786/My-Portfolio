import { motion } from 'motion/react';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    role: 'PHP Developer Intern',
    company: 'Internee.pk',
    period: '2025 - 2026',
    description: 'Developing high-performance backend solutions and optimizing database architectures for enterprise-scale applications.',
    highlights: ['Backend Optimization', 'API Integration', 'Database Management']
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-neon-blue font-bold uppercase tracking-[0.4em] text-xs mb-4"
          >
            Professional Journey
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold">Career <span className="text-slate-500">Timeline</span></h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative pl-12 pb-12 border-l border-white/10 last:border-0"
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-neon-blue shadow-[0_0_15px_#38bdf8]" />
              
              <div className="glass-luxury p-10 rounded-[2.5rem] space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-neon-blue font-medium">
                      <Briefcase size={16} /> {exp.company}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-slate-400">
                    <Calendar size={14} /> {exp.period}
                  </div>
                </div>

                <p className="text-slate-400 text-lg leading-relaxed">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  {exp.highlights.map((h) => (
                    <span key={h} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest text-slate-300">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
