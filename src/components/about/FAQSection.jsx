import { useState } from "react";

const defaultQuestions = [
  {
    question: "What services does Spineor Technology offer?",
    answer: "We provide comprehensive recruitment and workforce solutions including permanent staffing, contract staffing, executive search, IT recruitment, workforce consulting, and talent acquisition support for organizations across multiple industries."
  },
  {
    question: "What industries do you specialize in?",
    answer: "We specialize in recruiting talent across technology, engineering, finance, healthcare, manufacturing, and executive leadership roles."
  },
  {
    question: "How do you ensure candidate quality?",
    answer: "Our recruitment process includes detailed screening, skill assessment, background verification, and cultural alignment evaluation to ensure every candidate meets the highest standards."
  },
  {
    question: "Do you offer both contract and permanent staffing?",
    answer: "Yes, we provide flexible staffing solutions including permanent recruitment, contract staffing, temporary staffing, and project-based workforce solutions."
  },
  {
    question: "How quickly can you fill a role?",
    answer: "Our recruitment experts use advanced sourcing tools and an extensive talent network to deliver qualified candidates quickly while maintaining high hiring standards."
  }
];

const FAQSection = ({ id, title = "Frequently Asked Questions", tagline = "", questions = defaultQuestions }) => {
  const [open, setOpen] = useState(null);

  return (
    <section className="scroll-mt-24 py-12 md:py-20" id={id}>
      <div className="max-w-4xl mx-auto px-4 lg:px-5">
        <div className="mb-8 border-b border-[#0f1941]/10 pb-5">
          {tagline ? (
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#2175d9]">
              {tagline}
            </p>
          ) : null}
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0f1941]">
            {title}
          </h2>
        </div>

        {questions.map((q, i) => (
          <div
            key={`${q.question}-${i}`}
            className="border-b border-[#0f1941]/10 py-4 cursor-pointer group"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <div className="flex justify-between gap-4 text-lg font-semibold text-[#0f1941] min-h-10 items-center">
              <span className="group-hover:text-[#2175d9] transition-colors">
                {q.question}
              </span>
              <span className="text-2xl text-[#2175d9] shrink-0">
                {open === i ? "−" : "+"}
              </span>
            </div>

            {open === i && (
              <p className="text-[#5c6b80] mt-3 text-sm leading-relaxed">
                {q.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
