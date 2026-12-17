"use client";

import { useState } from "react";
import { HELP_EMAIL } from "@/lib/constants";

type CityFormProps = {
  label: string;
  placeholder: string;
  button: string;
  /** Sujet et corps de l'email, avec `{city}` à remplacer */
  subject: string;
  body: string;
};

/** Pas de serveur : le formulaire ouvre un email prêt à envoyer. */
export function CityForm({
  label,
  placeholder,
  button,
  subject,
  body,
}: CityFormProps) {
  const [city, setCity] = useState("");

  return (
    <form
      className="mx-auto flex w-full max-w-xl flex-col gap-3 sm:flex-row lg:mx-0"
      onSubmit={(event) => {
        event.preventDefault();
        const name = city.trim();
        if (!name) return;
        const params = `subject=${encodeURIComponent(subject.replace("{city}", name))}&body=${encodeURIComponent(body.replace("{city}", name))}`;
        window.location.href = `mailto:${HELP_EMAIL}?${params}`;
      }}
    >
      <label htmlFor="city" className="sr-only">
        {label}
      </label>
      <input
        id="city"
        name="city"
        required
        value={city}
        onChange={(event) => setCity(event.target.value)}
        placeholder={placeholder}
        autoComplete="address-level2"
        className="h-14 w-full rounded-full bg-white sm:w-auto sm:flex-1 px-6 text-lg text-ink placeholder:text-ink/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
      />
      <button
        type="submit"
        className="h-14 rounded-full bg-ink px-7 font-medium text-white transition-colors hover:bg-white hover:text-ink"
      >
        {button}
      </button>
    </form>
  );
}
