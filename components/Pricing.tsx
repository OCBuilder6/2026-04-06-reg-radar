const plans = [
  {
    name: "Starter",
    price: "$149",
    period: "/month",
    description: "For small compliance teams tracking a few key areas.",
    features: [
      "5 jurisdictions",
      "3 topic areas",
      "Daily digest emails",
      "7-day alert history",
      "2 team members",
      "Slack integration",
    ],
    cta: "Start free trial",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$399",
    period: "/month",
    description: "For growing teams with complex multi-jurisdiction needs.",
    features: [
      "20 jurisdictions",
      "Unlimited topics",
      "Real-time alerts",
      "90-day history & exports",
      "10 team members",
      "All integrations",
      "AI impact assessments",
      "Action checklists",
    ],
    cta: "Start free trial",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations with global compliance obligations.",
    features: [
      "All 47 jurisdictions",
      "Unlimited everything",
      "Dedicated compliance analyst",
      "API access",
      "SSO / SAML",
      "Custom integrations",
      "SLA guarantee",
      "Audit trail & reporting",
    ],
    cta: "Talk to sales",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-violet-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Pricing
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4">
            Simple, transparent pricing.
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            All plans include a 14-day free trial. No credit card required to
            start.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 border ${
                plan.highlighted
                  ? "bg-violet-600 border-violet-600 text-white shadow-2xl shadow-violet-200 scale-105"
                  : "bg-white border-slate-200"
              }`}
            >
              {plan.badge && (
                <span className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
                  {plan.badge}
                </span>
              )}
              <h3
                className={`font-bold text-xl mb-1 ${
                  plan.highlighted ? "text-white" : "text-slate-900"
                }`}
              >
                {plan.name}
              </h3>
              <p
                className={`text-sm mb-6 ${
                  plan.highlighted ? "text-violet-200" : "text-slate-500"
                }`}
              >
                {plan.description}
              </p>
              <div className="flex items-baseline gap-1 mb-8">
                <span
                  className={`text-4xl font-bold ${
                    plan.highlighted ? "text-white" : "text-slate-900"
                  }`}
                >
                  {plan.price}
                </span>
                <span
                  className={`text-sm ${
                    plan.highlighted ? "text-violet-200" : "text-slate-500"
                  }`}
                >
                  {plan.period}
                </span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="shrink-0"
                    >
                      <circle
                        cx="8"
                        cy="8"
                        r="8"
                        fill={plan.highlighted ? "rgba(255,255,255,0.2)" : "#EDE9FE"}
                      />
                      <path
                        d="M5 8l2 2 4-4"
                        stroke={plan.highlighted ? "white" : "#7C3AED"}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className={plan.highlighted ? "text-violet-100" : "text-slate-600"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full font-semibold py-3 rounded-xl transition-colors text-sm ${
                  plan.highlighted
                    ? "bg-white text-violet-700 hover:bg-violet-50"
                    : "bg-violet-600 text-white hover:bg-violet-700"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
