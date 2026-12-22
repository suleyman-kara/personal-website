'use client';

import { rv } from '@/motion';

export function SectionHeader({
  eyebrow,
  title,
  desc,
  as: Heading = 'h2',
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  as?: 'h1' | 'h2';
}) {
  // A page title is on screen from the start, so it animates in with CSS alone instead of
  // waiting for the scroll reveal to be set up by JavaScript.
  const enter = Heading === 'h1' ? {} : rv;
  return (
    <div {...enter} className={`max-w-2xl mb-12 ${Heading === 'h1' ? 'hero-in' : ''}`}>
      <div className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent mb-3">{eyebrow}</div>
      <Heading className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">{title}</Heading>
      {desc && <p className="mt-4 text-lg text-muted leading-relaxed">{desc}</p>}
    </div>
  );
}
