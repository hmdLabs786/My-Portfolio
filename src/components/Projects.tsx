import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ExternalLink, Github, ShoppingCart, Layout, CheckSquare, FileUp, Newspaper, Leaf } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const projects = [
  {
    title: 'E-commerce Store',
    description: 'A high-end retail experience...',
    icon: ShoppingCart,
    tech: ['React', 'PHP', 'MySQL'],
    github: 'https://github.com/hmdLabs786/Full-Stack-Online-Ecommerce-Store.git'
  },
  {
    title: 'Social Media Dashboard',
    description: 'Advanced analytics platform...',
    icon: Layout,
    tech: ['Next.js', 'D3.js', 'APIs'],
    github: 'https://github.com/hmdLabs786/Social-Media-Dashboard-.git'
  },
  {
    title: 'Task Management System',
    description: 'Enterprise-grade workflow...',
    icon: CheckSquare,
    tech: ['TypeScript', 'Node.js', 'Socket.io'],
    github: 'https://github.com/hmdLabs786/Task-Mannagement-System.git'
  },
  {
    title: 'File Upload Management',
    description: 'Secure cloud storage...',
    icon: FileUp,
    tech: ['React', 'AWS', 'Express'],
    github: 'https://github.com/hmdLabs786/File-Management-System.git'
  },
  {
    title: 'News Website',
    description: 'Cinematic news delivery...',
    icon: Newspaper,
    tech: ['GraphQL', 'Sanity', 'PWA'],
    github: 'https://github.com/hmdLabs786/Dastan-AI.git'
  },
  {
    title: 'Sustainable Living App',
    description: 'Eco-conscious lifestyle...',
    icon: Leaf,
    tech: ['React Native', 'Firebase', 'ML'],
    github: 'https://github.com/your-username/Sustanify.git'
  }
];

interface ProjectCardProps {
  project: typeof projects[0];
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative rounded-[2.5rem] overflow-hidden glass-luxury p-4 perspective-1000"
    >
      <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-6" style={{ transform: "translateZ(50px)" }}>
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
        
        <div className="absolute top-6 left-6 w-12 h-12 rounded-2xl glass-luxury flex items-center justify-center text-white">
          <project.icon size={24} />
        </div>
      </div>

      <div className="px-4 pb-4" style={{ transform: "translateZ(30px)" }}>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="text-[10px] font-bold text-neon-blue uppercase tracking-widest bg-neon-blue/10 px-3 py-1 rounded-full">
              {t}
            </span>
          ))}
        </div>
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-neon-blue transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-8">
          {project.description}
        </p>

        <div className="flex items-center justify-between">
          <a
  href={project.github}
  target="_blank"
  rel="noopener noreferrer"
  className="group/btn text-sm font-bold text-white flex items-center gap-2 hover:text-neon-blue transition-colors"
>
  View Project
  <ExternalLink
    size={16}
    className="group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1 transition-transform"
  />
</a>
         <a
  href={project.github}
  target="_blank"
  rel="noopener noreferrer"
  className="text-slate-500 hover:text-white transition-colors"
>
  <Github size={20} />
</a>
        </div>
      </div>

      {/* Glow Effect */}
      <div className="absolute -inset-px bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </motion.div>
  );
};

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-neon-purple font-bold uppercase tracking-[0.4em] text-xs mb-4"
          >
            Curated Work
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold">Cinematic <span className="text-slate-500">Portfolio</span></h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
