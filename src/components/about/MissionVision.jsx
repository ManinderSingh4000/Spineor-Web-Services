const items = [
  {
    title: "Mission",
    text: "Our mission is to transform recruitment into a strategic advantage for organizations by delivering skilled professionals who align with business goals, culture, and long-term growth.",
    subtitle: "Empowering businesses through exceptional talent.",
  },
  {
    title: "Vision",
    subtitle: "Shaping the future of workforce solutions.",
    text: "Our vision is to become a trusted global talent partner known for innovation, reliability, and excellence in recruitment and workforce solutions.",
  },
  {
    title: "Core Values",
    subtitle: "Integrity. Innovation. Excellence.",
    text: "We operate with transparency, build lasting partnerships, and continuously innovate our recruitment strategies to deliver exceptional outcomes for both clients and candidates.",
  },
];

const MissionVision = () => {
  return (
    <section className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-5">
        <div className="text-center mb-10 md:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#2175d9]">
            Who We Are
          </p>
          <h2 className="mt-2 text-2xl md:text-4xl font-bold text-[#0f1941]">
            Our Purpose Drives{" "}
            <span className="text-[#184a88]">Excellence</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col gap-3 rounded-xl border-2 border-transparent bg-[#f3f3f3] p-8 transition hover:border-[#2175d9] hover:bg-white hover:shadow-md hover:shadow-[#0f1941]/5"
            >
              <div className="h-1 w-10 rounded-full bg-[#2175d9] transition-all group-hover:w-16" />
              <h3 className="text-xl font-bold text-[#184a88]">{item.title}</h3>
              <p className="font-semibold text-[#0f1941]">{item.subtitle}</p>
              <p className="text-[#5c6b80] leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
