import { useEffect, useRef, useState } from "react";
import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const { brand, nav, cta } = siteConfig;

  const closeMenu = () => setMenuOpen(false);
  const solid = scrolled || menuOpen;

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    const update = () => {
      setScrolled(window.scrollY > 24);

      const offset = window.innerHeight * 0.35;
      let current = sections[0]?.id ?? "";

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset) {
          current = section.id;
        }
      }

      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 h-[70px] text-white transition-colors duration-300 ${
        solid
          ? "border-b border-white/10 bg-navy/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <Container className="flex h-full items-center justify-between">
        <a
          href="#inicio"
          className="font-display text-2xl font-semibold tracking-tight"
        >
          {brand}
          <span className="text-accent">.</span>
        </a>

        <nav
          id="main-nav"
          aria-label="Navegación principal"
          className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-[70px] flex-col gap-5 border-b border-white/10 bg-navy p-6 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}
        >
          {nav.map((item) => {
            const isActive = item.href === `#${activeId}`;

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                aria-current={isActive ? "location" : undefined}
                className={`py-1 text-xs font-medium uppercase tracking-[0.16em] transition-colors md:border-b md:pb-1 ${
                  isActive
                    ? "text-teal-light md:border-teal-light"
                    : "text-white/80 hover:text-white md:border-transparent"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={cta.href}
            onClick={closeMenu}
            className="rounded-lg bg-accent px-5 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-accent-dark"
          >
            {cta.label}
          </a>
        </nav>

        <button
          type="button"
          className="text-2xl md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
        >
          <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
        </button>
      </Container>
    </header>
  );
}

export default Header;
