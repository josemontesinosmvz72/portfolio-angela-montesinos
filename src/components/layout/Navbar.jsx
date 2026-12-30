import { useEffect, useRef, useState } from "react";
import useBackgroundTone from "../../lib/useBackgroundTone";

const sections = [
  { id: "inicio", label: "Inicio" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "proyectos", label: "Proyectos" },
  { id: "personal", label: "Personal", href: "#/personal" },
  { id: "contacto", label: "Contacto" },
];

function useActiveSection(pageSection) {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    // Fuera de la portada no hay secciones que observar
    if (pageSection) return;
    // Activa la sección que cruza el centro de la pantalla
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [pageSection]);

  return pageSection ?? active;
}

function Navbar({ pageSection }) {
  const header = useRef(null);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(pageSection);
  const activeLabel = sections.find(({ id }) => id === active).label;
  // Negro, y blanco solo mientras pasa por encima de un fondo oscuro.
  // El menú abierto en móvil lleva fondo amarillo, así que ahí siempre es negro
  const tone = `text-black transition-colors duration-200 ${open ? "md:data-oscuro:text-white" : "data-oscuro:text-white"}`;

  useBackgroundTone(header);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      ref={header}
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 uppercase ${open ? "max-md:bg-amarillo" : ""}`}
    >
      <nav aria-label="Principal" className="px-4 md:pr-2 md:pl-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Nombre en escalón, como el titular de la portada; se estira con el ratón */}
          <a
            href="#inicio"
            data-tono=""
            className={`pointer-events-auto shrink-0 rounded-sm text-[1.66em] leading-none tracking-[-0.095em] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current font-bold lg:ml-4 ${tone}`}
            onClick={() => setOpen(false)}
          >
            Ángela Montesinos
          </a>

          <span
            aria-hidden="true"
            data-tono=""
            className={`ml-auto hidden text-base font-medium tracking-tight sm:max-md:block ${tone}`}
          >
            {activeLabel}
          </span>

          <button
            type="button"
            data-tono=""
            className={`pointer-events-auto -mr-2 flex size-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-current md:hidden ${tone}`}
            aria-expanded={open}
            aria-controls="menu-principal"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen(!open)}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path
                d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
              />
            </svg>
          </button>

          <ul className="hidden gap-2 md:flex lg:gap-3">
            {sections.map(({ id, label, href = `#${id}` }) => (
              <li key={id}>
                <a
                  href={href}
                  aria-current={active === id ? "location" : undefined}
                  data-tono=""
                  className={`pointer-events-auto relative block rounded-full px-3 py-2 font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-[current]:after:scale-x-100 motion-reduce:after:transition-none lg:px-3 lg:after:inset-x-5 ${tone}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ul
          id="menu-principal"
          className={`pointer-events-auto max-h-[calc(100dvh-4rem)] overflow-y-auto pb-4 md:hidden ${open ? "block" : "hidden"}`}
        >
          {sections.map(({ id, label, href = `#${id}` }) => (
            <li key={id}>
              <a
                href={href}
                aria-current={active === id ? "location" : undefined}
                className="block rounded-2xl px-4 py-3 text-2xl font-medium tracking-tight text-black decoration-2 underline-offset-8 focus-visible:outline-2 focus-visible:outline-current aria-[current]:underline"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
