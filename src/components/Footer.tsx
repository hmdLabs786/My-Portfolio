export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-dark-bg text-sm font-bold">
            H
          </div>
          <span className="text-xl font-bold font-display tracking-tighter text-white">HABBAN-DEV</span>
        </div>

        <div className="text-slate-500 text-sm">
          © {new Date().getFullYear()} HABBAN-DEV . All rights reserved.
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="text-slate-500 hover:text-neon-blue transition-colors text-sm font-medium">Privacy</a>
          <a href="#" className="text-slate-500 hover:text-neon-blue transition-colors text-sm font-medium">Terms</a>
          <a href="#" className="text-slate-500 hover:text-neon-blue transition-colors text-sm font-medium">Cookies</a>
        </div>
      </div>
      
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-neon-blue/50 to-transparent" />
    </footer>
  );
}
