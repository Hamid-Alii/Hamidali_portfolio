import { ArrowLeft } from "lucide-react";
import { projects } from "@/data";
import { useParams } from "react-router-dom";

export function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-3">Project Not Found</h1>
          <a
            href="/"
            className="px-5 py-2 rounded-xl bg-accent text-white font-medium hover:bg-blue-600 transition-all"
          >
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg text-text">
      <nav className="flex items-center gap-2 px-5 py-3">
        <a
          href="/"
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium text-white">Back to Projects</span>
        </a>
      </nav>

<div className="max-w-3xl mx-auto px-5 py-6">
        <div className="flex items-start gap-3 mb-6">
          <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center text-accent font-bold text-2xl">
            {project.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-3xl font-display font-bold text-white mb-1">
              {project.name}
            </h1>
            <p className="text-accent text-xs font-medium uppercase tracking-wider">
              {project.category.split("|")[0].trim()}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-white mb-2">Overview</h3>
            <p className="text-muted text-sm leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="mb-4">
            <h3 className="text-sm font-semibold text-white mb-2">Features</h3>
            <p className="text-muted text-sm leading-relaxed">
              {project.features.join(". ")}.
            </p>
          </div>

          <div className="mb-4">
            <h3 className="text-lg font-semibold text-white mb-3">Highlights</h3>
            <p className="text-muted text-sm leading-relaxed">
              {project.highlights.join(". ")}.
            </p>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-3">Tech Stack</h3>
            <p className="text-muted text-sm leading-relaxed">
              {project.technologies.join(", ")}.
            </p>
          </div>

          <div className="mt-6 flex gap-3">
            <a
              href={project.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-medium hover:bg-blue-600 transition-all"
            >
              Watch Demo
            </a>
            <a
              href="/"
              className="flex-1 px-6 py-2.5 rounded-xl border border-white/10 text-white text-center font-medium hover:bg-white/10 transition-all"
            >
              Back to Projects
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
