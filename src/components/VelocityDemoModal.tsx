import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { SafeImage } from './SafeImage.tsx';

interface VelocityDemoModalProps {
  open: boolean;
  onClose: () => void;
  externalUrl?: string;
}

export function VelocityDemoModal({
  open,
  onClose,
  externalUrl,
}: VelocityDemoModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="velocity-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#090d14] text-slate-100 border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-[#090d14]/95 backdrop-blur-md border-b border-white/10">
          <div>
            <p className="text-xs text-slate-400">
              Self-initiated concept demonstration · Not a commissioned client site
            </p>
            <h2
              id="velocity-modal-title"
              className="font-display font-bold text-lg text-white"
            >
              VÉLOCITY Auto Studio
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close concept preview"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative h-64 sm:h-80 overflow-hidden">
          <SafeImage
            src="/src/assets/images/demo_velocity_auto_1798179153107.jpg"
            alt="Luxury graphite coupe inside a minimalist detailing studio"
            className="w-full h-full object-cover"
            fallbackTitle="VÉLOCITY Auto Studio"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090d14] via-[#090d14]/45 to-transparent" />
          <div className="absolute bottom-6 inset-x-6 sm:inset-x-8">
            <p className="text-xs font-medium text-[#ff9c1a] mb-2">
              Automotive detailing website concept
            </p>
            <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight">
              Make every drive feel new.
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
            This layout demonstrates how a service business can structure high-contrast
            hero photography, clear service tiers, a four-step customer workflow, and a
            straightforward booking enquiry form. Sample pricing and review slots are
            marked as illustrative concept content.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                index: '01',
                title: 'Signature Detail',
                copy: 'Deep interior and exterior refresh with careful finishing touches.',
                price: 'Example $89',
              },
              {
                index: '02',
                title: 'Paint Correction',
                copy: 'Refines paintwork and reduces light swirl marks and surface haze.',
                price: 'Example $249',
              },
              {
                index: '03',
                title: 'Ceramic Coating',
                copy: 'Gloss-enhancing protective layer designed for easier maintenance.',
                price: 'Example $399',
              },
            ].map((item) => (
              <div
                key={item.index}
                className="rounded-xl p-5 bg-white/[0.04] border border-white/10"
              >
                <p className="text-xs font-mono text-[#ff9c1a] mb-2 tabular-nums">
                  {item.index}
                </p>
                <h4 className="font-display font-semibold text-base text-white mb-1.5">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed mb-3">
                  {item.copy}
                </p>
                <p className="text-sm font-mono font-medium text-white tabular-nums">
                  {item.price}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
            <p className="text-xs text-slate-400">
              All external demonstration links open in a new tab.
            </p>
            <div className="flex items-center gap-3">
              {externalUrl && (
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Open Live Demo
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 text-sm font-medium cursor-pointer transition-colors"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
