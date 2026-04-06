export default function Hero() {
  return (
    <section className="pt-32 pb-24 px-6 max-w-6xl mx-auto text-center">
      <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 text-sm font-medium px-4 py-1.5 rounded-full mb-8 border border-violet-100">
        <span className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-pulse" />
        Live regulatory monitoring — 47 jurisdictions
      </div>

      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
        Know about regulatory
        <br />
        <span className="text-violet-600">changes before</span> they hit.
      </h1>

      <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
        RegRadar monitors thousands of regulatory sources across every major
        jurisdiction, surfaces what matters to your business, and delivers
        AI-powered impact assessments directly to your compliance team.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
        <button className="bg-violet-600 hover:bg-violet-700 text-white font-semibold text-base px-7 py-3.5 rounded-xl transition-colors w-full sm:w-auto shadow-lg shadow-violet-200">
          Start free 14-day trial
        </button>
        <button className="text-slate-700 font-medium text-base px-7 py-3.5 border border-slate-200 rounded-xl hover:border-slate-300 hover:bg-slate-50 transition-colors w-full sm:w-auto">
          Watch 2-min demo →
        </button>
      </div>

      {/* Social proof */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-500">
        <div className="flex -space-x-2">
          {["bg-blue-400", "bg-emerald-400", "bg-amber-400", "bg-rose-400", "bg-violet-400"].map((c, i) => (
            <div
              key={i}
              className={`w-8 h-8 rounded-full ${c} border-2 border-white`}
            />
          ))}
        </div>
        <span>
          Trusted by <strong className="text-slate-700">1,200+</strong> compliance teams worldwide
        </span>
        <div className="flex items-center gap-1 text-amber-500">
          {"★★★★★".split("").map((s, i) => (
            <span key={i}>{s}</span>
          ))}
          <span className="text-slate-500 ml-1">4.9/5</span>
        </div>
      </div>

      {/* Dashboard preview */}
      <div className="mt-16 rounded-2xl border border-slate-200 bg-slate-50 p-1 shadow-2xl shadow-slate-200 overflow-hidden">
        <div className="bg-white rounded-xl p-6 text-left">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-slate-900">Compliance Inbox</h3>
              <p className="text-sm text-slate-500">3 new alerts today</p>
            </div>
            <span className="bg-red-50 text-red-600 text-xs font-medium px-3 py-1 rounded-full">3 High Priority</span>
          </div>
          <div className="space-y-3">
            {[
              { tag: "EU", color: "bg-blue-50 text-blue-700", title: "DORA Technical Standards — Final RTS published", impact: "High", date: "Apr 6, 2026", affected: "Financial Services" },
              { tag: "US", color: "bg-red-50 text-red-700", title: "SEC Cyber Disclosure Rule — Amendment effective Q2", impact: "High", date: "Apr 5, 2026", affected: "Public Companies" },
              { tag: "UK", color: "bg-emerald-50 text-emerald-700", title: "FCA Consumer Duty — New guidance on AI use", impact: "Medium", date: "Apr 4, 2026", affected: "Retail Banking" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg border border-slate-100 hover:border-slate-200 transition-colors">
                <span className={`text-xs font-bold px-2 py-0.5 rounded mt-0.5 ${item.color}`}>{item.tag}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{item.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{item.affected} · {item.date}</p>
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded shrink-0 ${item.impact === "High" ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"}`}>
                  {item.impact}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
