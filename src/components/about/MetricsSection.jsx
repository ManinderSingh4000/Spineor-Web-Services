const metrics = [
  {
    value: "92%",
    label:
      "Our clients trust us for consistent results, quality talent, and reliable recruitment partnerships.",
    subtitle: "Client satisfaction rate",
  },
  {
    value: "75%",
    label:
      "Our streamlined processes and proactive sourcing significantly reduce hiring timelines.",
    subtitle: "Faster Recruitment Cycles",
  },
  {
    value: "60%",
    label:
      "Advanced screening and talent evaluation ensure better role alignment and long-term employee success.",
    subtitle: "Improved Candidate Match",
  },
  {
    value: "98%",
    label:
      "We maintain the highest standards of recruitment compliance, documentation, and hiring integrity.",
    subtitle: "Compliance Accuracy",
  },
];

const MetricsSection = () => {
  return (
    <section className="bg-[#184a88] py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-5">
        <div className="text-center mb-10 md:mb-14 max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#87BBE5]">
            Results
          </p>
          <h2 className="mt-2 text-2xl md:text-4xl font-bold text-white">
            Recruitment Metrics That Demonstrate Our Approach
          </h2>
          <p className="mt-4 text-white/80 leading-relaxed">
            Our results speak for themselves. By combining technology, expertise,
            and strategic processes, we deliver recruitment outcomes that create
            measurable impact for our clients.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {metrics.map((m) => (
            <div
              key={m.subtitle}
              className="flex flex-col rounded-xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm transition hover:bg-white/15"
            >
              <p className="text-3xl md:text-4xl font-bold text-[#87BBE5]">
                {m.value}
              </p>
              <h4 className="mt-3 font-semibold text-white">{m.subtitle}</h4>
              <p className="mt-2 text-sm text-white/75 leading-relaxed">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
