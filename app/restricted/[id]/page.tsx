"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { articles } from "../../data";
import Link from "next/link";

type Mode = "standard" | "train" | "private" | "replicate" | "no-ads";

const modeLabels: Record<Mode, string> = {
  standard: "Standard",
  train: "Train a Public Model",
  private: "Train a Private Model",
  replicate: "Replicate the Content",
  "no-ads": "See Without Ads",
};

const modePrices: Record<Mode, string> = {
  standard: "Free",
  train: "$0.07",
  private: "$0.09",
  replicate: "$0.04",
  "no-ads": "$0.02",
};

const modes: Mode[] = ["standard", "train", "private", "replicate", "no-ads"];

// Per-article allowed modes when not authed
// Article 1 (idx 0): nothing allowed
// Article 2 (idx 1): only "train" allowed
// Others: nothing allowed
const noAuthAllowed: Record<number, Mode[]> = {
  1: ["train"],
};

function JsonBlock({ data }: { data: object }) {
  return (
    <pre className="overflow-x-auto rounded border border-neutral-200 bg-neutral-50 p-6 text-sm leading-relaxed text-neutral-800 font-[family-name:var(--font-mono)]">
      {JSON.stringify(data, null, 2)}
    </pre>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t-2 border-neutral-900 pt-3 text-center">
      <p className="text-2xl font-bold text-neutral-900 font-[family-name:var(--font-serif)]">
        {value}
      </p>
      <p className="mt-1 text-xs uppercase tracking-widest text-neutral-500 font-[family-name:var(--font-sans)]">
        {label}
      </p>
    </div>
  );
}

function Unauthorized() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="h-12 w-12 rounded-full border-2 border-red-300 flex items-center justify-center mb-4">
        <svg className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v.01M12 9v3m9-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-neutral-900 font-[family-name:var(--font-serif)]">
        Unauthorized
      </h3>
      <p className="mt-2 text-sm text-neutral-500 text-center max-w-sm">
        You are not authorized to see this content. Please enable authentication to access this article.
      </p>
    </div>
  );
}

