import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";
import Reveal from "../Reveal/Reveal";

function Hero() {
  const { title, subtitle, primaryCta, secondaryCta, image } = siteConfig.hero;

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
        className="absolute inset-0 -z-20 bg-linear-to-b from-navy/0 from-28% via-navy/80 via-42% to-navy md:hidden"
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

      <Container className="pb-24 pt-32 md:py-40 [@media(max-height:520px)]:py-24!">
        <Reveal animate>
          <div className="max-w-xl lg:max-w-2xl [@media(max-height:520px)]:max-w-md!">
            <h1 className="text-balance font-display text-4xl font-medium leading-[1.08] tracking-tight text-white [text-shadow:0_2px_16px_rgb(0_0_0/0.35)] sm:text-5xl lg:text-6xl [@media(max-height:520px)]:text-4xl!">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-base text-white/90 md:mt-6 md:text-xl [@media(max-height:520px)]:hidden">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4 md:mt-10">
              <a
                href={primaryCta.href}
                className="rounded-full bg-accent px-8 py-3.5 text-center text-sm font-semibold text-ink transition-colors hover:bg-accent-dark sm:py-4"
              >
                {primaryCta.label}
              </a>
              <a
                href={secondaryCta.href}
                className="rounded-full border border-white/40 px-8 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-white hover:text-ink sm:py-4"
              >
                {secondaryCta.label}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default Hero;