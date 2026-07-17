import sectionImage from "../../assets/talentsourcing.jpg";

const reasons = [
  {
    title: "Industry-focused expertise",
    text: "Specialized recruiters who understand sector demands across technology, finance, healthcare, and more.",
  },
  {
    title: "Global talent network",
    text: "Access to a broad pool of pre-qualified professionals across regions and engagement models.",
  },
  {
    title: "Faster hiring turnaround",
    text: "Streamlined sourcing and screening that reduces time-to-hire without compromising quality.",
  },
  {
    title: "Data-driven sourcing",
    text: "Recruitment analytics and market intelligence guide smarter, more precise talent decisions.",
  },
  {
    title: "Dedicated partnerships",
    text: "Consultative support that extends beyond placement to long-term workforce success.",
  },
];

const cardClass =
  "group flex flex-col gap-3 rounded-xl border-2 border-transparent bg-[#f3f3f3] p-6 transition hover:border-[#2175d9] hover:bg-white hover:shadow-md hover:shadow-[#0f1941]/5";

const WhyChooseUs = () => {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-5">
        <div className="text-center mb-10 md:mb-14 max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#2175d9]">
            The Spineor Advantage
          </p>
          <h2 className="mt-2 text-2xl md:text-4xl font-bold text-[#0f1941]">
            Why Choose <span className="text-[#184a88]">Us</span>
          </h2>
          <p className="mt-4 text-[#5c6b80] leading-relaxed">
            We combine deep industry knowledge with a consultative approach to
            deliver talent solutions that create lasting value for your
            organization.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 md:gap-14 items-start">
          <div
            className="min-h-[280px] md:min-h-[480px] rounded-xl bg-gray-200 shadow-lg shadow-[#0f1941]/10 lg:sticky lg:top-24"
            style={{
              backgroundImage: `url(${sectionImage})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            role="img"
            aria-label="Spineor Technology talent sourcing"
          />

          <div className="space-y-4">
            {reasons.map((reason) => (
              <div key={reason.title} className={cardClass}>
                <div className="h-1 w-10 rounded-full bg-[#2175d9] transition-all group-hover:w-16" />
                <h3 className="font-semibold text-lg text-[#2175d9]">
                  {reason.title}
                </h3>
                <p className="text-[#5c6b80] text-sm leading-relaxed">
                  {reason.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
