"use client";

import { useState, type ReactNode } from "react";
import { extractActionItems, type ActionItem } from "@/lib/extractActionItems";

const exampleNotes = `Anu will prepare the presentation by Friday.
Ravi will review the report by Monday.
The team will send the revised agenda.`;

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: "spark" | "clipboard" | "copy" | "check" | "users" | "calendar";
  className?: string;
}) {
  const paths = {
    spark: (
      <>
        <path d="M12 3l1.45 5.55L19 10l-5.55 1.45L12 17l-1.45-5.55L5 10l5.55-1.45L12 3z" />
        <path d="M19 16l.55 2.45L22 19l-2.45.55L19 22l-.55-2.45L16 19l2.45-.55L19 16z" />
      </>
    ),
    clipboard: (
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4V3h6v1M9 9h6M9 13h6M9 17h4" />
      </>
    ),
    copy: (
      <>
        <rect x="8" y="8" width="11" height="11" rx="2" />
        <path d="M16 8V5a2 2 0 00-2-2H5a2 2 0 00-2 2v9a2 2 0 002 2h3" />
      </>
    ),
    check: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12l2.5 2.5L16 9" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 19c.5-4 2.5-6 6-6s5.5 2 6 6M16 5.5a3 3 0 010 5.5M17 13c2.5.3 4 2 4.5 5" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M8 3v4M16 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </>
    ),
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {paths[name]}
    </svg>
  );
}

function highlightedJson(json: string): ReactNode[] {
  const tokenPattern = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenPattern.exec(json)) !== null) {
    if (match.index > lastIndex) nodes.push(json.slice(lastIndex, match.index));
    const full = match[0];
    if (full.startsWith("\"")) {
      nodes.push(
        <span key={match.index} className={match[2] ? "text-sky-300" : "text-emerald-300"}>
          {full}
        </span>,
      );
    } else if (full === "null") {
      nodes.push(<span key={match.index} className="text-rose-300">{full}</span>);
    } else if (/^(true|false)$/.test(full)) {
      nodes.push(<span key={match.index} className="text-violet-300">{full}</span>);
    } else {
      nodes.push(<span key={match.index} className="text-amber-300">{full}</span>);
    }
    lastIndex = tokenPattern.lastIndex;
  }
  if (lastIndex < json.length) nodes.push(json.slice(lastIndex));
  return nodes;
}

