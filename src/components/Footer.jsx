import resumePdf from "../data/Amit_Upadhyay_MERNStackDeveloper.pdf";

export default function Footer() {
  return (
    <footer className="pt-[70px] pb-10">
      <div className="wrap flex flex-wrap justify-between gap-[30px]">
        <div>
          <a className="text-[22px] font-bold tracking-[-0.4px] text-red" href="#top">
            Amit Upadhyay.
          </a>
          <h3 className="mt-2 text-[24px] font-semibold leading-[1.3]">
            Building Reliable and
            <br />
            High-Performance Web Products
          </h3>
        </div>

        <div className="flex flex-col items-end gap-[25px] text-right max-[980px]:items-start max-[980px]:text-left">
          <div className="flex flex-wrap gap-[25px] text-[11px] font-medium uppercase tracking-[0.3px]">
            <a className="transition-colors hover:text-red" href="#top">
              About
            </a>
            <a className="transition-colors hover:text-red" href="#skills">
              Skills
            </a>
            <a className="transition-colors hover:text-red" href="#projects">
              Projects
            </a>
            <a
              className="transition-colors hover:text-red"
              href={resumePdf}
              target="_blank"
              rel="noopener"
            >
              Resume
            </a>
            <a className="transition-colors hover:text-red" href="mailto:amitupadhyay878@gmail.com">
              Contact
            </a>
          </div>

          <div className="socials flex gap-3">
            <a
              href="https://github.com/amitupadhyay878"
              target="_blank"
              rel="noopener"
              aria-label="GitHub"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#fff">
                <path d="M12 .7A11.5 11.5 0 0 0 8.4 23c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.6.1-3.1 0 0 1-.3 3.2 1.2a11.1 11.1 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.5.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.8 5.5-5.5 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .7z" />
              </svg>
            </a>

            <a
              href="https://linkedin.com/in/amitupadhyayreactjs"
              target="_blank"
              rel="noopener"
              aria-label="LinkedIn"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff">
                <path d="M5.3 7.8H1.1V21h4.2V7.8zM3.2 1.2A2.4 2.4 0 1 0 3.2 6a2.4 2.4 0 0 0 0-4.8zM21.8 13.4c0-4-2.1-5.9-5-5.9-2.3 0-3.4 1.3-4 2.2V7.8H8.6V21h4.2v-6.5c0-1.7.3-3.4 2.5-3.4 2.2 0 2.2 2 2.2 3.5V21h4.2l.1-7.6z" />
              </svg>
            </a>

            <a href="mailto:amitupadhyay878@gmail.com" aria-label="Email Amit">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
              >
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="M3 8l9 6 9-6" />
              </svg>
            </a>
          </div>

          <div className="text-[12px] text-muted">
            &copy; 2026 Amit Upadhyay. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
