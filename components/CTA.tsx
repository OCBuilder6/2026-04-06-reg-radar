export default function CTA() {
  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4">
          The next regulatory change is
          <br />
          <span className="text-violet-600">already in the pipeline.</span>
        </h2>
        <p className="text-lg text-slate-500 mb-10 max-w-2xl mx-auto">
          Join 1,200+ compliance teams who use RegRadar to stay ahead. Start
          your free 14-day trial today — no credit card, no commitment.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-base shadow-lg shadow-violet-200 w-full sm:w-auto">
            Start free 14-day trial
          </button>
          <button className="text-slate-700 font-medium px-8 py-4 border border-slate-200 rounded-xl hover:bg-white transition-colors text-base w-full sm:w-auto">
            Schedule a demo
          </button>
        </div>
        <p className="text-sm text-slate-400 mt-6">
          Setup takes 5 minutes · No credit card required · Cancel anytime
        </p>
      </div>
    </section>
  );
}
