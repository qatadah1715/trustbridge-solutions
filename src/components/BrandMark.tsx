import { SafeImage } from './SafeImage.tsx';

interface BrandMarkProps {
  inverted?: boolean;
  compact?: boolean;
}

export function BrandMark({ inverted = false, compact = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className={`inline-flex items-center justify-center rounded-lg overflow-hidden shrink-0 ${
          compact ? 'w-9 h-9' : 'w-10 h-10'
        } ${inverted ? 'bg-white p-0.5 shadow-sm' : 'bg-white border border-slate-200 p-0.5'}`}
      >
        <SafeImage
          src="/assets/aistudio/TrustBridge_Solutions_Logo__1__04873abc.png"
          alt="TrustBridge Solutions logo"
          loading="eager"
          fallbackTitle="TB"
          className="w-full h-full object-contain"
        />
      </span>
      <span
        className={`font-display font-extrabold tracking-tight text-lg whitespace-nowrap shrink-0 ${
          inverted ? 'text-white' : 'text-[#07152e]'
        }`}
      >
        Trust<span className={inverted ? 'text-[#ff9c1a]' : 'text-[#f46a00]'}>Bridge</span>
      </span>
    </span>
  );
}
