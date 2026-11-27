"use client";

import { useState } from "react";

/**
 * Field notes No. 01: score the same two routing approaches three ways.
 *
 * Counts come from the held-out results on /projects/transfer-assistant:
 * 250 referrals; rules answered 183 (all correct) and declined 67;
 * the tree answered all 250 and got 244 right.
 */

const TOTAL = 250;

const approaches = [
  { name: "Rules", right: 183, wrong: 0, declined: 67 },
  { name: "Decision tree", right: 244, wrong: 6, declined: 0 },
] as const;

type Approach = (typeof approaches)[number];

const lenses = [
  {
    id: "accuracy",
    label: "Every referral counts",
    question: "Out of all 250 referrals, how many routes were correct?",
    value: (a: Approach) => `${((a.right / TOTAL) * 100).toFixed(1)}%`,
    detail: (a: Approach) => `${a.right} of ${TOTAL} correct`,
    focus: "right" as const,
    takeaway:
      "Standard accuracy. A declined referral counts as a miss, so the tree looks far stronger.",
  },
  {
    id: "answered",
    label: "Only when it answers",
    question: "When it did suggest a route, how often was it right?",
    value: (a: Approach) =>
      `${((a.right / (a.right + a.wrong)) * 100).toFixed(1)}%`,
    detail: (a: Approach) => `${a.right} of ${a.right + a.wrong} answered`,
    focus: "answered" as const,
    takeaway:
      "Set the declined referrals aside and the rules never suggested a wrong unit.",
  },
  {
    id: "wrong",
    label: "Wrong routes given",
    question: "How many times did it confidently suggest the wrong unit?",
    value: (a: Approach) => String(a.wrong),
    detail: (a: Approach) =>
      a.wrong === 0 ? "none" : `${a.wrong} wrong, including 1 ICU false positive`,
    focus: "wrong" as const,
    takeaway:
      "The tree’s extra coverage is exactly where its errors live. The rules never guessed. The 67 referrals they couldn’t support went back to a person.",
  },
];

type Lens = (typeof lenses)[number];

function segmentOpacity(lens: Lens, segment: "right" | "wrong" | "declined") {
  if (lens.focus === "answered") return segment === "declined" ? 0.25 : 1;
  return lens.focus === segment ? 1 : 0.3;
}

export function AbstentionScorer() {
  const [lensId, setLensId] = useState<string>(lenses[0].id);
  const lens = lenses.find((l) => l.id === lensId) ?? lenses[0];

  return (
    <figure className="my-10 rounded-sm border border-line p-5 sm:p-6">
      <figcaption className="text-sm font-medium text-ink">
        Score it yourself
        <span className="block font-normal text-ink-muted">
          Same 250 held-out referrals. Pick how a declined referral should count.
        </span>
      </figcaption>

      <div
        role="radiogroup"
        aria-label="Scoring method"
        className="mt-5 flex flex-wrap gap-2"
      >
        {lenses.map((l) => {
          const active = l.id === lens.id;
          return (
            <button
              key={l.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setLensId(l.id)}
              className={`rounded-sm border px-3 py-1.5 text-sm transition-colors ${
                active
                  ? "border-accent bg-accent text-ink-inverse"
                  : "border-line-strong text-ink-muted hover:border-accent hover:text-accent-ink"
              }`}
            >
              {l.label}
            </button>
          );
        })}
      </div>

      <p className="mt-5 text-sm text-ink-muted">{lens.question}</p>

      <div className="mt-4 space-y-5" aria-live="polite">
        {approaches.map((a) => (
          <div key={a.name}>
            <div className="flex items-end justify-between gap-4">
              <span>
                <span className="block text-sm font-medium text-ink">{a.name}</span>
                <span className="numeral block text-xs text-ink-subtle">
                  {lens.detail(a)}
                </span>
              </span>
              <span className="numeral text-2xl text-ink">{lens.value(a)}</span>
            </div>
            <div
              className="mt-2 flex h-3 w-full gap-px overflow-hidden rounded-sm"
              aria-hidden="true"
            >
              <span
                className="bg-accent transition-opacity"
                style={{
                  width: `${(a.right / TOTAL) * 100}%`,
                  opacity: segmentOpacity(lens, "right"),
                }}
              />
              {a.wrong > 0 && (
                <span
                  className="min-w-1 bg-ink transition-opacity"
                  style={{
                    width: `${(a.wrong / TOTAL) * 100}%`,
                    opacity: segmentOpacity(lens, "wrong"),
                  }}
                />
              )}
              {a.declined > 0 && (
                <span
                  className="bg-line-strong transition-opacity"
                  style={{
                    width: `${(a.declined / TOTAL) * 100}%`,
                    opacity: segmentOpacity(lens, "declined"),
                  }}
                />
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-subtle">
        <span className="flex items-center gap-1.5">
          <span className="inline-block size-2.5 rounded-[2px] bg-accent" /> Correct route
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block size-2.5 rounded-[2px] bg-ink" /> Wrong route
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block size-2.5 rounded-[2px] bg-line-strong" /> Declined,
          sent back to the coordinator
        </span>
      </div>

      <p className="mt-5 rounded-sm bg-accent-soft px-4 py-3 text-sm text-ink-muted">
        {lens.takeaway}
      </p>
    </figure>
  );
}
