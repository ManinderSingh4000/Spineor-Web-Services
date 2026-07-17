import React, { useState } from "react";
import { Link } from "react-router-dom";
import Phone_Freq from "../operational/phone";
import { logNavigation } from "../../../utils/navigationLogger";

const resumeTips = [
  "tailor your resume to each job you apply for.",
  "use a clean, professional layout with consistent formatting.",
  "start with a strong summary or objective statement.",
  "lead with strong action verbs for each bullet point.",
  "quantify your achievements with numbers and metrics.",
  "keep your resume to one or two pages maximum.",
  "highlight relevant skills and key competencies.",
  "include education and certifications in reverse chronological order.",
  "proofread carefully to eliminate spelling and grammar errors.",
  "use keywords from the job description to pass ATS systems.",
  "add a professional profile/linkedin link in your contact info.",
  "showcase volunteer work and extracurricular achievements.",
];

const readAlsoLinks = [
  "how to write a winning resume.",
  "tips for a standout cover letter.",
];

const latestUpdates = [
  {
    title: "working with heart.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop",
    date: "03 august 2024",
  },
  {
    title: "taking your career and work-life balance to new heights.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=250&fit=crop",
    date: "09 june 2025",
  },
  {
    title: "climbing up the office ladder.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=250&fit=crop",
    date: "27 july 2025",
  },
  {
    title: "how you should manage your personal brand online.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop",
    date: "17 september 2025",
  },
  {
    title: "is office or remote work — which is better for your career?",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=250&fit=crop",
    date: "09 october 2025",
  },
  {
    title: "how to prepare yourself will benefit you as a remote worker.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop",
    date: "11 february 2026",
  },
];

