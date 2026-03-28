import { motion } from 'motion/react';
import { Layout, Database, Cpu, Settings } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const skillGroups = [
  {
    category: 'Frontend Development',
    icon: Layout,
    skills: [
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 90 },
      { name: 'JavaScript', level: 85 },
    ],
    color: 'from-blue-500 to-neon-blue'
  },
  {
    category: 'Backend Development',
    icon: Database,
    skills: [
      { name: 'PHP', level: 80 },
      { name: 'APIs', level: 85 },
      { name: 'Databases', level: 75 },
    ],
    color: 'from-purple-500 to-neon-purple'
  },
  {
    category: 'AI & Automation',
    icon: Cpu,
    skills: [
      { name: 'Chatbot Development', level: 90 },
      { name: 'Flowise', level: 85 },
      { name: 'n8n / Make.com', level: 80 },
    ],
    color: 'from-emerald-500 to-emerald-400'
  },
  {
    category: 'Tools & Technologies',
    icon: Settings,
    skills: [
      { name: 'Git', level: 90 },
      { name: 'REST APIs', level: 95 },
      { name: 'DevOps Concepts', level: 70 },
    ],
    color: 'from-orange-500 to-orange-400'
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-neon-blue font-bold uppercase tracking-[0.4em] text-xs mb-4"
          >
            Capabilities
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold">Expertise <span className="text-slate-500">&</span> Skills</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-luxury p-10 rounded-[2rem] space-y-8"
            >
              <div className="flex items-center gap-4">
                <div className={cn("w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shadow-lg", group.color)}>
                  <group.icon size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white">{group.category}</h3>
              </div>

              <div className="space-y-6">
                {group.skills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-neon-blue">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className={cn("h-full bg-gradient-to-r", group.color)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
