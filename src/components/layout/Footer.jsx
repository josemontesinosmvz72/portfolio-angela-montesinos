const CV_URL = "/curriculum-portfolio.pdf";

// Subrayado que se completa de izquierda a derecha, como el del navbar
const LINK =
  "relative block after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none";

function Footer() {
  return (
    <footer id="contacto" className="bg-amarillo text-black">
      <div className="flex flex-col items-center mx-auto max-w-screen-2xl justify-center gap-32 px-4 py-12 md:justify-start md:px-36 md:py-18 md:flex-row">
        <p className="text-5xl tracking-tighter">Contact me</p>
        <ul className="flex flex-col items-start gap-2 text-2xl tracking-tighter">
          <li>
            <a href="mailto:angelamontesinosmvz@gmail.com" className={LINK}>
              angelamontesinosmvz@gmail.com
            </a>
          </li>
          <li>
            <a
              className={LINK}
              href="https://www.linkedin.com/in/angelamontesinos/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Linkedin
            </a>
          </li>
          <li>
            <a href={CV_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
              CV
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
