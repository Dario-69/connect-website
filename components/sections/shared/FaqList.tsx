import { PlusIcon } from "@/components/icons/LineIcons";
import { cn } from "@/lib/utils";

/** Questions dépliables, en blocs doux, sans filets. */
export function FaqList({
  items,
  tone = "bg-cream",
}: {
  items: [string, string][];
  tone?: string;
}) {
  return (
    <div data-anim="stagger" className="space-y-3">
      {items.map(([question, answer]) => (
        <details
          key={question}
          className={cn(
            "group rounded-3xl px-6 transition-colors sm:px-8",
            tone,
          )}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium text-ink sm:text-xl [&::-webkit-details-marker]:hidden">
            {question}
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-45 group-open:bg-yellow">
              <PlusIcon className="h-5 w-5" />
            </span>
          </summary>
          <p className="pb-7 pr-12 text-lg leading-relaxed text-ink/75">
            {answer}
          </p>
        </details>
      ))}
    </div>
  );
}
