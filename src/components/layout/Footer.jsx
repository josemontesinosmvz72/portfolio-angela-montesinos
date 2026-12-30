const CV_URL = "/curriculum-portfolio.pdf";

function Footer() {
  return (
    <footer className="bg-amarillo text-black">
      <div className="flex flex-col items-center mx-auto max-w-screen-2xl justify-center gap-32 px-4 py-12 md:justify-start md:px-36 md:py-18 md:flex-row">
        <p className="text-5xl tracking-tighter">Contact me</p>
        <ul className="flex flex-col items-start gap-2 text-2xl tracking-tighter underline">
          <li>
            <a href="mailto:angelamontesinosmvz@gmail.com">angelamontesinosmvz@gmail.com</a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/angelamontesinos/" target="_blank" rel="noopener noreferrer"
            >
              Linkedin
            </a>
          </li>
          <li>
            <a href={CV_URL} target="_blank" rel="noopener noreferrer">
              CV
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
