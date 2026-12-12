import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Play, Link } from "lucide-react";
import { Link as RouterLink } from "react-router-dom";
import { projects } from "@/data";

interface ProjectCardProps {
  project: typeof projects[number];
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  return (
    <article className="group rounded-3xl bg-card border border-white/10 overflow-hidden hover:border-accent/50 transition-all duration-300">
      <div className="relative h-[280px] lg:h-[320px] overflow-hidden bg-surface">
        <img
          src={project.images[0]}
          alt={project.name}
          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-medium uppercase tracking-tighter">
            {project.category.split("|")[0].trim()}
          </span>
        </div>
        <h3 className="text-lg sm:text-xl font-display font-bold text-white mb-2">
          {project.name}
        </h3>
        <p className="text-muted text-sm line-clamp-2 mb-4">
          {project.description}
        </p>
        <div className="flex gap-2">
          <RouterLink
            to={`/project/${project.id}`}
            className="flex-1 px-4 py-2 rounded-xl bg-accent text-white text-sm font-medium hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/25"
          >
            View Details
          </RouterLink>
          <button
            onClick={() => {
              setCurrentImage(0);
              setIsLightboxOpen(true);
            }}
            className="flex-1 px-4 py-2 rounded-xl border border-white/10 text-white text-sm font-medium hover:bg-white/10 transition-all"
          >
            View Gallery
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 rounded bg-white/5 border border-white/10 text-xs text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <a
            href={project.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-white text-sm font-medium hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/25"
          >
            <Link className="w-4 h-4" /> {project.youtubeLabel}
          </a>
        </div>
      </div>

      <AnimatePresence>
        {isLightboxOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIsLightboxOpen(false)}
          >
            <div
              className="relative max-w-4xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsLightboxOpen(false)}
                className="absolute -top-10 right-0 text-white/60 hover:text-white transition-colors"
              >
                <span className="text-2xl">✕</span>
              </button>
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => setCurrentImage((p) => (p - 1 + project.images.length) % project.images.length)}
                  className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Play className="w-5 h-5" />
                </button>
                <img
                  src={project.images[currentImage]}
                  alt={`${project.name} screenshot`}
                  className="max-w-full max-h-[80vh] rounded-xl border border-white/10 shadow-2xl object-contain"
                />
                <button
                  onClick={() => setCurrentImage((p) => (p + 1) % project.images.length)}
                  className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Play className="w-5 h-5" />
                </button>
              </div>
              <div className="flex justify-center gap-2 mt-4">
                {project.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${i === currentImage ? "bg-accent" : "bg-white/30"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </article>
  );
}
