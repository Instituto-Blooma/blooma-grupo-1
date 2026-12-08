import { cn } from '@/lib/utils';

export const PRODUCT_NAME = 'IstmoMed';

type MedBridgeWordmarkProps = {
  className?: string;
  compact?: boolean;
  /** Height class for the symbol; defaults to the header (compact) or login size. */
  sizeClassName?: string;
  /** Text size class for the name; defaults to match the compact or login size. */
  textSizeClassName?: string;
};

/**
 * IstmoMed logo: the cross symbol from the brand manual plus the name, "Istmo" in bold and "Med"
 * in light weight (Lexend). The symbol's light artwork shows on light backgrounds and the dark
 * artwork on dark mode and high contrast (see `.mb-logo-*` in index.css); the name follows the
 * theme colors.
 */
export function MedBridgeWordmark({
  className,
  compact = false,
  sizeClassName,
  textSizeClassName,
}: MedBridgeWordmarkProps) {
  const size = sizeClassName ?? (compact ? 'h-7' : 'h-10');
  const textSize = textSizeClassName ?? (compact ? 'text-2xl' : 'text-4xl');
  return (
    <span
      className={cn('inline-flex select-none items-center gap-2', className)}
      role="img"
      aria-label={PRODUCT_NAME}
    >
      <img
        src="/marca/medbridge-simbolo-claro.png"
        alt=""
        className={cn('mb-logo-claro w-auto', size)}
        draggable={false}
      />
      <img
        src="/marca/medbridge-simbolo-escuro.png"
        alt=""
        className={cn('mb-logo-escuro w-auto', size)}
        draggable={false}
      />
      <span className={cn('leading-none tracking-tight', textSize)} aria-hidden="true">
        <span className="font-bold text-foreground">Istmo</span>
        <span className="font-light text-primary">Med</span>
      </span>
    </span>
  );
}
