import React, { useState } from "react";
import { Link } from "react-router-dom";
import Phone_Freq from "../operational/phone";
import { logNavigation } from "../../../utils/navigationLogger";

const topTips = [
  "research the company thoroughly before your interview.",
  "prepare structured answers using the star method.",
  "dress appropriately and professionally for the role.",
  "arrive early — aim for 10–15 minutes before the scheduled time.",
  "bring multiple copies of your cv and a portfolio if relevant.",
  "maintain confident body language and steady eye contact.",
  "listen carefully to each question before answering.",
  "ask thoughtful, prepared questions at the end.",
  "follow up with a personalised thank-you note within 24 hours.",
  "be authentic, honest, and professional throughout.",
];

const accordionItems = [
  {
    title: "3 quick ways to be confident in an interview.",
    content:
      "Prepare thoroughly so you know your material cold. Practice answers out loud with a friend or in the mirror. Breathe deeply before you enter — confidence is as much physical as it is mental.",
  },
  {
    title: "the 3 R's to make a lasting impression.",
    content:
      "Research: know the company, role, and industry. Relate: connect your experience to what they need. Reassure: show enthusiasm and the ability to add real value from day one.",
  },
  {
    title: "last-minute interview tips that actually work.",
    content:
      "Review your cv one more time. Re-read the job description. Confirm the interview location and time. Get a good night's sleep. Eat a proper meal beforehand and turn off notifications.",
  },
  {
    title: "a guide to the most common interview questions.",
    content:
      "Expect: 'Tell me about yourself', 'What are your strengths?', 'Why do you want this role?', 'Where do you see yourself in 5 years?', and 'Describe a challenge you overcame.' Prepare concise, honest answers for each.",
  },
  {
    title: "smart questions to ask your interviewer.",
    content:
      "Try: 'What does success look like in this role after 90 days?', 'How would you describe the team culture?', 'What are the biggest challenges the team is facing?', or 'What are the next steps in the process?'",
  },
];

const readAlso = [
  "how to stand out in an interview.",
  "5 tips to ace your video interview.",
  "prepare answers for tough interview questions.",
];

const latestUpdates = [
  {
    title: "how to stand out in an interview.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=260&fit=crop",
    date: "11 january 2025",
  },
  {
    title: "5 tips to ace your video interview.",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=260&fit=crop",
    date: "11 january 2025",
  },
  {
    title: "prepare answers for tough interview questions.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=260&fit=crop",
    date: "12 january 2025",
  },
  {
    title: "5 tips to face an exit interview.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=260&fit=crop",
    date: "11 january 2019",
  },
  {
    title: "top 5 job interview questions you should be prepared to answer.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=260&fit=crop",
    date: "11 january 2019",
  },
  {
    title: "4 ways to deal with a counter offer.",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=260&fit=crop",
    date: "28 november 2019",
  },
];

