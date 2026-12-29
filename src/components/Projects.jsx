import { useState } from "react";
import Artwork from "./Artwork";
import { categories, projects } from "./data";

export default function Projects() {
  const [active, setActive] = useState("All");

  const visible = projects.filter((p) => active === "All" || p.category === active);

  return (
    <section className="section-pad" id="projects">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 className="gradient-h2 text-[clamp(30px,4vw,40px)] font-semibold tracking-[-0.5px]">
              Selected Web Projects
            </h2>
            <p className="mt-[10px] text-[16px] text-muted">
              Production websites and platforms delivered for real organisations.
            </p>
          </div>

          <a
            className="btn btn-dark"
            href="https://github.com/amitupadhyay878"
            target="_blank"
            rel="noopener"
          >
            Explore GitHub
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>

        <div className="mt-7 mb-[34px] flex flex-wrap gap-[10px]">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter ${active === category ? "active" : ""}`}
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-4 max-[980px]:grid-cols-2 max-[560px]:gap-3">
          {visible?.map((project) => (
            <article className="project-card" key={project?.name}>
              <div className="project-image">
                <Artwork item={project?.art} />
                <a
                title={project?.name}
                  className="project-link"
                  href={project?.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Open ${project?.name}`}
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 3h7v7M10 14L21 3M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
                  </svg>
                </a>
              </div>
              <h3 className="mt-[14px] mb-2 text-[18px] font-semibold max-[560px]:text-[15px]">
                {project?.name}
              </h3>
              <div className="flex justify-between gap-[10px] text-[12px] text-muted max-[560px]:text-[10px]">
                <div>
                  Project Type
                  <strong className="mt-[3px] block text-[13px] font-semibold text-text max-[560px]:text-[11px]">
                    {project?.type}
                  </strong>
                </div>
                <div className="text-right">
                  Focus
                  <strong className="mt-[3px] block text-[13px] font-semibold text-text max-[560px]:text-[11px]">
                    {project?.stack}
                  </strong>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
