import { Star } from "lucide-react";

function TestimonialCard({ quote, name, role, rating, avatar }) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

  return (
    <figure className="flex h-full flex-col rounded-2xl border border-navy/10 border-t-4 border-t-primary bg-paper p-8">
      <div className="flex gap-1">
        <span className="sr-only">{`${rating} de 5 estrellas`}</span>
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} aria-hidden="true" className="h-4 w-4 fill-accent text-accent" />
        ))}
      </div>

      <blockquote className="mt-5 flex-1 font-display text-xl leading-snug text-ink">
        “{quote}”
      </blockquote>

      <figcaption className="mt-8 flex items-center gap-3">
        {avatar ? (
          <img
            src={avatar}
            alt=""
            width="200"
            height="200"
            loading="lazy"
            className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-primary/50"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-teal-light"
          >
            {initials}
          </span>
        )}
        <div>
          <p className="font-semibold text-ink">{name}</p>
          <p className="text-sm text-ink/60">{role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export default TestimonialCard;
