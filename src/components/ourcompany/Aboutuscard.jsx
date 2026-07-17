import React, { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const Aboutuscard = ({ title, description, subtitle, columns }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="w-full py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 lg:px-5">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-5 md:mb-8">
          {title.main}{" "}
          <span className="">{title.highlight}</span>
        </h2>
        <h2 className="text-center font-bold mb-2">{subtitle}</h2>
        <div className="text-center text-sm sm:text-base leading-relaxed mb-6">
          {description}
        </div>
        {columns.map((item, index) => {
          const isActive = activeIndex === index;
          return (
            <div
              key={index}
              onClick={() => toggleAccordion(index)}
              className="border-b border-b-black/10 py-4 cursor-pointer"
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex items-center justify-between text-left"
              >
                <h3 className="text-lg font-semibold text-[#000] ">
                  {item.heading}
                </h3>

                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-black transition">
                  {isActive ? <FiMinus size={20} /> : <FiPlus size={20} />}
                </div>
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${isActive ? "max-h-[1000px] mt-4" : "max-h-0"
                  }`}
              >
                {item.subheading && <h2 className="font-bold mb-2">{item.subheading}</h2>}
                {!item.features && item.content && (
                  <div className="text-base leading-relaxed space-y-3">
                    {item.content.split("\n").map((line, index) => {
                      const trimmed = line.trim();
                      if (trimmed.startsWith(".")) {
                        return (
                          <ul key={index} className="list-disc pl-6">
                            <li>{trimmed.substring(1)}</li>
                          </ul>
                        );
                      }
                      if (trimmed !== "") {
                        return <p key={index}>{trimmed}</p>;
                      }
                      return null;
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <div className="border-b border-white/40"></div>
      </div>
    </section>
  );
};

export default Aboutuscard;