const Interview_Tips_ = () => {
  const [openTip, setOpenTip] = useState(null);
  const [openAccordion, setOpenAccordion] = useState(null);

  return (
    <div className="w-full flex flex-col bg-[#f3f3f1]">

      {/* ── HERO ── */}
      <section className="bg-[#0b1f4d] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <p className="text-sm text-gray-300 mb-2">career advice.</p>
              <h1 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[44px] md:leading-[64px] font-light">
                learn more about:
                <br />
                <span className="font-semibold inline-flex items-end gap-2">
                  job interview
                  <svg
                    className="w-7 h-7 mb-1 text-[#00d7ff]"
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
              <p className="text-base text-gray-300 mt-5 max-w-md leading-relaxed">
                ace your next interview with expert tips, confidence techniques, and proven strategies.
              </p>
            </div>

            {/* Mic / interview SVG icon */}
            <div className="justify-self-center md:justify-self-end">
              <svg viewBox="0 0 180 180" className="w-36 h-36 md:w-52 md:h-52" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Two people / chat bubbles */}
                {/* Left bubble */}
                <rect x="10" y="20" width="70" height="48" rx="10" fill="#2175D9" />
                <polygon points="20,68 10,86 36,68" fill="#2175D9" />
                <rect x="20" y="33" width="44" height="5" rx="2.5" fill="#7AACE8" />
                <rect x="20" y="44" width="34" height="5" rx="2.5" fill="#7AACE8" />
                <rect x="20" y="55" width="40" height="5" rx="2.5" fill="#7AACE8" />
                {/* Right bubble */}
                <rect x="96" y="50" width="70" height="48" rx="10" fill="#46E673" />
                <polygon points="156,98 170,116 142,98" fill="#46E673" />
                <rect x="106" y="63" width="44" height="5" rx="2.5" fill="white" />
                <rect x="106" y="74" width="30" height="5" rx="2.5" fill="white" />
                <rect x="106" y="85" width="38" height="5" rx="2.5" fill="white" />
                {/* Mic icon bottom-left */}
                <rect x="52" y="118" width="14" height="24" rx="7" fill="#00D7FF" />
                <path d="M44 132 C44 144 72 144 72 132" stroke="#00D7FF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <line x1="59" y1="146" x2="59" y2="156" stroke="#00D7FF" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="52" y1="156" x2="66" y2="156" stroke="#00D7FF" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── TOP 10 TIPS ACCORDION ── */}
      <section className="bg-white py-14 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10">
          <div>
            <h2 className="text-[26px] md:text-[32px] leading-tight tracking-[-1px] text-[#0f1941]">
              top 10 tips for
              <br />
              interview success.
            </h2>
          </div>
          <div className="space-y-0">
            {topTips.map((tip, index) => (
              <div key={index}>
                <button
                  onClick={() => setOpenTip(openTip === index ? null : index)}
                  className="w-full flex items-center justify-between py-[14px] border-b border-[#e5e7eb] text-left"
                >
                  <p className="text-[14px] text-[#334155]">
                    {index + 1}. {tip}
                  </p>
                  <span
                    className={`text-gray-400 text-lg ml-4 flex-shrink-0 transition-transform duration-200 ${
                      openTip === index ? "rotate-180" : ""
                    }`}
                  >
                    ⌄
                  </span>
                </button>
                {openTip === index && (
                  <div className="bg-[#f8fafc] px-4 py-3 text-sm text-[#475569] border-b border-[#e5e7eb] leading-relaxed">
                    Mastering this step can make a significant difference to how you're perceived in the room. Preparation and practice are the two most reliable ways to build genuine confidence.
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DARK ACCORDION — INTERVIEW GUIDES ── */}
      <section className="bg-[#0b1f4d] py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#00d7ff] text-sm uppercase tracking-widest mb-6">interview guides</p>
          <div className="space-y-0">
            {accordionItems.map((item, i) => (
              <div key={i}>
                <button
                  onClick={() => setOpenAccordion(openAccordion === i ? null : i)}
                  className="w-full flex items-center justify-between py-5 border-b border-[#1e3a6e] text-left"
                >
                  <span className="text-[15px] text-white">{item.title}</span>
                  <span
                    className={`text-[#00d7ff] ml-4 flex-shrink-0 text-lg transition-transform duration-200 ${
                      openAccordion === i ? "rotate-180" : ""
                    }`}
                  >
                    ⌄
                  </span>
                </button>
                {openAccordion === i && (
                  <div className="bg-[#0d2660] px-4 py-4 text-sm text-gray-300 border-b border-[#1e3a6e] leading-relaxed">
                    {item.content}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="p-1"> </div>

      {/* ── FEATURE BANNER IMAGE ── */}
      <section className="relative overflow-hidden h-[340px] md:h-[420px]">
        <img
          src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1400&h=480&fit=crop"
          alt="interview preparation"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0b1f4d] opacity-55" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 lg:px-5 w-full">
            <p className="text-white text-[28px] md:text-[44px] tracking-[-2px] leading-[34px] md:leading-[50px] font-light">
              your next interview
              <br />
              could be the one.
            </p>
            <div className="mt-3 inline-block bg-[#2175D9] px-4 py-2 rounded">
              <p className="text-white text-[22px] md:text-[36px] tracking-[-1.5px] font-semibold">
                be ready.
              </p>
            </div>
            <div className="mt-7">
              
            </div>
          </div>
        </div>
      </section>

      <div className="p-1"> </div>

      {/* ── READ ALSO ── */}
      <section className="bg-[#f3f3f1] py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 items-start">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#6b7280] font-semibold mb-1">
              job interview.
            </p>
            <p className="text-[11px] uppercase tracking-widest text-[#6b7280]">read also</p>
          </div>
          <div className="space-y-0">
            {readAlso.map((item, i) => (
              <div key={i} className="flex items-center gap-3 py-3 border-b border-[#d1d5db]">
                <span className="text-[#2175D9] font-bold text-base flex-shrink-0">✓</span>
                <a href="#" className="text-[14px] text-[#0f1941] hover:text-[#2175d9] hover:underline transition-colors">
                  {item}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LATEST UPDATES ── */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[34px] md:text-[44px] tracking-[-2px] leading-[36px] md:leading-[46px] text-[#0f1941]">
              latest updates
            </h3>
            <button className="text-[#0f1941] text-sm underline underline-offset-4 hover:text-[#2175d9] transition-colors">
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
                    className="w-full h-36 md:h-40 object-cover group-hover:scale-105 transition-transform duration-300"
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

      {/* ── CTA ── */}
      <section className="bg-[#f3f3f1] py-14 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-[38px] md:text-[56px] tracking-[-2px] leading-[42px] md:leading-[58px] text-[#0f1941]">
              get in touch or
              <br />
              explore available
              <br />
              jobs.
            </h3>
            <Link
              to="/contact"
              onClick={() => logNavigation("interview_tips_contact_us", "/contact")}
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

export default Interview_Tips_;