export default function Home() {
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState<ActionItem[]>([]);
  const [hasExtracted, setHasExtracted] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const jsonOutput = JSON.stringify(items, null, 2);
  const uniqueOwners = new Set(items.map((item) => item.owner).filter((owner): owner is string => Boolean(owner))).size;
  const tasksWithDeadlines = items.filter((item) => item.deadline !== null).length;

  function handleExtract() {
    if (!notes.trim()) {
      setItems([]);
      setHasExtracted(true);
      setStatusMessage("Please paste meeting notes before extracting.");
      return;
    }
    const extractedItems = extractActionItems(notes);
    setItems(extractedItems);
    setHasExtracted(true);
    setStatusMessage(
      extractedItems.length
        ? `Found ${extractedItems.length} action ${extractedItems.length === 1 ? "item" : "items"}`
        : "No action items were found. Try sentences containing “will” or a supported action phrase.",
    );
  }

  function handleClear() {
    setNotes("");
    setItems([]);
    setHasExtracted(false);
    setStatusMessage("");
  }

  function handleLoadExample() {
    setNotes(exampleNotes);
    setItems([]);
    setHasExtracted(false);
    setStatusMessage("");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(jsonOutput);
      setStatusMessage("JSON copied to clipboard.");
    } catch {
      setStatusMessage("Could not copy JSON. Please copy it manually.");
    }
  }

  const statCards = [
    { label: "Total tasks", value: items.length, icon: "check" as const, color: "text-violet-600 bg-violet-100" },
    { label: "Unique owners", value: uniqueOwners, icon: "users" as const, color: "text-blue-600 bg-blue-100" },
    { label: "With deadlines", value: tasksWithDeadlines, icon: "calendar" as const, color: "text-teal-600 bg-teal-100" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7f5ff] text-slate-900">
      <div aria-hidden="true" className="pointer-events-none absolute -left-28 top-44 h-72 w-72 rounded-full bg-violet-200/35 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-[38rem] h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl" />

      <nav className="relative z-10 border-b border-violet-100 bg-white/90 backdrop-blur" aria-label="Primary navigation">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 text-white shadow-lg shadow-violet-200">
              <Icon name="clipboard" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-slate-950">Meeting Action Extractor</p>
              <p className="text-[11px] font-semibold text-violet-500">Productivity workspace</p>
            </div>
          </div>
          <span className="ml-auto hidden items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-700 sm:flex">
            <span className="h-2 w-2 rounded-full bg-teal-500" /> Local processing
          </span>
        </div>
      </nav>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <header className="hero-panel mb-6 overflow-hidden rounded-[1.75rem] px-6 py-8 text-white shadow-xl shadow-violet-200/50 sm:px-9 sm:py-10">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-violet-100">Meeting intelligence</p>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Turn conversations into action.</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-violet-50 sm:text-base">
              Extract tasks, owners and deadlines from meeting notes instantly with private, local text rules.
            </p>
          </div>
        </header>

        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {statCards.map((stat) => (
            <div key={stat.label} className="flex items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-[0_8px_24px_-16px_rgba(76,29,149,0.38)]">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.color}`}><Icon name={stat.icon} /></div>
              <div><p className="text-2xl font-black text-slate-900">{stat.value}</p><p className="text-xs font-semibold text-slate-500">{stat.label}</p></div>
            </div>
          ))}
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-2">
          <section className="overflow-hidden rounded-3xl border-2 border-violet-100 bg-white shadow-[0_14px_34px_-22px_rgba(76,29,149,0.55)]">
            <div className="flex items-center justify-between border-b border-violet-100 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700"><Icon name="clipboard" /></div>
                <div><h2 className="font-extrabold text-slate-900">Meeting notes</h2><p className="text-xs text-slate-500">Add the discussion text</p></div>
              </div>
              <span className="text-xs font-bold text-violet-600" aria-live="polite">{notes.length} characters</span>
            </div>
            <div className="p-5 sm:p-6">
              <label htmlFor="meeting-notes" className="sr-only">Meeting notes</label>
              <textarea id="meeting-notes" value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Paste meeting notes here..." className="min-h-72 w-full resize-y rounded-2xl border-2 border-violet-100 bg-violet-50/35 p-4 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100" />
              {statusMessage && <p role="status" className="mt-4 rounded-xl border border-violet-100 bg-violet-50 px-3 py-2 text-sm font-medium text-violet-800">{statusMessage}</p>}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button type="button" onClick={handleExtract} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-teal-500 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-200">
                  <Icon name="spark" className="h-4 w-4" /> Extract Action Items
                </button>
                <button type="button" onClick={handleLoadExample} className="min-h-11 rounded-xl border-2 border-blue-100 bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-700 transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100">Load Example</button>
                <button type="button" onClick={handleClear} className="min-h-11 rounded-xl border-2 border-rose-100 bg-rose-50 px-4 py-2.5 text-sm font-bold text-rose-600 transition hover:-translate-y-0.5 hover:border-rose-200 hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-100">Clear</button>
              </div>
            </div>
          </section>

          <section className="overflow-hidden rounded-3xl border-2 border-teal-100 bg-white shadow-[0_14px_34px_-22px_rgba(13,148,136,0.55)]">
            <div className="flex items-center justify-between border-b border-teal-100 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-700"><Icon name="check" /></div>
                <div><h2 className="font-extrabold text-slate-900">Extracted tasks</h2><p className="text-xs text-slate-500">Your meeting action plan</p></div>
              </div>
              {hasExtracted && items.length > 0 && <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-black text-teal-700">{items.length} found</span>}
            </div>
            <div className="p-5 sm:p-6">
              {!hasExtracted ? (
                <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-teal-200 bg-teal-50/40 px-6 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-teal-600 shadow-md"><Icon name="spark" /></div>
                  <p className="font-bold text-slate-800">Your actions will appear here</p><p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">Enter notes or load the example, then extract.</p>
                </div>
              ) : items.length === 0 ? (
                <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-teal-200 bg-teal-50/40 px-6 text-center">
                  <p className="font-bold text-slate-800">No action items found</p><p className="mt-1 text-xs text-slate-500">Try a sentence containing “will” or a supported action phrase.</p>
                </div>
              ) : (
                <ul className="max-h-[390px] space-y-3 overflow-y-auto pr-1">
                  {items.map((item, index) => (
                    <li key={`${item.task}-${index}`} className="rounded-2xl border-l-4 border-violet-500 border-y border-r border-violet-100 bg-gradient-to-r from-violet-50/70 to-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
                      <p className="font-bold leading-6 text-slate-900">{item.task}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full bg-violet-600 px-3 py-1 text-xs font-bold text-white">Owner: {item.owner ?? "null"}</span>
                        <span className="rounded-full bg-teal-500 px-3 py-1 text-xs font-bold text-white">Deadline: {item.deadline ?? "null"}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>

        <section className="mt-5 overflow-hidden rounded-3xl border-2 border-slate-700 bg-[#111827] shadow-[0_18px_44px_-25px_rgba(15,23,42,0.8)]">
          <div className="flex items-center justify-between border-b border-slate-700 px-5 py-4 sm:px-6">
            <div><h2 className="font-extrabold text-white">Formatted JSON</h2><p className="mt-0.5 text-xs text-slate-400">Structured extraction output</p></div>
            <button type="button" onClick={handleCopy} disabled={!hasExtracted} className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-sky-400/50 bg-sky-400/10 px-3 py-2 text-xs font-bold text-sky-200 transition hover:bg-sky-400/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400/30 disabled:cursor-not-allowed disabled:opacity-40"><Icon name="copy" />Copy JSON</button>
          </div>
          <pre className="max-h-[420px] overflow-auto p-5 text-sm leading-6 text-slate-200 sm:p-6"><code>{highlightedJson(jsonOutput)}</code></pre>
        </section>
      </main>
    </div>
  );
}
