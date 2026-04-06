export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-slate-100">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-violet-600 rounded-md flex items-center justify-center">
            <span className="text-white text-xs font-bold">R</span>
          </div>
          <span className="font-semibold text-slate-900">RegRadar</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-slate-500">
          <a href="#" className="hover:text-slate-700 transition-colors">Privacy</a>
          <a href="#" className="hover:text-slate-700 transition-colors">Terms</a>
          <a href="#" className="hover:text-slate-700 transition-colors">Security</a>
          <a href="#" className="hover:text-slate-700 transition-colors">Status</a>
        </div>
        <p className="text-sm text-slate-400">© 2026 RegRadar. All rights reserved.</p>
      </div>
    </footer>
  );
}
