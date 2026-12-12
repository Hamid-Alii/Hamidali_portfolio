import { motion } from "framer-motion";
import { capabilities } from "@/data";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-display font-bold text-white mb-4"
          >
            Engineering Beyond the Code
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted leading-relaxed"
          >
            I work at the intersection of artificial intelligence, full-stack
            development, and product engineering. My experience includes
            building production-oriented platforms, integrating LLM-powered
            workflows, designing scalable backend systems, and delivering
            applications from initial architecture through deployment.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {capabilities.map((cap) => (
            <motion.div
              key={cap.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + capabilities.indexOf(cap) * 0.1 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-card border border-white/10 p-8 hover:border-accent/50 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 text-accent">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {cap.icon === "cpu" && (
                    <>
                      <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
                      <rect x="9" y="9" width="6" height="6" />
                      <line x1="9" y1="1" x2="9" y2="4" />
                      <line x1="15" y1="1" x2="15" y2="4" />
                      <line x1="1" y1="9" x2="4" y2="9" />
                      <line x1="20" y1="9" x2="23" y2="9" />
                      <line x1="1" y1="15" x2="4" y2="15" />
                      <line x1="20" y1="15" x2="23" y2="15" />
                      <line x1="9" y1="20" x2="9" y2="23" />
                      <line x1="15" y1="20" x2="15" y2="23" />
                    </>
                  )}
                  {cap.icon === "code-2" && (
                    <>
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </>
                  )}
                  {cap.icon === "server" && (
                    <>
                      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
                      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
                      <line x1="6" y1="6" x2="6" y2="6" />
                      <line x1="6" y1="18" x2="6" y2="18" />
                      <line x1="10" y1="6" x2="10" y2="6" />
                      <line x1="10" y1="18" x2="10" y2="18" />
                      <line x1="14" y1="6" x2="14" y2="6" />
                      <line x1="14" y1="18" x2="14" y2="18" />
                      <line x1="18" y1="6" x2="18" y2="6" />
                      <line x1="18" y1="18" x2="18" y2="18" />
                    </>
                  )}
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{cap.title}</h3>
              <p className="text-muted leading-relaxed text-sm">{cap.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
