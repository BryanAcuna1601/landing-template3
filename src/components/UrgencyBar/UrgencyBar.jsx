import { Phone } from "lucide-react";
import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";

function UrgencyBar() {
  const { title, text, cta } = siteConfig.urgency;

  return (
    <section aria-label="Urgencias" className="bg-accent text-ink">
      <Container className="flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
        <p className="text-lg">
          <strong className="font-semibold">{title}</strong> {text}
        </p>
        <a
          href={`tel:+${siteConfig.whatsapp.phone}`}
          className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
        >
          <Phone aria-hidden="true" className="h-4 w-4" />
          {cta}
        </a>
      </Container>
    </section>
  );
}

export default UrgencyBar;
