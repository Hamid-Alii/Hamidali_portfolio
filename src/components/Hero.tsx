import { motion } from "framer-motion";
import { Mail, Link } from "lucide-react";
import { personal } from "@/data";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-12 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.15),transparent_50%)] pointer-events-none" />
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,rgba(139,92,246,0.1),transparent_40%)] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-xs font-medium text-accent tracking-wider uppercase">
              AI & Full-Stack Engineer
            </span>
          </div>

          <h1 className="text-4xl lg:text-6xl font-display font-bold text-white leading-tight tracking-tight">
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-violet-500 to-cyan-400">Intelligent Experiences.</span>
          </h1>

          <p className="text-lg text-muted leading-relaxed max-w-lg">
            {personal.bio}
          </p>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              {personal.status}
            </span>
          </div>

          <div className="flex gap-4">
            <a
              href="#projects"
              className="px-8 py-4 rounded-xl bg-accent text-white font-medium hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2"
            >
              Explore My Projects
            </a>
            <a
              href={personal.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl border border-white/10 bg-white/5 text-white font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              Download Resume
            </a>
          </div>

          <div className="flex gap-4">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:text-accent transition-all group"
            >
              <Link className="w-5 h-5 group-hover:text-accent transition-colors" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:text-accent transition-all group"
            >
              <Link className="w-5 h-5 group-hover:text-accent transition-colors" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:text-accent transition-all group"
            >
              <Mail className="w-5 h-5 group-hover:text-accent transition-colors" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 flex flex-col items-center"
        >
          <div className="relative w-72 h-72 md:w-92 md:h-92 lg:w-96 lg:h-96">
            <img
              src="/assets/images/profile.png"
              alt="Hamid Ali"
              className="w-full h-full object-cover rounded-3xl border border-white/10 shadow-2xl shadow-black/50 relative z-10"
            />
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-500 to-violet-600 blur opacity-30 animate-pulse" />
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {personal.floatingLabels.map((label, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md text-xs text-white shadow-lg shadow-black/50 animate-float"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                {label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
