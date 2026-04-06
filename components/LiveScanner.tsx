"use client";
import { useState } from "react";

interface RegDoc {
  title: string;
  abstract: string | null;
  document_number: string;
  publication_date: string;
  type: string;
  agency_names: string[];
}

const TOPICS = [
  { label: "Financial Services", query: "financial services compliance regulation" },
  { label: "Data Privacy", query: "data privacy GDPR CCPA compliance" },
  { label: "Environmental / ESG", query: "environmental compliance ESG reporting" },
  { label: "Healthcare", query: "healthcare compliance FDA regulation" },
  { label: "AI Governance", query: "artificial intelligence regulation governance" },
  { label: "Import / Tariffs", query: "import tariff customs compliance" },
];

function typeColor(type: string) {
  const t = type?.toLowerCase();
  if (t?.includes("rule")) return "bg-blue-50 text-blue-700";
  if (t?.includes("notice")) return "bg-amber-50 text-amber-700";
  if (t?.includes("proposed")) return "bg-violet-50 text-violet-700";
  return "bg-slate-100 text-slate-600";
}

export default function LiveScanner() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [results, setResults] = useState<RegDoc[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scan = async () => {
    setLoading(true);
    setError(null);
    setResults(null);
    try {
      const url = `https://www.federalregister.gov/api/v1/documents.json?fields[]=title&fields[]=abstract&fields[]=document_number&fields[]=publication_date&fields[]=type&fields[]=agency_names&per_page=5&order=newest&conditions[term]=${encodeURIComponent(topic.query)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setResults(data.results || []);
    } catch {
      setError("Could not fetch results. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="scanner" className="py-24 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-violet-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Live Scanner
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4">
            See it in action — live.
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Search real regulatory filings from the US Federal Register right
            now. This is exactly how RegRadar surfaces changes relevant to you.
          </p>
        </div>

        {/* Topic selector */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6 shadow-sm">
          <p className="text-sm font-medium text-slate-700 mb-3">Select a compliance topic:</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {TOPICS.map((t) => (
              <button
                key={t.label}
                onClick={() => setTopic(t)}
                className={`text-sm font-medium px-4 py-2 rounded-lg border transition-all ${
                  topic.label === t.label
                    ? "bg-violet-600 text-white border-violet-600 shadow-sm"
                    : "border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <button
            onClick={scan}
            disabled={loading}
            className="w-full bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
          >
            {loading ? "Scanning Federal Register…" : "🔍 Scan latest regulations"}
          </button>
        </div>

        {/* Results */}
        {error && (
          <div className="text-center text-rose-600 text-sm py-6">{error}</div>
        )}

        {results && results.length === 0 && (
          <div className="text-center text-slate-500 text-sm py-6">No recent filings found for this topic.</div>
        )}

        {results && results.length > 0 && (
          <div className="space-y-4">
            <p className="text-sm text-slate-500 px-1">
              Showing {results.length} most recent filings from the US Federal Register
            </p>
            {results.map((doc) => (
              <div
                key={doc.document_number}
                className="bg-white rounded-xl border border-slate-200 p-5 hover:border-violet-200 hover:shadow-sm transition-all"
              >
                <div className="flex items-start gap-3 mb-3">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg shrink-0 mt-0.5 ${typeColor(doc.type)}`}>
                    {doc.type || "Filing"}
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                    {doc.title}
                  </h3>
                </div>
                {doc.abstract && (
                  <p className="text-sm text-slate-500 leading-relaxed mb-3 line-clamp-2">
                    {doc.abstract}
                  </p>
                )}
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{doc.agency_names?.slice(0, 2).join(", ")}</span>
                  <span>{doc.publication_date}</span>
                </div>
              </div>
            ))}
            <div className="text-center pt-2">
              <p className="text-xs text-slate-400">
                Live data from the US Federal Register · In RegRadar, results include 47 jurisdictions with AI impact scoring
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
