import { useState } from "react";
import resumePdf from "../data/Amit_Upadhyay_MERNStackDeveloper.pdf";

const faqs = [
  {
    question: "What kind of applications do you build?",
    answer:
      "I build responsive business platforms, job portals, healthcare systems, event platforms, dashboards and custom API-driven web applications.",
  },
  {
    question: "What technologies do you specialise in?",
    answer:
      "My main stack includes React.js, Next.js, JavaScript, TypeScript, Redux Toolkit, React Query, Node.js, MongoDB, PostgreSQL and Tailwind CSS.",
  },
  {
    question: "How can I discuss an opportunity with you?",
    answer:
      "Email me at amitupadhyay878@gmail.com with the role, project goals, required features and preferred timeline.",
  },
];

function FaqItem({ faq }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        {faq.question}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
      <p>{faq.answer}</p>
    </div>
  );
}

export default function Contact() {
  return (
    <section className="section-pad" id="contact">
      <div className="wrap grid grid-cols-2 items-start gap-[60px] pt-10 max-[980px]:grid-cols-1 max-[980px]:gap-11">
        <div>
          <h2 className="text-[34px] font-semibold leading-[1.2] tracking-[-0.5px]">
            Have a Product Idea? Let&rsquo;s Build It.
          </h2>

          <p className="mt-[18px] mb-[22px] max-w-[410px] text-[14px] leading-[1.7] text-muted">
            I can help with React and Next.js interfaces, reusable component systems, state
            management, REST API integration, Node.js services and application performance
            optimisation.
          </p>

          <div className="flex flex-wrap gap-[10px] max-[560px]:flex-col">
            <a className="btn btn-primary max-[560px]:w-full" href="mailto:amitupadhyay878@gmail.com">
              Start a Conversation
            </a>
            <a
              className="btn btn-secondary max-[560px]:w-full"
              href={resumePdf}
              target="_blank"
              rel="noopener"
            >
              View Resume
            </a>
            <a
              className="btn btn-secondary max-[560px]:w-full"
              href="https://linkedin.com/in/amitupadhyayreactjs"
              target="_blank"
              rel="noopener"
            >
              LinkedIn
            </a>
          </div>

          <div className="mt-4 flex items-center gap-2 text-[12px] text-muted">
            <span className="size-2 rounded-full bg-green shadow-[0_0_0_5px_rgba(83,214,135,0.1)]" />
            Available for suitable development opportunities
          </div>
        </div>

        <div>
          <h3 className="mb-[18px] text-[16px] font-medium">
            Questions you may have before starting a project
          </h3>

          {faqs.map((faq) => (
            <FaqItem faq={faq} key={faq.question} />
          ))}
        </div>
      </div>
    </section>
  );
}
