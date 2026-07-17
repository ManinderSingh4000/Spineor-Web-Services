import laptopjobimg from "../../assets/RecruitmentExcellenceReimagined.jpg";

const highlights = [
  {
    title: "Data-Driven Talent Insights",
    text: "We leverage recruitment analytics, market intelligence, and advanced sourcing technologies to identify top talent and improve hiring outcomes.",
  },
  {
    title: "Strategic Hiring Partnerships",
    text: "We work closely with organizations as a long-term recruitment partner, aligning talent acquisition strategies with business goals and workforce planning.",
  },
];

const ApproachSection = () => {
  return (
    <section className="bg-gray-100 py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 gap-10 md:gap-14 items-center">
        <div
          className="min-h-[280px] md:min-h-[420px] rounded-xl bg-gray-200 shadow-lg shadow-[#0f1941]/10"
          style={{
            backgroundImage: `url(${laptopjobimg})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          role="img"
          aria-label="Recruitment excellence"
        />

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#2175d9]">
            Our Approach
          </p>
          <h2 className="mt-2 text-2xl md:text-4xl font-bold text-[#0f1941]">
            Recruitment Excellence{" "}
            <span className="text-[#184a88]">Reimagined</span>
          </h2>
          <p className="mt-5 text-[#5c6b80] leading-relaxed">
            Recruitment today is more than filling positions — it is about
            building teams that drive innovation, performance, and growth. At
            Spineor Technology, we transform hiring from a traditional process
            into a strategic partnership that delivers measurable results.
          </p>
          <p className="mt-4 text-[#5c6b80] leading-relaxed">
            We focus on quality, speed, and precision to help organizations
            scale efficiently while ensuring candidates find roles that truly
            match their skills and career ambitions.
          </p>

          <div className="mt-8 space-y-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border-2 border-transparent bg-white p-5 transition hover:border-[#2175d9]"
              >
                <h4 className="text-lg font-semibold text-[#0f1941]">
                  {item.title}
                </h4>
                <p className="mt-2 text-[#5c6b80] leading-relaxed text-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
