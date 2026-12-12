import { motion } from "framer-motion";
import { education } from "@/data";

export function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-display font-bold text-white mb-4"
          >
            Academic Background
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted leading-relaxed"
          >
            Formal education in Computer Science from a leading institution.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          {education.map((edu) => (
            <div key={edu.id} className="rounded-2xl bg-card border border-white/10 p-8 mb-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent font-medium">
                  🎓
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
                  <p className="text-accent text-sm font-medium">{edu.institution}</p>
                  <p className="text-muted text-sm">{edu.location}</p>
                </div>
              </div>
              <p className="text-muted text-sm leading-relaxed">{edu.duration}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
