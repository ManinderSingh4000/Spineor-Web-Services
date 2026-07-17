const industries = [
  {
    title: "Engineering & Manufacturing",
    text: "We connect organizations with skilled engineers, production experts, and technical specialists who support innovation, efficiency, and operational excellence.",
  },
  {
    title: "Finance & Business",
    text: "Our finance and business recruitment experts identify professionals with the strategic insight and financial expertise needed to drive organizational growth and stability.",
  },
  {
    title: "Technical & IT Recruitment",
    text: "From software developers to cloud engineers and IT leaders, we help companies build technology teams that power digital transformation.",
  },
  {
    title: "Healthcare & Life Sciences",
    text: "We support healthcare providers and life sciences organizations by delivering highly qualified professionals committed to improving patient outcomes and advancing medical innovation.",
  },
  {
    title: "Executive Leadership",
    text: "Our executive search specialists identify visionary leaders who inspire teams, drive strategy, and lead organizations toward sustainable success.",
  },
];

const IndustriesSection = () => {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-5">
        <div className="text-center mb-10 md:mb-14 max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#2175d9]">
            Industries
          </p>
          <h2 className="mt-2 text-2xl md:text-4xl font-bold text-[#0f1941]">
            Talent Solutions Across{" "}
            <span className="text-[#184a88]">Industries</span>
          </h2>
          <p className="mt-4 text-[#5c6b80] leading-relaxed">
            Our recruitment specialists understand the unique challenges and
            talent demands of different industries. With deep market knowledge
            and specialized hiring strategies, we deliver professionals who
            drive performance and innovation across sectors.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {industries.map((industry) => (
            <div
              key={industry.title}
              className="flex flex-col rounded-xl border-2 border-transparent bg-[#f3f3f3] p-6 transition hover:border-[#2175d9] hover:bg-white hover:shadow-md hover:shadow-[#0f1941]/5"
            >
              <h3 className="font-semibold text-lg text-[#2175d9] mb-3">
                {industry.title}
              </h3>
              <p className="text-[#5c6b80] text-sm leading-relaxed">
                {industry.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
