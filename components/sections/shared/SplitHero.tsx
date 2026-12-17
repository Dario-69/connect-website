import Image from "next/image";
import type { ReactNode } from "react";
import { SplitWords } from "@/components/motion/SplitWords";
import { cn } from "@/lib/utils";

type SplitHeroProps = {
  title: string;
  children?: ReactNode;
  /** Classe de fond de l'aplat, ex. `bg-blue` */
  tone: string;
  image: string;
  imagePosition?: string;
  /** À élargir pour une photo paysage, qui remplit le cadre par la hauteur. */
  sizes?: string;
};

/** En-tête de page : aplat de couleur + vraie photo, comme l'accueil. Centré sur mobile. */
export function SplitHero({
  title,
  children,
  tone,
  image,
  imagePosition = "object-center",
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: SplitHeroProps) {
  return (
    <section className="grid lg:min-h-[calc(100svh-72px)] lg:grid-cols-2">
      <div
        className={cn(
          "flex flex-col justify-center px-[clamp(1.5rem,6vw,5.5rem)] py-24 max-lg:items-center max-lg:text-center lg:py-28",
          tone,
        )}
      >
        <h1
          data-anim="words"
          className="display max-w-xl text-[clamp(3.25rem,6.4vw,6.5rem)] text-ink"
        >
          <SplitWords text={title} />
        </h1>
        {children ? (
          <div data-anim="up" data-delay="0.35">
            {children}
          </div>
        ) : null}
      </div>
      <div data-anim="image" className="relative min-h-[460px] overflow-hidden">
        <Image
          src={image}
          alt=""
          fill
          priority
          quality={90}
          sizes={sizes}
          className={cn("object-cover", imagePosition)}
        />
      </div>
    </section>
  );
}
