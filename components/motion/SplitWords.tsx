import { Fragment } from "react";

type SplitWordsProps = {
  /** Une chaîne, ou plusieurs lignes forcées. */
  text: string | string[];
};

/**
 * Découpe un titre en mots, chacun dans un masque, pour l'animation « mots qui montent ».
 * Les espaces insécables restent dans le mot (« libre ? » ne se coupe pas).
 * Rendu côté serveur : aucun changement du DOM au chargement.
 */
export function SplitWords({ text }: SplitWordsProps) {
  const lines = Array.isArray(text) ? text : [text];
  let index = 0;

  return (
    <>
      {lines.map((line, lineIndex) => (
        <Fragment key={lineIndex}>
          {lineIndex > 0 ? <br /> : null}
          {line.split(" ").filter(Boolean).map((word, wordIndex) => {
            const i = index++;
            return (
              <Fragment key={`${lineIndex}-${wordIndex}`}>
                {wordIndex > 0 ? " " : null}
                <span className="w">
                  <span style={{ ["--i" as string]: i }}>{word}</span>
                </span>
              </Fragment>
            );
          })}
        </Fragment>
      ))}
    </>
  );
}
