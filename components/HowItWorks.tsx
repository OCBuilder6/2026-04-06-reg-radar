const steps = [
  {
    step: "01",
    title: "Set your profile",
    description:
      "Tell RegRadar your industry, the jurisdictions you operate in, and the regulatory topics that matter to your business. Takes about 5 minutes.",
  },
  {
    step: "02",
    title: "We monitor everything",
    description:
      "RegRadar continuously monitors official government sources, regulatory bodies, and legal publications. No RSS feeds. No manual checking.",
  },
  {
    step: "03",
    title: "AI filters & scores",
    description:
      "Our AI discards the noise and surfaces only changes relevant to your profile — complete with impact scores, plain-English summaries, and action items.",
  },
  {
    step: "04",
    title: "Your team acts",
    description:
      "Alerts route to the right person. Action checklists get assigned. Deadlines get tracked. Everything has an audit trail for your next inspection.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-violet-600 font-semibold text-sm uppercase tracking-widest mb-3">
            How It Works
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4">
            From regulatory noise to
            <br />
            clear action in minutes.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-violet-200 to-transparent z-0" style={{ width: "calc(100% - 2rem)" }} />
              )}
              <div className="relative z-10">
                <div className="w-14 h-14 bg-violet-600 text-white rounded-2xl flex items-center justify-center text-lg font-bold mb-4 shadow-lg shadow-violet-200">
                  {s.step}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 bg-violet-600 rounded-3xl p-10 text-white">
          {[
            { value: "12,000+", label: "Regulatory sources monitored" },
            { value: "< 2 hrs", label: "Average alert delivery time" },
            { value: "94%", label: "Reduction in missed regulatory changes" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-bold mb-1">{stat.value}</div>
              <div className="text-violet-200 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