export default function RestrictedArticlePage() {
  const params = useParams();
  const router = useRouter();
  const [authed, setAuthed] = useState(true);
  const [mode, setMode] = useState<Mode>("standard");

  const idx = Number(params.id) - 1;
  const article = articles[idx];

  if (!article) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAFAFA] font-[family-name:var(--font-sans)]">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-neutral-900 font-[family-name:var(--font-serif)]">
            Article not found
          </h1>
          <p className="mt-4 text-neutral-500">
            Valid articles: 1–{articles.length}
          </p>
          <Link
            href="/restricted/1"
            className="mt-6 inline-block border-b border-neutral-900 pb-0.5 text-sm font-medium text-neutral-900 transition-colors hover:text-neutral-600 hover:border-neutral-400"
          >
            Go to Article 1
          </Link>
        </div>
      </div>
    );
  }

  const nextId = idx + 1 < articles.length ? idx + 2 : 1;
  const allowed = noAuthAllowed[idx] ?? [];
  const modeAllowed = authed || allowed.includes(mode);

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-[family-name:var(--font-sans)]">
      <main className="mx-auto max-w-3xl px-4 py-10">
        {/* Top row: next button */}
        <div className="mb-8 flex justify-end">
          <button
            onClick={() => router.push(`/restricted/${nextId}`)}
            className="border-b-2 border-neutral-900 pb-1 text-sm font-semibold uppercase tracking-widest text-neutral-900 transition-colors hover:text-neutral-500 hover:border-neutral-400"
          >
            Show Next &rarr;
          </button>
        </div>

        {/* Auth toggle */}
        <div className="mb-8 flex items-center justify-between">
          <h3 className="text-xl font-bold text-neutral-900 font-[family-name:var(--font-serif)]">
            What Your Agent Sees
          </h3>
          <button
            onClick={() => setAuthed(!authed)}
            className="flex items-center gap-3"
          >
            <span className="text-xs font-medium uppercase tracking-widest text-neutral-500">
              {authed ? "Compliant" : "Not Compliant"}
            </span>
            <div
              className={`relative h-6 w-11 rounded-full transition-colors ${
                authed ? "bg-neutral-900" : "bg-neutral-300"
              }`}
            >
              <div
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  authed ? "translate-x-5" : "translate-x-0.5"
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mode Selector */}
        <div className="mb-10">
          <div className="relative flex items-start justify-between max-w-2xl mx-auto">
            <div className="absolute top-[7px] left-[calc(10%)] right-[calc(10%)] h-px bg-neutral-300" />
            {modes.map((m) => {
              const disabled = !authed && !allowed.includes(m);
              return (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`relative z-10 flex w-1/5 flex-col items-center gap-2 ${
                    disabled ? "opacity-40 cursor-not-allowed" : ""
                  }`}
                >
                  <div
                    className={`h-[15px] w-[15px] rounded-full border-[1.5px] transition-all ${
                      mode === m
                        ? "border-neutral-900 bg-neutral-900"
                        : "border-neutral-400 bg-[#FAFAFA] hover:border-neutral-600"
                    }`}
                  />
                  <span
                    className={`text-[11px] font-medium text-center leading-tight transition-colors ${
                      mode === m ? "text-neutral-900" : "text-neutral-400"
                    }`}
                  >
                    {modeLabels[m]}
                  </span>
                  <span
                    className={`text-sm font-bold transition-colors ${
                      mode === m ? "text-neutral-600" : "text-neutral-300"
                    }`}
                  >
                    {modePrices[m]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content — unauthorized gate */}
        {!modeAllowed ? (
          <Unauthorized />
        ) : (
          <>
            {mode === "standard" && (
              <section>
                <div className="mb-8">
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
                    {article.city} &middot; {article.date}
                  </p>
                  <h3 className="text-4xl font-bold leading-tight text-neutral-900 font-[family-name:var(--font-serif)]">
                    {article.title}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-neutral-600 font-[family-name:var(--font-serif)]">
                    {article.summary}
                  </p>
                  <div className="mt-4 h-px bg-neutral-200" />
                </div>

                <div className="mb-10 grid grid-cols-2 gap-6 md:grid-cols-4">
                  {article.stats.map((s) => (
                    <StatCard key={s.label} label={s.label} value={s.value} />
                  ))}
                </div>

                <div className="mb-8 rounded border border-blue-100 bg-blue-50/50 p-5">
                  <p className="text-[10px] uppercase tracking-widest text-neutral-400 mb-3">Sponsored &middot; {article.ads.sponsored.brand}</p>
                  <p className="text-base font-bold text-neutral-900 font-[family-name:var(--font-serif)]">
                    {article.ads.sponsored.headline}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {article.ads.sponsored.description}
                  </p>
                  <button className="mt-3 rounded bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition-colors">
                    {article.ads.sponsored.cta}
                  </button>
                </div>

                <article>
                  <div className="space-y-4 text-neutral-700 leading-[1.8] whitespace-pre-line font-[family-name:var(--font-serif)] text-[17px]">
                    {article.body}
                  </div>
                </article>

                <div className="mt-8 rounded border border-neutral-200 bg-neutral-50 p-5">
                  <p className="text-[10px] uppercase tracking-widest text-neutral-400 mb-3">Advertisement &middot; {article.ads.banner.brand}</p>
                  <p className="text-sm font-bold text-neutral-900">
                    {article.ads.banner.headline}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                    {article.ads.banner.description}
                  </p>
                  <button className="mt-3 rounded border border-neutral-300 px-4 py-1.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors">
                    {article.ads.banner.cta}
                  </button>
                </div>
              </section>
            )}

            {mode === "train" && (
              <section>
                <div className="mb-8">
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
                    {article.city} &middot; {article.date}
                  </p>
                  <h3 className="text-4xl font-bold leading-tight text-neutral-900 font-[family-name:var(--font-serif)]">
                    {article.title}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-neutral-600 font-[family-name:var(--font-serif)]">
                    {article.summary}
                  </p>
                  <div className="mt-4 h-px bg-neutral-200" />
                </div>

                <div className="mb-10 grid grid-cols-2 gap-6 md:grid-cols-4">
                  {article.stats.map((s) => (
                    <StatCard key={s.label} label={s.label} value={s.value} />
                  ))}
                </div>

                <article>
                  <div className="space-y-4 text-neutral-700 leading-[1.8] whitespace-pre-line font-[family-name:var(--font-serif)] text-[17px]">
                    {article.body}
                  </div>
                </article>

                <div className="mt-10 h-px bg-neutral-200" />
                <h4 className="mt-6 mb-4 text-sm font-bold uppercase tracking-widest text-neutral-900">
                  Public Training Data
                </h4>
                <JsonBlock data={article.trainingData} />
              </section>
            )}

            {mode === "private" && (
              <section>
                <div className="mb-8">
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
                    {article.city} &middot; {article.date}
                  </p>
                  <h3 className="text-4xl font-bold leading-tight text-neutral-900 font-[family-name:var(--font-serif)]">
                    {article.title}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-neutral-600 font-[family-name:var(--font-serif)]">
                    {article.summary}
                  </p>
                  <div className="mt-4 h-px bg-neutral-200" />
                </div>

                <div className="mb-10 grid grid-cols-2 gap-6 md:grid-cols-4">
                  {article.stats.map((s) => (
                    <StatCard key={s.label} label={s.label} value={s.value} />
                  ))}
                </div>

                <article>
                  <div className="space-y-4 text-neutral-700 leading-[1.8] whitespace-pre-line font-[family-name:var(--font-serif)] text-[17px]">
                    {article.body}
                  </div>
                </article>

                <div className="mt-10 h-px bg-neutral-200" />
                <h4 className="mt-6 mb-1 text-sm font-bold uppercase tracking-widest text-neutral-900">
                  Private Training Data
                </h4>
                <p className="mb-4 text-xs text-neutral-400">Restricted &middot; Differential privacy enabled</p>
                <JsonBlock data={article.privateTrainingData} />
              </section>
            )}

            {mode === "replicate" && (
              <section>
                <div className="border border-neutral-200 p-8">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-neutral-400">
                    Full Replication &middot; {article.city}
                  </p>
                  <h3 className="mb-6 text-2xl font-bold text-neutral-900 font-[family-name:var(--font-serif)]">
                    {article.title}
                  </h3>
                  <div className="space-y-4 text-neutral-700 leading-relaxed whitespace-pre-line font-[family-name:var(--font-serif)] text-[17px]">
                    {article.body}
                  </div>
                  <div className="mt-8 border-t border-neutral-200 pt-4">
                    <p className="text-xs text-neutral-400">
                      This content has been replicated for archival and distribution
                      purposes. Original data sourced from public municipal sensors
                      and government reports.
                    </p>
                  </div>
                </div>
              </section>
            )}

            {mode === "no-ads" && (
              <section>
                <div className="mb-8">
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
                    {article.city} &middot; {article.date}
                  </p>
                  <h3 className="text-4xl font-bold leading-tight text-neutral-900 font-[family-name:var(--font-serif)]">
                    {article.title}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-neutral-600 font-[family-name:var(--font-serif)]">
                    {article.summary}
                  </p>
                  <div className="mt-4 h-px bg-neutral-200" />
                </div>

                <div className="mb-10 grid grid-cols-2 gap-6 md:grid-cols-4">
                  {article.stats.map((s) => (
                    <StatCard key={s.label} label={s.label} value={s.value} />
                  ))}
                </div>

                <article>
                  <div className="space-y-4 text-neutral-700 leading-[1.8] whitespace-pre-line font-[family-name:var(--font-serif)] text-[17px]">
                    {article.body}
                  </div>
                </article>
              </section>
            )}
          </>
        )}
      </main>

      <footer className="border-t border-neutral-300 py-8 text-center text-xs uppercase tracking-widest text-neutral-400">
        The Data Briefing &middot; Restricted View
      </footer>
    </div>
  );
}
