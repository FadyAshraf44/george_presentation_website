import { Zap, GitFork, ExternalLink, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-navy-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet to-electric flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-sm font-bold text-white">Bright Future</span>
              <span className="block text-[10px] text-slate-500">Enterprise HR Performance Platform</span>
            </div>
          </div>

          <div className="text-xs text-slate-600 text-center">
            Built with React, FastAPI, PostgreSQL & Docker.
            <br />
            Designed & developed by <span className="text-slate-400 font-medium">George Ashraf</span>.
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="text-slate-600 hover:text-violet-light transition-colors" aria-label="GitHub">
              <GitFork className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-600 hover:text-electric-light transition-colors" aria-label="LinkedIn">
              <ExternalLink className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-600 hover:text-cyan transition-colors" aria-label="Email">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-xs text-slate-700">
            © {new Date().getFullYear()} Bright Future. HR Performance Evaluation System — v1.0.0
          </p>
        </div>
      </div>
    </footer>
  )
}
