import React from "react";
import FeatureImage from "../../../assets/Services/img-1.jpg";
import UpdateImageOne from "../../../assets/Services/engineering1.jpg";
import UpdateImageTwo from "../../../assets/Services/engineering2.jpg";
import UpdateImageThree from "../../../assets/Services/engineering3.jpg";
import Phone_Freq from "../operational/phone";

const topTips = [
  "understand the purpose of career tests.",
  "choose the right career test.",
  "prepare for the test.",
  "improve your resume clarity.",
  "seek professional guidance.",
  "compare results with real-world experience.",
  "use results to explore career options.",
  "reassess periodically.",
  "combine tests with other career exploration methods.",
  "stay patient and open-minded.",
];

const latestUpdates = [
  { title: "reshuffle with heart.", image: UpdateImageOne, date: "03 august 2024" },
  { title: "how new norms and work-life shifts evolve.", image: UpdateImageTwo, date: "09 june 2025" },
  { title: "top mistakes in communication channels and social media.", image: UpdateImageThree, date: "27 july 2025" },
  {
    title: "why you should be aware of your performance management metrics for remote work?",
    image: FeatureImage,
    date: "17 september 2025",
  },
  { title: "is office or remote work - what is better?", image: UpdateImageTwo, date: "09 october 2025" },
  { title: "what are your responsibilities as a remote worker?", image: UpdateImageThree, date: "11 february 2026" },
];

const Career_Tips_Amor = () => {
  return (
    <div className="w-full flex flex-col bg-[#f3f3f1]">
      <section className="bg-[#0b1f4d] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <p className="text-sm text-gray-300">career advice.</p>
              <h1 className="mt-2 text-[40px] md:text-[60px] tracking-[-3px] leading-[42px] md:leading-[60px]">
                learn more about:
                <br />
                career tests
              </h1>
              <p className="text-base text-gray-200 mt-5">
                discover how to prepare your career with smart assessments.
              </p>
            </div>

            <div className="justify-self-center md:justify-self-end">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 180" className="w-24 h-36">
                <rect x="18" y="12" width="10" height="156" fill="#2175D9" />
                <rect x="90" y="12" width="10" height="156" fill="#2175D9" />
                {[30, 52, 74, 96, 118, 140].map((y) => (
                  <rect key={y} x="28" y={y} width="62" height="6" fill="#00D7FF" />
                ))}
                <circle cx="106" cy="34" r="8" fill="#46E673" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10">
          <div>
            <h2 className="text-[28px] md:text-[34px] leading-tight tracking-[-1px] text-[#0f1941]">
              top 10 tips for using
              <br />
              career tests effectively.
            </h2>
          </div>
          <div className="space-y-1">
            {topTips.map((tip, index) => (
              <div key={tip} className="flex items-center justify-between py-3 border-b border-[#e5e7eb]">
                <p className="text-[15px] text-[#334155]">
                  {index + 1}. {tip}
                </p>
                <span className="text-gray-400">⌄</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#0b1f4d]">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10 items-stretch">
            <div className="py-12 md:py-[110px] md:pr-30">
              <h2 className="text-[38px] md:text-[56px] text-white tracking-[-2px] leading-[40px] md:leading-[56px]">
                3 effective ways to
                <br />
                communicate better
              </h2>
              <p className="text-base text-gray-200 mt-5 max-w-md">
                Better communication improves collaboration, clarity and growth
                across every stage of your career.
              </p>
              <button className="h-[52px] mt-8 min-w-[150px] text-base px-6 border-2 border-white text-white hover:bg-white hover:text-[#175197] rounded">
                play the video
              </button>
            </div>
            <div className="md:order-2">
              <img
                src={FeatureImage}
                alt="effective communication"
                className="object-cover w-full md:w-1/2 right-0 top-0 bottom-0 md:absolute h-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[34px] md:text-[44px] tracking-[-2px] leading-[36px] md:leading-[46px] text-[#0f1941]">
              latest updates
            </h3>
            <button className="text-[#0f1941] text-base underline underline-offset-4 hover:text-[#2175d9]">
              see all articles
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {latestUpdates.map((item) => (
              <article key={item.title}>
                <img src={item.image} alt={item.title} className="w-full h-36 md:h-40 object-cover rounded-sm" />
                <p className="text-xs text-gray-500 mt-2">{item.date}</p>
                <p className="text-sm text-[#0f1941] mt-1 leading-5">{item.title}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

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
            <button className="h-[52px] mt-8 min-w-[130px] text-base px-6 border border-[#9ca3af] bg-white text-[#0f1941] hover:bg-[#f8fafc] rounded">
              contact us
            </button>
          </div>
          <div className="justify-self-center md:justify-self-end">
            <Phone_Freq />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Career_Tips_Amor;
