import React, { useState } from "react";

const Content_FAQ_Section = ({ title, sections }) => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">

      <div className="grid md:grid-cols-[250px_1fr] gap-12">

        {/* LEFT FIXED TITLE */}
        <h3 className="text-[#1a2b49] text-sm font-semibold leading-snug">
          {title}
        </h3>

        {/* RIGHT CONTENT */}
        <div className="space-y-6">

          {sections.map((sec, i) => (
            <div key={i} className="border-b border-gray-300 pb-4">

              {/* HEADER */}
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <h4 className="text-[#1a2b49] text-sm font-medium">
                  {sec.heading}
                </h4>

                <span
                  className={`text-blue-600 transition ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                >
                  ▲
                </span>
              </div>

              {/* CONTENT */}
              {openIndex === i && (
                <div className="mt-3 text-sm text-[#5c6b80] leading-relaxed space-y-3">

                  {sec.content.map((item, idx) => {
                    if (item.type === "paragraph") {
                      return <p key={idx}>{item.text}</p>;
                    }

                    if (item.type === "list") {
                      return (
                        <ul key={idx} className="list-disc ml-5 space-y-2">
                          {item.items.map((li, i2) => (
                            <li key={i2}>{li}</li>
                          ))}
                        </ul>
                      );
                    }

                    return null;
                  })}

                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Content_FAQ_Section;