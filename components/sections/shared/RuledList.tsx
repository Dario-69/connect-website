import { cn } from "@/lib/utils";

type RuledListProps = {
  items: [string, string][];
  numbered?: boolean;
  /** Premier numéro affiché */
  start?: number;
  className?: string;
  /** Couleur des pastilles numérotées, ex. `bg-white` sur fond jaune */
  badge?: string;
};

/** Liste aérée : titre fort + texte, sans filets. Centrée sur mobile. */
export function RuledList({
  items,
  numbered = false,
  start = 1,
  className,
  badge = "bg-yellow",
}: RuledListProps) {
  return (
    <ol
      data-anim="stagger"
      className={cn("space-y-12 lg:space-y-14", className)}
    >
      {items.map(([title, text], index) => (
        <li
          key={title}
          className={cn(
            "max-lg:text-center",
            numbered && "lg:grid lg:grid-cols-[4rem_1fr] lg:gap-6",
          )}
        >
          {numbered ? (
            <span
              className={cn(
                "display mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full text-3xl text-ink lg:mb-0",
                badge,
              )}
              aria-hidden
            >
              {start + index}
            </span>
          ) : null}
          <div>
            <h3 className="display text-3xl text-ink sm:text-4xl">{title}</h3>
            <p className="mx-auto mt-3 max-w-lg text-lg leading-relaxed text-ink/80 lg:mx-0">
              {text}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
