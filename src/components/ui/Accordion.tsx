"use client";
import { useState } from "react";

export function Accordion({ items, className = "" }: {
  items: { question: string; answer: string }[];
  className?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className={`space-y-2 ${className}`}>
      {items.map((item, i) => (
        <div key={i} className="rounded-xl border border-slate-200 overflow-hidden">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-slate-900"
          >
            {item.question}
            <span className={`transform transition-transform ${openIndex === i ? 'rotate-180' : ''}`}>
              <svg className="h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </span>
          </button>
          {openIndex === i && (
            <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-500">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
