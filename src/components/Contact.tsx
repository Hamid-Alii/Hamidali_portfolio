import { motion } from "framer-motion";
import { Mail, Phone, Link, MapPin } from "lucide-react";
import { personal } from "@/data";

export function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-8"
        >
          <h2 className="text-3xl font-display font-bold text-white mb-4">
            Have a Project in Mind?
          </h2>
          <h3 className="text-xl font-medium text-accent mb-4">
            Let's Build Something Intelligent Together.
          </h3>
          <p className="text-muted leading-relaxed max-w-2xl mx-auto">
            I'm always interested in engineering opportunities, innovative
            products, AI-powered solutions, and meaningful collaborations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8 max-w-3xl mx-auto">
            {[
              {
                icon: <Mail className="w-5 h-5" />,
                label: "Email",
                value: personal.email,
                href: `mailto:${personal.email}`,
              },
              {
                icon: <MapPin className="w-5 h-5" />,
                label: "Location",
                value: personal.location,
              },
              {
                icon: <Phone className="w-5 h-5" />,
                label: "Phone",
                value: personal.phone,
                href: `tel:${personal.phone}`,
              },
              {
                icon: <Link className="w-5 h-5" />,
                label: "LinkedIn",
                value: personal.linkedin,
                href: personal.linkedin,
              },
              {
                icon: <Link className="w-5 h-5" />,
                label: "GitHub",
                value: personal.github,
                href: personal.github,
              },
            ].map((contact) => (
              <a
                key={contact.label}
                href={contact.href || "#"}
                target={contact.href ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 px-5 py-4 rounded-xl bg-card border border-white/10 hover:border-accent/50 transition-all group text-center"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent mx-auto mb-3">
                  {contact.icon}
                </div>
                <div className="w-full">
                  <p className="text-sm text-muted mb-1">{contact.label}</p>
                  <p className="text-white font-medium truncate max-w-full break-words">{contact.value}</p>
                </div>
              </a>
            ))}
                            </div>
      </motion.div>
    </div>
    </section>
  );
}
