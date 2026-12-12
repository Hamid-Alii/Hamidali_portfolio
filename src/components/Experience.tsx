import { motion } from "framer-motion";
import { experience } from "@/data";

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-display font-bold text-white mb-4"
          >
            Professional Experience
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted leading-relaxed"
          >
            Real-world engineering experience building production AI applications
            and automation platforms for European clients.
          </motion.p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 transform -translate-x-1/2" />

          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="relative mb-16"
            >
              <div className="absolute left-1/2 top-3 w-3 h-3 rounded-full bg-accent border-2 border-card transform -translate-x-1/2 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />

              <div className="bg-card border border-white/10 rounded-2xl p-6 relative z-10">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="text-xs font-medium text-accent uppercase tracking-wider">
                    {exp.title}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  <span className="text-xs text-muted">
                    {exp.company}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm text-muted">{exp.location}</span>
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  <span className="text-sm text-muted">{exp.duration}</span>
                </div>
                <p className="text-muted leading-relaxed mb-4">
                  {exp.description}
                </p>
                <ul className="space-y-2">
                  {exp.responsibilities.map((resp, j) => (
                    <li key={j} className="flex gap-2 text-sm text-muted">
                      <span className="text-accent">▹</span>
                      {resp}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded bg-white/5 border border-white/10 text-xs text-muted"
                    >
                      {tech}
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
