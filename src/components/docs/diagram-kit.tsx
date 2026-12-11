import type { LucideIcon } from 'lucide-react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';

export type DiagramTone = 'slate' | 'sky' | 'emerald' | 'amber' | 'purple' | 'rose';

const toneClasses: Record<DiagramTone, string> = {
  slate: 'border-slate-500/30 bg-slate-500/5',
  sky: 'border-sky-500/40 bg-sky-500/5',
  emerald: 'border-emerald-500/40 bg-emerald-500/5',
  amber: 'border-amber-500/40 bg-amber-500/5',
  purple: 'border-purple-500/40 bg-purple-500/5',
  rose: 'border-rose-500/40 bg-rose-500/5',
};

export function Figure({
  title,
  caption,
  children,
  className,
}: {
  title?: string;
  caption?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        'not-prose my-8 overflow-hidden rounded-2xl border border-fd-border bg-fd-card',
        className,
      )}
    >
      {(title || caption) && (
        <figcaption className="border-b border-fd-border bg-fd-secondary px-4 py-3 sm:px-5">
          {title && (
            <p className="text-sm font-semibold text-fd-foreground">{title}</p>
          )}
          {caption && (
            <p className="mt-1 text-xs text-fd-muted-foreground">{caption}</p>
          )}
        </figcaption>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </figure>
  );
}

export function NodeBox({
  title,
  detail,
  tags,
  tone = 'slate',
  icon: Icon,
  className,
}: {
  title: string;
  detail?: string;
  tags?: string[];
  tone?: DiagramTone;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex h-full flex-col rounded-xl border px-3.5 py-3',
        toneClasses[tone],
        className,
      )}
    >
      <div className="flex items-start gap-2">
        {Icon && <Icon className="mt-0.5 size-4 shrink-0 text-fd-muted-foreground" />}
        <p className="text-sm font-semibold leading-snug text-fd-foreground">
          {title}
        </p>
      </div>
      {detail && (
        <p className="mt-1 text-xs leading-relaxed text-fd-muted-foreground">
          {detail}
        </p>
      )}
      {tags && tags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-fd-border bg-fd-card px-1.5 py-0.5 font-mono text-[10px] text-fd-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function VArrow({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center py-1 text-fd-muted-foreground">
      <ArrowDown className="size-4" />
      {label && <span className="mt-0.5 text-[10px]">{label}</span>}
    </div>
  );
}

function HArrow({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center px-1 py-1 text-fd-muted-foreground">
      <ArrowDown className="size-4 sm:hidden" />
      <ArrowRight className="hidden sm:block size-4" />
      {label && <span className="mt-0.5 text-[10px]">{label}</span>}
    </div>
  );
}

export type FlowStep = {
  title: string;
  detail?: string;
  tags?: string[];
  tone?: DiagramTone;
  icon?: LucideIcon;
};

export function Flow({
  steps,
  horizontal = false,
  className,
}: {
  steps: FlowStep[];
  horizontal?: boolean;
  className?: string;
}) {
  if (horizontal) {
    return (
      <div className={cn('flex flex-col gap-1 sm:flex-row sm:items-stretch', className)}>
        {steps.map((step, index) => (
          <div key={`${step.title}-${index}`} className="flex flex-1 flex-col sm:flex-row sm:items-center">
            <NodeBox {...step} className="flex-1" />
            {index < steps.length - 1 && <HArrow />}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col', className)}>
      {steps.map((step, index) => (
        <div key={`${step.title}-${index}`} className="flex flex-col">
          <NodeBox {...step} />
          {index < steps.length - 1 && <VArrow />}
        </div>
      ))}
    </div>
  );
}

export type Layer = {
  level: string;
  title: string;
  description: string;
  tags: string[];
  tone: DiagramTone;
  icon?: LucideIcon;
};

const layerAccent: Record<DiagramTone, string> = {
  slate: 'border-slate-500/50',
  sky: 'border-sky-500/50',
  emerald: 'border-emerald-500/50',
  amber: 'border-amber-500/50',
  purple: 'border-purple-500/50',
  rose: 'border-rose-500/50',
};

export function LayerStack({ layers }: { layers: Layer[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-fd-border">
      {layers.map((layer, index) => {
        const Icon = layer.icon;
        return (
          <div
            key={layer.level}
            className={cn(
              'flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:gap-4',
              index > 0 && 'border-t border-fd-border',
              'border-l-2',
              layerAccent[layer.tone],
            )}
          >
            <div className="flex items-center gap-2.5 sm:w-44 sm:shrink-0">
              {Icon && (
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-fd-border bg-fd-secondary text-fd-muted-foreground">
                  <Icon className="size-4" />
                </span>
              )}
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-fd-muted-foreground">
                  {layer.level}
                </span>
                <span className="block text-sm font-semibold text-fd-foreground">
                  {layer.title}
                </span>
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs leading-relaxed text-fd-muted-foreground">
                {layer.description}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {layer.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-fd-border bg-fd-secondary px-1.5 py-0.5 font-mono text-[10px] text-fd-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function MiniLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-fd-border bg-fd-card px-1.5 py-0.5 font-mono text-[10px] text-fd-muted-foreground">
      {children}
    </span>
  );
}
