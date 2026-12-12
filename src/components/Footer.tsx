import { personal } from "@/data";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-bold text-xs">
            HA
          </div>
          <div>
            <div className="font-display font-bold text-white">HAMID ALI</div>
            <div className="text-xs text-muted">AI & Full-Stack Engineer</div>
          </div>
        </div>

        <div className="flex gap-6 text-sm text-muted">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            GitHub
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="hover:text-accent transition-colors"
          >
            Email
          </a>
        </div>

        <p className="text-xs text-muted">
          Designed & Engineered by Hamid Ali. &copy; {new Date().getFullYear()}.
        </p>
      </div>
    </footer>
  );
}
