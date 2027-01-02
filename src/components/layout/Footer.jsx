const CV_URL = "/curriculum-portfolio.pdf";

// Subrayado que se completa de izquierda a derecha, como el del navbar
const LINK =
  "relative block after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none";

// Con fullScreen ocupa toda la pantalla y el contacto aparece mientras se va lo anterior
function Footer({ fullScreen = false }) {
  const items = [
    { nombre: "E-mail", href: "mailto:angelamontesinosmvz@gmail.com" },
    {
      nombre: "Linkedin",
      href: "https://www.linkedin.com/in/angelamontesinos/",
      nuevaPestana: true,
    },
    { nombre: "CV", href: CV_URL, nuevaPestana: true },
  ];

  return (
    <footer
      id="contacto"
      className={`flex items-center justify-center overflow-x-clip px-4 text-black ${fullScreen ? "pie min-h-[60dvh] py-16" : "py-12"}`}
    >
      <div
        className={`flex flex-col items-center gap-8 text-center md:gap-10 ${fullScreen ? "asomar" : ""}`}
      >
        <p
          className={`leading-none tracking-[-0.095em] font-medium ${fullScreen ? "text-6xl md:text-7xl 2xl:text-9xl" : "text-5xl"}`}
        >
          Contáctame
        </p>
        <ul className="flex flex-row items-center gap-6 text-xl tracking-[-0.095em] md:text-lg">
          {items.map(({ nombre, href, nuevaPestana }) => (
            <li key={nombre} className="py-1 rounded-full px-5 shadow-[0_0_15px_rgb(0_0_0/0.15)]">
              <a
                href={href}
                target={nuevaPestana ? "_blank" : undefined}
                rel={nuevaPestana ? "noopener noreferrer" : undefined}
                className={LINK}
              >
                {nombre}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
