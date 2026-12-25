import { useState } from 'react';
import { ArrowUpRight, Eye } from 'lucide-react';
import { SafeImage } from './SafeImage.tsx';
import type { ShowcaseProject } from '../lib/types.ts';

interface WorkSectionProps {
  projects: ShowcaseProject[];
  onOpenVelocityDemo: () => void;
  standalone?: boolean;
}

const FILTERS = ['All', 'Concept Demo', 'Web Application', 'Service Website'] as const;

export function WorkSection({
  projects,
  onOpenVelocityDemo,
  standalone = false,
}: WorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>('All');

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="work"
      className={
        standalone
          ? 'pt-28 pb-20 sm:pt-32 sm:pb-24 bg-white'
          : 'py-20 sm:py-24 bg-white border-y border-slate-200'
      }
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0046ad] mb-3 tracking-wide">
              Selected work &amp; blueprints
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#07152e] tracking-tight">
              Transparent examples of our layout and engineering approach.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Every project below is accurately labeled as a concept demonstration,
              included platform module, or design blueprint—never misrepresented as a
              third-party client case study.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-slate-100 border border-slate-200 self-start lg:self-auto"
          >
            {FILTERS.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#07152e] shadow-xs border border-slate-200'
                      : 'text-slate-600 hover:text-[#07152e]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="flex flex-col rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative h-56 overflow-hidden bg-[#07152e]">
                <SafeImage
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  fallbackTitle={project.title}
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-slate-500 mb-2">
                  <span>{project.category}</span>
                </p>

                <h3 className="font-display font-bold text-xl text-[#07152e] tracking-tight mb-2">
                  {project.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {project.summary}
                </p>

                <ul className="space-y-1.5 text-xs text-slate-700 mb-5 flex-1">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="text-[#f46a00] font-bold" aria-hidden="true">
                        ·
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-xs text-slate-500 pt-4 border-t border-slate-200 mb-4">
                  {project.disclosure}
                </p>

                <div className="flex flex-wrap items-center gap-3 mt-auto">
                  {project.hasInteractivePreview && (
                    <button
                      type="button"
                      onClick={onOpenVelocityDemo}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#07152e] hover:bg-[#0046ad] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      Preview Concept
                    </button>
                  )}
                  {project.externalUrl && (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-slate-300 text-slate-800 hover:border-[#0046ad] hover:text-[#0046ad] text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      Open External Demo
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
