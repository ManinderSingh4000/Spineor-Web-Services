import PrinciplesSection from "../components/PrinciplesSection";

const PrinciplesOfWork = () => {
  return (
    <PrinciplesSection
      title="Principles of our work"
      principles={[
        {
          number: "01.",
          heading: "Client-First. Always.",
          description:
            `Your business goals define our direction.
We take the time to understand your vision, technology ecosystem, culture, and growth strategy before initiating any search.
Rather than offering one-size-fits-all solutions, we design tailored talent strategies aligned with your performance objectives and scalability plans. Every recommendation is intentional. Every placement is strategic.
Because when you grow, we grow.`,
        },
         {
          number: "02.",
          heading: "Quality Over Quantity",
          description:
            `We believe in precision hiring, not volume recruitment.
Our focus is on identifying professionals who create long-term impact — not just short-term placements.
Through rigorous technical evaluation and cultural alignment checks, we ensure every hire strengthens your team, enhances productivity, and supports sustainable growth.`,
        },

        
        {
          number: "03.",
          heading: "Integrity Without Compromise",
          description:
            `Trust is the foundation of every successful partnership.
We operate with complete transparency, strict confidentiality, and full compliance with employment laws and industry regulations.
From candidate validation to onboarding and workforce documentation, we maintain the highest ethical and professional standards. We don’t just deliver talent — we deliver accountability.`,
        },


        
        {
          number: "04.",
          heading: "Expertise Powered by Innovation",
          description:
            `Technology evolves rapidly — and so do we.
Our recruitment process is driven by deep technical knowledge, data-informed decision-making, and modern sourcing strategies.
We stay aligned with emerging technologies, hiring trends, and market dynamics to ensure we consistently deliver high-quality, future-ready talent. Innovation is not an add-on — it’s embedded in our approach.`,
        },

          {
          number: "05.",
          heading: "Long-Term Partnership Mindset",
          description:
            `We are not a transactional staffing firm — we are a long-term talent partner.
Our commitment extends beyond placement. We stay engaged, responsive, and proactive to ensure continued success for both clients and professionals.
We measure our success by the lasting value we create — not just the roles we fill.`,
        },
      ]}
    />
  );
};

export default PrinciplesOfWork;
