import Reveal from "../Reveal/Reveal";

function SectionHeading({ title, subtitle, tone = "light" }) {
  const dark = tone === "dark";

  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center">
      <span aria-hidden="true" className="mx-auto mb-6 block h-px w-12 bg-primary" />
      <h2
        className={`font-display text-4xl font-medium tracking-tight md:text-5xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg ${dark ? "text-white/70" : "text-ink/70"}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

export default SectionHeading;
