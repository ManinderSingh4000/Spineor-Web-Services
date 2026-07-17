import React from "react";

const PrinciplesSection = ({ title, principles }) => {
  return (
    <section className="w-full bg-[#edf4f2] py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 lg:px-5">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-5 md:mb-8">
          {title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-8 md:gap-12">
          {principles.map((item, index) => (
            <div
              key={index}
              className={`text-center md:col-span-2 ${
                index === 3 ? "md:col-start-2" : ""
              }`}
            >
              <span className="text-[#184a88] text-4xl md:text-6xl font-light block mb-3 md:mb-6">
                {item.number}
              </span>

              <h3 className="font-semibold text-lg md:text-2xl mb-2 md:mb-4">
                {item.heading}
              </h3>

              <p className="text-sm lg:text-lg leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrinciplesSection;
