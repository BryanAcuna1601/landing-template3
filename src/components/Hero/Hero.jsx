import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";
import Reveal from "../Reveal/Reveal";

function Hero() {
  const { eyebrow, title, subtitle, primaryCta, secondaryCta, image, stats } =
    siteConfig.hero;

  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-navy md:items-center"
    >
      <img
        src={image.src}
        alt={image.alt}
        width="1920"
        height="1080"
        fetchPriority="high"
        className="absolute inset-0 -z-30 h-full w-full object-cover object-[70%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-linear-to-b from-navy/0 from-30% via-navy/85 via-55% to-navy md:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 hidden bg-linear-to-r from-navy/95 via-navy/70 to-navy/20 md:block"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-navy/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-navy to-transparent"
      />

      <Container className="pb-24 pt-32 md:py-40">
        <Reveal>
          <div className="max-w-3xl">
            {eyebrow && (
              <span className="hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-light sm:inline-flex">
                <span aria-hidden="true" className="h-px w-10 bg-teal-light" />
                {eyebrow}
              </span>
            )}

            <h1 className="mt-0 text-balance font-display text-4xl font-medium leading-[1.08] tracking-tight text-white sm:mt-5 sm:text-6xl md:mt-6 lg:text-7xl">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-base text-white/90 md:mt-6 md:text-xl">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4 md:mt-10">
              <a
                href={primaryCta.href}
                className="rounded-lg bg-accent px-8 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-accent-dark sm:py-4"
              >
                {primaryCta.label}
              </a>
              <a
                href={secondaryCta.href}
                className="rounded-lg border border-white/40 px-8 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-ink sm:py-4"
              >
                {secondaryCta.label}
              </a>
            </div>

            {stats?.length > 0 && (
              <dl className="mt-14 hidden max-w-xl grid-cols-3 gap-4 border-t border-white/15 pt-6 sm:grid">
                {stats.map(({ value, label }) => (
                  <div key={label}>
                    <dt className="font-display text-3xl text-teal-light sm:text-4xl">
                      {value}
                    </dt>
                    <dd className="mt-1 text-xs text-white/70 sm:text-sm">{label}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default Hero;