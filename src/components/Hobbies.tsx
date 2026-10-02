import Image from "next/image";
import { hobbies } from "@/lib/data";

export default function Hobbies() {
  return (
    <section id="hobbies" className="mx-auto max-w-5xl px-6 py-20 border-t border-border text-center">
      <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight mb-2">
        {hobbies.title}
      </h2>
      <p className="font-mono-data text-xs text-data mb-4">{hobbies.label}</p>
      <p className="text-text-muted max-w-xl mx-auto mb-10 leading-relaxed">{hobbies.blurb}</p>

      <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {hobbies.photos.map((p) => (
          <li
            key={p.src}
            className="relative aspect-[4/5] overflow-hidden rounded-md border border-border bg-surface group"
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(min-width: 1024px) 320px, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </li>
        ))}
      </ul>

      <a
        href={hobbies.portfolioUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center rounded-md bg-accent text-bg px-5 py-2.5 text-sm font-medium hover:brightness-110 transition mt-10"
      >
        View full photography portfolio
      </a>
    </section>
  );
}
