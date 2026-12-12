import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";
import Reveal from "../Reveal/Reveal";
import SectionHeading from "../SectionHeading/SectionHeading";

function FAQ() {
  const { title, subtitle, items } = siteConfig.faq;
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="scroll-mt-[70px] bg-paper py-24">
      <Container>
        <SectionHeading title={title} subtitle={subtitle} />

        <Reveal>
          <div className="mx-auto max-w-3xl border-t border-ink/15">
            {items.map((item, index) => {
              const isOpen = openIndex === index;
              const buttonId = `faq-btn-${index}`;
              const panelId = `faq-panel-${index}`;

              return (
                <div
                  key={item.question}
                  className="border-b border-ink/15"
                >
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left font-display text-xl text-ink"
                  >
                    {item.question}
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-teal-deep transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <section
                    id={panelId}
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    className={`grid transition-all duration-300 ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-10 text-ink/70">{item.answer}</p>
                    </div>
                  </section>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default FAQ;