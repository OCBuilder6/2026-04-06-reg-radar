const features = [
  {
    icon: "🌐",
    title: "47 Jurisdiction Coverage",
    description:
      "Monitor regulations from the EU, US, UK, Canada, Australia, Singapore, and 40+ more. Never miss a change that affects your markets.",
  },
  {
    icon: "🤖",
    title: "AI Impact Assessment",
    description:
      "Every regulatory change is automatically analyzed for its impact on your specific business profile — scored by urgency, risk, and required action.",
  },
  {
    icon: "🔔",
    title: "Smart Alerting",
    description:
      "Route alerts to the right person. Legal gets one thing, operations gets another. Configure by topic, jurisdiction, risk level, and team.",
  },
  {
    icon: "📋",
    title: "Action Checklists",
    description:
      "AI-generated compliance action plans for each regulatory change. Know exactly what your team needs to do and by when.",
  },
  {
    icon: "📊",
    title: "Compliance Dashboard",
    description:
      "A real-time view of your compliance posture. Track open items, upcoming deadlines, and completed actions across your whole organization.",
  },
  {
    icon: "🔗",
    title: "Integrations",
    description:
      "Connect to Slack, Jira, ServiceNow, Teams, and your existing GRC platforms. RegRadar fits into workflows you already have.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-violet-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Platform Features
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4">
            Built for compliance teams
            <br />
            that can&apos;t afford to miss anything.
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            From initial monitoring to team collaboration to audit trails —
            RegRadar handles the entire regulatory intelligence workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-violet-200 hover:shadow-md transition-all"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
