import Artwork from "./Artwork";
import { skills } from "./data";

function SkillPill({ skill }) {
  const [name, role, art] = skill;
  return (
    <div className="skill-pill">
      <div className="skill-icon">
        <Artwork item={art} />
      </div>
      <div>
        <strong className="block text-[14px] font-semibold">{name}</strong>
        <small className="mt-[2px] block text-[12px] text-muted">{role}</small>
      </div>
    </div>
  );
}

const skillsOne = skills.slice(0, 8);
const skillsTwo = skills.slice(2).reverse();

export default function Skills() {
  return (
    <section className="section-pad" id="skills">
      <div className="wrap mb-10 text-center">
        <h2 className="gradient-h2 text-[clamp(30px,4vw,40px)] font-semibold tracking-[-0.5px]">
          Technologies I Work With
        </h2>
        <p className="mt-[10px] text-[16px] text-muted">
          A modern toolkit for building maintainable, responsive web applications.
        </p>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          {[...skillsOne, ...skillsOne].map((skill, i) => (
            <SkillPill skill={skill} key={`one-${i}`} />
          ))}
        </div>
      </div>

      <div className="marquee reverse">
        <div className="marquee-track">
          {[...skillsTwo, ...skillsTwo].map((skill, i) => (
            <SkillPill skill={skill} key={`two-${i}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
