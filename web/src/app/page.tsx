'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  companyFacts, history, leadership, extendedFacts, qa, stories, plan, reverseQuestions, cheatsheet,
} from '@/lib/data';

type Tab = 'company' | 'fit' | 'qa' | 'star' | 'plan' | 'cheat';

const TABS: { key: Tab; label: string }[] = [
  { key: 'company', label: 'Company' },
  { key: 'fit', label: 'Role & Fit' },
  { key: 'qa', label: 'Q&A' },
  { key: 'star', label: 'STAR' },
  { key: 'plan', label: '90-Day' },
  { key: 'cheat', label: 'Cheat Sheet' },
];

export default function Home() {
  const [tab, setTab] = useState<Tab>('company');

  return (
    <div className="min-h-screen pb-10">
      <header className="pt-7 px-5 text-center">
        <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">
          SB Tape Group
        </h1>
        <p className="text-zinc-400 text-sm mt-1">
          Head of IT, AI & Digital Transformation — Interview Prep
        </p>
      </header>

      <nav className="flex gap-1.5 px-4 mt-5 overflow-x-auto no-scrollbar">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`shrink-0 px-3.5 py-2 rounded-full text-sm font-semibold transition-colors ${
              tab === t.key ? 'bg-[#E52521] text-white' : 'bg-zinc-800 text-zinc-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main className="max-w-2xl mx-auto px-4 py-5">
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          {tab === 'company' && <Company />}
          {tab === 'fit' && <Fit />}
          {tab === 'qa' && <QA />}
          {tab === 'star' && <Star />}
          {tab === 'plan' && <Plan />}
          {tab === 'cheat' && <Cheat />}
        </motion.div>
      </main>
    </div>
  );
}

function Facts({ items }: { items: { label: string; value: string }[] }) {
  return (
    <div className="space-y-2">
      {items.map((f, i) => (
        <div key={i} className="p-3 rounded-lg bg-zinc-800/50">
          <div className="text-[11px] uppercase tracking-wide text-zinc-500 font-mono">{f.label}</div>
          <div className="text-zinc-100 text-sm mt-0.5">{f.value}</div>
        </div>
      ))}
    </div>
  );
}

function Company() {
  return (
    <div className="space-y-5">
      <section className="card">
        <h2 className="section-title">🏭 Who they are</h2>
        <p className="text-zinc-400 text-sm mb-3">
          Malaysia-based manufacturer of pressure-sensitive adhesives & self-adhesive tapes — ASEAN&apos;s largest, family-run for 3 generations, now modernizing under a young CEO.
        </p>
        <Facts items={companyFacts} />
      </section>
      <section className="card">
        <h2 className="section-title">📜 History</h2>
        <Facts items={history} />
      </section>
      <section className="card">
        <h2 className="section-title">👥 Leadership (4 KRAs)</h2>
        <Facts items={leadership} />
      </section>
      <section className="card">
        <h2 className="section-title">📊 Extended facts</h2>
        <Facts items={extendedFacts} />
      </section>
    </div>
  );
}

function Fit() {
  const strengths = [
    '10 years process automation (VBA/Excel) with quantified wins',
    'AI/LLM operations (OpenClaw, Ollama, DeepSeek, agentic workflows)',
    'Data analysis (Python, Pandas, scraping)',
    'Web/portal building (Next.js) — relevant to their customer portal',
    'Process/quality discipline (ISO, SOPs, lean, version control)',
    'Cross-department & team leadership',
  ];
  const gaps = [
    { g: 'No formal "Head of IT" title', fix: 'reframe as "automation + data + AI technical leader"' },
    { g: 'No deep ERP/MES implementation', fix: 'bridge with "systems integration + data-mapping" (LIS/LIMS)' },
    { g: 'Non-manufacturing domain', fix: 'process/ISO/lean transfers; domain is learnable' },
  ];
  return (
    <div className="space-y-5">
      <section className="card">
        <h2 className="section-title">🎯 The narrative</h2>
        <blockquote className="text-zinc-200 text-sm italic border-l-4 border-[#E52521] pl-3 py-1">
          &ldquo;I&apos;ve spent 10 years turning repetitive processes into automated systems, and the last 2 years building with AI — I can do for SB&apos;s IT + digital + AI what I did for lab operations and reporting: find the manual friction, automate it, and make it repeatable and measurable.&rdquo;
        </blockquote>
      </section>
      <section className="card">
        <h2 className="section-title">✅ Strengths</h2>
        <ul className="space-y-1.5">
          {strengths.map((s, i) => (
            <li key={i} className="text-sm text-zinc-300 flex gap-2"><span className="text-green-400">✓</span>{s}</li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h2 className="section-title">⚠️ Gaps (handle honestly)</h2>
        <ul className="space-y-2">
          {gaps.map((g, i) => (
            <li key={i} className="text-sm">
              <div className="text-zinc-300">{g.g}</div>
              <div className="text-amber-400/90 text-xs mt-0.5">→ {g.fix}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function QA() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="card">
      <h2 className="section-title">🎤 Interview Q&amp;A</h2>
      <div className="space-y-2">
        {qa.map((item, i) => (
          <div key={i} className="rounded-lg bg-zinc-800/50 overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full text-left p-3 flex items-center justify-between gap-2"
            >
              <span className="text-sm font-medium text-zinc-100">{item.q}</span>
              <span className="text-zinc-500 text-xs shrink-0">{open === i ? '−' : '+'}</span>
            </button>
            {open === i && (
              <div className="px-3 pb-3 text-sm text-zinc-300 leading-relaxed">
                <span className="text-[10px] uppercase tracking-wide text-[#3B82F6] font-mono mr-1">{item.cat}</span>
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Star() {
  return (
    <div className="space-y-3">
      {stories.map((s, i) => (
        <section key={i} className="card">
          <h3 className="text-white font-semibold text-sm mb-2">{s.title}</h3>
          <div className="space-y-1.5 text-sm">
            <div><span className="text-zinc-500 font-mono text-xs">S/T</span> <span className="text-zinc-300">{s.st}</span></div>
            <div><span className="text-zinc-500 font-mono text-xs">A</span> <span className="text-zinc-300">{s.a}</span></div>
            <div><span className="text-zinc-500 font-mono text-xs">R</span> <span className="text-green-400">{s.r}</span></div>
            <div><span className="text-zinc-500 font-mono text-xs">SB</span> <span className="text-amber-400/90">{s.sb}</span></div>
          </div>
        </section>
      ))}
    </div>
  );
}

function Plan() {
  return (
    <div className="space-y-5">
      <section className="card">
        <h2 className="section-title">📋 90-Day + Year 1 Plan</h2>
        <div className="space-y-2">
          {plan.map((p, i) => (
            <div key={i} className="p-3 rounded-lg bg-zinc-800/50">
              <div className="text-sm font-semibold text-white">{p.title}</div>
              <div className="text-xs text-zinc-400 mt-1">{p.detail}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="card">
        <h2 className="section-title">❓ Questions to ask them</h2>
        <ol className="space-y-1.5 list-decimal list-inside text-sm text-zinc-300">
          {reverseQuestions.map((q, i) => (
            <li key={i}>{q}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}

function Cheat() {
  return (
    <section className="card">
      <h2 className="section-title">📌 20 Key Facts</h2>
      <ol className="space-y-1.5 list-decimal list-inside text-sm text-zinc-300">
        {cheatsheet.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ol>
    </section>
  );
}
