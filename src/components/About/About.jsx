import { Check } from "lucide-react";
import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";
import Reveal from "../Reveal/Reveal";

function About() {
  const { eyebrow, title, description, image, highlights, stats } =
    siteConfig.about;

  return (
    <section id="nosotros" className="scroll-mt-[70px] bg-paper py-24">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-teal-deep">
              <span aria-hidden="true" className="h-px w-10 bg-teal-deep" />
              {eyebrow}
            </p>
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-ink md:text-5xl">
              {title}
            </h2>
            <p className="mt-5 text-lg text-ink/70">{description}</p>

            <ul className="mt-8 space-y-4">
              {highlights.map((text) => (
                <li key={text} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-navy">
                    <Check aria-hidden="true" className="h-4 w-4 text-teal-light" />
                  </span>
                  <span className="text-ink/85">{text}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border border-primary"
              />
              <img
                src={image.src}
                alt={image.alt}
                width="1200"
                height="675"
                loading="lazy"
                className="relative w-full rounded-2xl object-cover shadow-xl"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-px border-y border-ink/15 bg-navy/15 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 100} className="h-full">
              <div className="h-full bg-paper px-4 py-10 text-center">
                <p className="font-display text-5xl text-teal-deep">{stat.value}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.14em] text-ink/70">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default About;
