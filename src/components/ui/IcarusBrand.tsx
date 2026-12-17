import Image from 'next/image';

/** The atlas's mark and name. The mark is the Quill Star's small cut, drawn by
 *  `pnpm brand:draw` (scripts/draw-brand.tsx): Icarus's fallen feather as the
 *  teller's pen, its nib a star. */
export function IcarusBrand({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={`icarus-brand inline-flex items-center font-display tracking-[0.34em] transition-colors duration-500 ${
        compact ? 'gap-2 text-xs text-aether/55' : 'gap-2.5 text-sm text-aether'
      }`}
    >
      <Image
        src="/brand/mark-small.svg"
        alt=""
        aria-hidden
        width={32}
        height={32}
        priority
        loading="eager"
        className={`${compact ? 'h-7 w-7' : 'h-8 w-8'} object-contain drop-shadow-[0_0_8px_rgba(192,132,252,0.32)]`}
      />
      <span className="hidden sm:inline">
        ICARUS <span className="text-star-olympian">ATLAS</span>
      </span>
    </span>
  );
}
