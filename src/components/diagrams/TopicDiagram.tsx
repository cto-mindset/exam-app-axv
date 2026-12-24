import type { ReactNode } from 'react';
import { BOB12_DIAGRAMS } from './Bob12Diagrams';
import { BOB34_DIAGRAMS } from './Bob34Diagrams';

export interface DiagramSpec {
  title: string;
  caption: string;
  render: () => ReactNode;
}

const ALL_DIAGRAMS: Record<string, DiagramSpec> = {
  ...BOB12_DIAGRAMS,
  ...BOB34_DIAGRAMS,
};

interface TopicDiagramProps {
  topic: string;
}

export function TopicDiagram({ topic }: TopicDiagramProps) {
  const diagram = ALL_DIAGRAMS[topic];
  if (!diagram) return null;

  return (
    <figure className="rounded-lg border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
          Vizual sxema · {topic}
        </span>
        <span className="text-xs font-medium text-[var(--text-secondary)]">
          {diagram.title}
        </span>
      </div>
      <div className="p-3 sm:p-4 bg-[var(--surface)] overflow-x-auto">
        <div className="min-w-[300px] w-full [&_svg]:block [&_svg]:h-auto [&_svg]:w-full">
          {diagram.render()}
        </div>
      </div>
      <figcaption className="border-t border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
        {diagram.caption}
      </figcaption>
    </figure>
  );
}
