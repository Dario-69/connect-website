import { notFound } from "next/navigation";

/** Toute adresse inconnue sous une langue mène à la 404 du site (avec en-tête et pied de page). */
export default function CatchAllPage() {
  notFound();
}
