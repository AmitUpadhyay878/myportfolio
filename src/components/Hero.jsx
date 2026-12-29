import { useState } from "react";
import Artwork from "./Artwork";
import { heroColumns } from "./data";
import resumePdf from "../data/Amit_Upadhyay_MERNStackDeveloper.pdf";

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="hero-bg" id="top">
      <div className="wrap">
        <nav className="relative flex min-h-[72px] items-center justify-between">
          <a className="text-[22px] font-bold tracking-[-0.4px] text-red" href="#top">
            Amit Upadhyay.
          </a>

          <div
            className={`flex items-center gap-[30px] text-[13px] font-semibold max-[980px]:hidden ${
              menuOpen
                ? "max-[980px]:absolute max-[980px]:inset-x-0 max-[980px]:top-[72px] max-[980px]:z-20 max-[980px]:flex max-[980px]:flex-col max-[980px]:items-start max-[980px]:gap-[18px] max-[980px]:border max-[980px]:border-line max-[980px]:bg-[#241414] max-[980px]:px-6 max-[980px]:py-[22px]"
                : ""
            }`}
          >
            <a className="transition-colors hover:text-red" href="#top" onClick={() => setMenuOpen(false)}>
              About
            </a>
            <a className="transition-colors hover:text-red" href="#skills" onClick={() => setMenuOpen(false)}>
              Skills
            </a>
            <a className="transition-colors hover:text-red" href="#projects" onClick={() => setMenuOpen(false)}>
              Projects
            </a>
            <a className="transition-colors hover:text-red" href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </div>

          <div className="flex items-center gap-[10px]">
            <a
              className="btn btn-secondary max-[980px]:hidden"
              href={resumePdf}
              target="_blank"
              rel="noopener"
            >
              Resume
            </a>
            <a className="btn btn-primary max-[980px]:hidden" href="mailto:amitupadhyay878@gmail.com">
              Hire Me
            </a>

            <button
              className="hidden p-[6px] text-text max-[980px]:block"
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </nav>

        <main className="grid min-h-[560px] grid-cols-[1.05fr_1fr] items-center gap-7 pt-5 max-[980px]:min-h-0 max-[980px]:grid-cols-1 max-[980px]:pt-[30px]">
          <div>
            <h1 className="gradient-h1 max-w-[620px] text-[clamp(36px,5vw,57px)] font-semibold leading-[1.12] tracking-[-1.2px] max-[560px]:text-[34px]">
              I Build Fast, Scalable Web Applications
            </h1>

            <p className="mt-[22px] mb-7 max-w-[520px] text-[17px] leading-[1.7] text-[#d9ccc8] max-[560px]:text-[15px] max-[560px]:leading-[1.55]">
              I&rsquo;m Amit Upadhyay, a React.js and Next.js Developer with 3+ years of experience
              building high-performance applications, reusable UI systems and dependable API-driven
              products.
            </p>

            <div className="flex flex-wrap gap-[10px] max-[560px]:flex-col max-[560px]:items-stretch">
              <a className="btn btn-primary max-[560px]:w-full" href="#projects">
                View My Projects
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>

              <a
                className="btn btn-secondary max-[560px]:w-full"
                href={resumePdf}
                target="_blank"
                rel="noopener"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6M8 13h8M8 17h6" />
                </svg>
                View Resume
              </a>
            </div>

            <div className="mt-[50px] flex max-[980px]:mt-7 max-[560px]:justify-between">
              <div className="border-l border-[#4a3534] px-[25px] first:border-l-0 first:pl-0 max-[560px]:px-[10px]">
                <strong className="block text-[30px] font-semibold max-[560px]:text-[22px]">3+</strong>
                <span className="text-[12px] text-muted max-[560px]:text-[10px]">Years Experience</span>
              </div>
              <div className="border-l border-[#4a3534] px-[25px] max-[560px]:px-[10px] max-[560px]:pl-[10px]">
                <strong className="block text-[30px] font-semibold max-[560px]:text-[22px]">10+</strong>
                <span className="text-[12px] text-muted max-[560px]:text-[10px]">Products Built</span>
              </div>
              <div className="border-l border-[#4a3534] px-[25px] max-[560px]:px-[10px]">
                <strong className="block text-[30px] font-semibold max-[560px]:text-[22px]">6</strong>
                <span className="text-[12px] text-muted max-[560px]:text-[10px]">Projects Led</span>
              </div>
            </div>
          </div>

          <div className="tiles" aria-label="Development technologies">
            {heroColumns.map((column, i) => (
              <div className="tile-column" key={i}>
                {[...column, column[0]].map((item, j) => (
                  <div className="tile" key={`${item.label}-${j}`}>
                    <Artwork item={item} />
                    {/* <span className="tile-label">{item.label}</span> */}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