const Resume_Tips = () => {
  const [expandedTip, setExpandedTip] = useState(null);

  const toggleTip = (index) => {
    setExpandedTip(expandedTip === index ? null : index);
  };

  return (
    <div className="w-full flex flex-col bg-[#f3f3f1]">
      {/* HERO SECTION */}
      <section className="bg-[#0b1f4d] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <p className="text-sm text-gray-300 mb-2">career advice.</p>
              <h1 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[44px] md:leading-[64px]">
                learn more about:
                <br />
                <span className="inline-flex items-end gap-2">
                  resume
                  <svg
                    className="w-8 h-8 mb-1 text-[#00d7ff]"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </h1>
              <p className="text-base text-gray-200 mt-5 max-w-md">
                discover how to craft a standout resume that gets you noticed by top employers.
              </p>
            </div>

            {/* Chat / Speech bubble SVG icon */}
            <div className="justify-self-center md:justify-self-end">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 120 120"
                className="w-32 h-32 md:w-44 md:h-44"
              >
                {/* Main bubble */}
                <rect x="8" y="10" width="80" height="60" rx="12" fill="#2175D9" />
                {/* Tail */}
                <polygon points="28,70 14,90 42,70" fill="#2175D9" />
                {/* Lines */}
                <rect x="18" y="25" width="50" height="5" rx="2.5" fill="#00D7FF" />
                <rect x="18" y="37" width="40" height="5" rx="2.5" fill="#7AACE8" />
                <rect x="18" y="49" width="46" height="5" rx="2.5" fill="#7AACE8" />
                {/* Small bubble */}
                <circle cx="95" cy="30" r="18" fill="#46E673" />
                <rect x="86" y="26" width="18" height="4" rx="2" fill="white" />
                <rect x="86" y="33" width="12" height="4" rx="2" fill="white" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* TIPS ACCORDION SECTION */}
      <section className="bg-white py-14 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10">
          <div>
            <h2 className="text-[28px] md:text-[34px] leading-tight tracking-[-1px] text-[#0f1941]">
              resume writing
              <br />
              tips.
            </h2>
          </div>
          <div className="space-y-0">
            {resumeTips.map((tip, index) => (
              <div key={index}>
                <button
                  onClick={() => toggleTip(index)}
                  className="w-full flex items-center justify-between py-3 border-b border-[#e5e7eb] text-left"
                >
                  <p className="text-[15px] text-[#334155]">
                    {index + 1}. {tip}
                  </p>
                  <span
                    className={`text-gray-400 text-lg ml-4 transition-transform duration-200 ${
                      expandedTip === index ? "rotate-180" : ""
                    }`}
                  >
                    ⌄
                  </span>
                </button>
                {expandedTip === index && (
                  <div className="bg-[#f8fafc] px-4 py-3 text-sm text-[#475569] border-b border-[#e5e7eb]">
                    A well-crafted resume showcases your strengths clearly. Take time to personalize this aspect for every application to maximize your chances.
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE BANNER SECTION */}
      <section className="relative overflow-hidden bg-[#0b1f4d]">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10 items-stretch">
            <div className="py-12 md:py-[110px] md:pr-10">
              <h2 className="text-[38px] md:text-[56px] text-white tracking-[-2px] leading-[42px] md:leading-[58px]">
                create a perfect
                <br />
                resume{" "}
                <span className="inline-block bg-[#2175D9] px-3 py-1 rounded text-[#00d7ff]">
                  in 5 minutes.
                </span>
              </h2>
              <p className="text-base text-gray-200 mt-5 max-w-md">
                use our step-by-step resume builder to land your dream job faster.
              </p>
              {/* <button className="h-[52px] mt-8 min-w-[150px] text-base px-6 border-2 border-white text-white hover:bg-white hover:text-[#175197] rounded transition-colors">
                start now
              </button> */}
            </div>
            <div className="md:order-2 relative">
              <img
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=700&h=500&fit=crop"
                alt="professional woman building resume"
                className="object-cover w-full md:w-1/2 right-0 top-0 bottom-0 md:absolute h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* READ ALSO SECTION */}
      <section className="bg-[#f3f3f1] py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 items-start">
          <div>
            <p className="text-sm text-[#6b7280] uppercase tracking-widest font-semibold">
              read also
            </p>
          </div>
          <div className="space-y-3">
            {readAlsoLinks.map((link) => (
              <div key={link} className="flex items-center gap-3 py-2 border-b border-[#e5e7eb]">
                <span className="text-[#2175D9] font-bold text-lg">✓</span>
                <a href="#" className="text-[15px] text-[#0f1941] hover:text-[#2175d9] hover:underline transition-colors">
                  {link}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST UPDATES SECTION */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[34px] md:text-[44px] tracking-[-2px] leading-[36px] md:leading-[46px] text-[#0f1941]">
              latest updates
            </h3>
            <button className="text-[#0f1941] text-base underline underline-offset-4 hover:text-[#2175d9] transition-colors">
              see all articles
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {latestUpdates.map((item) => (
              <article key={item.title} className="cursor-pointer group">
                <div className="overflow-hidden rounded-sm">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-36 md:h-40 object-cover rounded-sm group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">{item.date}</p>
                <p className="text-sm text-[#0f1941] mt-1 leading-5 group-hover:text-[#2175d9] transition-colors">
                  {item.title}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-[#f3f3f1] py-14 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-[38px] md:text-[56px] tracking-[-2px] leading-[40px] md:leading-[56px] text-[#0f1941]">
              get in touch or
              <br />
              explore available
              <br />
              jobs.
            </h3>
            <Link
              to="/contact"
              onClick={() => logNavigation("resume_tips_contact_us", "/contact")}
              className="inline-block"
            >
              <button className="h-[52px] mt-8 min-w-[130px] text-base px-6 border border-[#9ca3af] bg-white text-[#0f1941] hover:bg-[#f8fafc] rounded transition-colors">
                contact us
              </button>
            </Link>
          </div>
          <div className="justify-self-center md:justify-self-end">
            <Phone_Freq />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resume_Tips;
