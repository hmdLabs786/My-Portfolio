import { motion } from 'motion/react';
import { Mail, Phone, Github, Linkedin, Facebook } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-1 gap-24">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12 text-center"
          >
            <div className="space-y-6">
              <div className="text-neon-blue font-bold uppercase tracking-[0.4em] text-xs">
                Collaboration
              </div>
              <h2 className="text-4xl md:text-7xl font-bold leading-tight">
                Let's Start a <br />
                <span className="text-white">Conversation</span>
              </h2>
              <p className="text-slate-400 text-xl font-light leading-relaxed max-w-md mx-auto">
                I'm currently open to high-impact projects and strategic partnerships. Let's build something extraordinary together.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-8">
              <div className="flex items-center justify-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass-luxury flex items-center justify-center text-neon-blue">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-1">
                    Direct Email
                  </div>
                  <div className="text-white font-bold text-lg">
                    habban.madani786@gmail.com
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass-luxury flex items-center justify-center text-neon-purple">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-1">
                    Phone
                  </div>
                  <div className="text-white font-bold text-lg">
                    +92 309 2792622
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center gap-8 pt-8">
              
              <motion.a
                href="https://github.com/hmdLabs786"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, scale: 1.1 }}
                className="w-12 h-12 rounded-2xl glass-luxury flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300"
              >
                <Github size={20} />
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/habbanmadani"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, scale: 1.1 }}
                className="w-12 h-12 rounded-2xl glass-luxury flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300"
              >
                <Linkedin size={20} />
              </motion.a>

              <motion.a
                href="https://www.facebook.com/habban.madani"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, scale: 1.1 }}
                className="w-12 h-12 rounded-2xl glass-luxury flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300"
              >
                <Facebook size={20} />
              </motion.a>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}