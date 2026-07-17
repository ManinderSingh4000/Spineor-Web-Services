import React, { useState } from "react";
import { Link } from "react-router-dom";

/* ─────────────── DATA ─────────────── */
const journeySteps = [
  { label: "changing job", icon: "🔄" },
  { label: "apply", icon: "📄" },
  { label: "interview", icon: "🎤" },
  { label: "offer", icon: "🤝" },
];

const step1Cards = [
  {
    title: "discover your ideal career path.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop",
    tag: "self assessment",
  },
  {
    title: "understand the job market today.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    tag: "market research",
  },
  {
    title: "set clear goals for your job hunt.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
    tag: "goal setting",
  },
  {
    title: "build a personal brand that stands out.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop",
    tag: "branding",
  },
];

const step2Cards = [
  {
    title: "craft a resume that gets noticed.",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&h=300&fit=crop",
    tag: "resume",
  },
  {
    title: "write a cover letter that opens doors.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop",
    tag: "cover letter",
  },
  {
    title: "grow your professional network.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=300&fit=crop",
    tag: "networking",
  },
  {
    title: "leverage linkedin for job search.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop",
    tag: "linkedin",
  },
];

const step3Cards = [
  {
    title: "find the right roles to apply for.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=300&fit=crop",
    tag: "job search",
  },
  {
    title: "avoid common application mistakes.",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop",
    tag: "applications",
  },
  {
    title: "work with a recruiter effectively.",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=300&fit=crop",
    tag: "recruiter",
  },
  {
    title: "follow up after submitting your cv.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop",
    tag: "follow up",
  },
];

const step4Cards = [
  {
    title: "master the most common interview questions.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=380&fit=crop",
    tag: "interview prep",
  },
  {
    title: "body language & confidence tips for interviews.",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=380&fit=crop",
    tag: "confidence",
  },
];

const step5Cards = [
  {
    title: "how to evaluate a job offer correctly.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=380&fit=crop",
    tag: "offer evaluation",
  },
  {
    title: "salary negotiation strategies that work.",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=380&fit=crop",
    tag: "negotiation",
  },
];

const sampleJobs = [
  { title: "mis executive", location: "karol bagh, delhi", type: "temporary", date: "posted 27 march 2026" },
  { title: "design head – pressure vessels", location: "mumbai, maharashtra", type: "permanent", date: "posted 27 march 2026" },
  { title: "procure to pay analyst", location: "pune, maharashtra", type: "temporary", date: "posted 25 march 2026" },
  { title: "hr business partner", location: "bangalore, karnataka", type: "permanent", date: "posted 24 march 2026" },
  { title: "supply chain analyst", location: "chennai, tamil nadu", type: "permanent", date: "posted 23 march 2026" },
  { title: "sales manager – fmcg", location: "hyderabad, telangana", type: "permanent", date: "posted 22 march 2026" },
];

const faqItems = [
  "how do i write a resume with no experience?",
  "what is the best format for a resume in 2026?",
  "how long should a cover letter be?",
  "what should i research before a job interview?",
  "how do i negotiate salary without losing the offer?",
  "what are red flags in a job posting?",
  "how soon should i follow up after an interview?",
  "what questions should i ask the interviewer?",
];

/* ─────────────── COMPONENT ─────────────── */
const Job_Seeker_Toolkit_ = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeJourney, setActiveJourney] = useState(null);

  return (
    <div className="w-full flex flex-col bg-[#f3f3f1]">

      {/* ── HERO ── */}
      <section className="bg-[#0b1f4d] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-sm text-[#00d7ff] mb-3 tracking-widest uppercase">for talent</p>
              <h1 className="text-[38px] md:text-[58px] leading-[42px] md:leading-[62px] tracking-[-3px] font-light">
                welcome to your
                <br />
                <span className="font-semibold">job seeker toolkit.</span>
              </h1>
              <p className="text-gray-300 mt-5 max-w-md text-base leading-relaxed">
                everything you need — from discovering your direction to negotiating your offer — all in one place.
              </p>
              <Link to="/jobs">
                <button className="mt-8 h-[52px] px-8 text-base border-2 border-white text-white hover:bg-white hover:text-[#0b1f4d] rounded transition-colors">
                  find a job
                </button>
              </Link>
            </div>

            {/* Circular ring SVG */}
            <div className="flex justify-center md:justify-end">
              <svg viewBox="0 0 200 200" className="w-48 h-48 md:w-64 md:h-64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="100" r="90" stroke="#2175D9" strokeWidth="3" strokeDasharray="12 8" />
                <circle cx="100" cy="100" r="68" stroke="#7AACE8" strokeWidth="2" strokeDasharray="8 6" />
                <circle cx="100" cy="100" r="46" stroke="#00D7FF" strokeWidth="8" strokeLinecap="round"
                  strokeDasharray="60 220" strokeDashoffset="-30" />
                <circle cx="100" cy="100" r="46" stroke="#2175D9" strokeWidth="2" />
                <circle cx="100" cy="100" r="24" fill="#2175D9" />
                <path d="M88 100 L96 108 L114 92" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      
      {/* ── STEP 1: IDENTIFY YOUR DIRECTION ── */}
      <section className="bg-[#f8fafc] py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-sm font-semibold uppercase tracking-widest mb-1">step 1</p>
          <h2 className="text-[28px] md:text-[36px] tracking-[-1.5px] text-[#0f1941] mb-8">
            identify your direction.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {step1Cards.map((card) => (
              <article key={card.title} className="group cursor-pointer bg-white rounded overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] uppercase tracking-widest text-[#2175D9] font-semibold">{card.tag}</span>
                  <p className="text-[13px] text-[#0f1941] mt-1 leading-5">{card.title}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── DARK FEATURE BANNER 1 ── */}
      <section className="relative overflow-hidden bg-[#0b1f4d]">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
            <div className="md:order-2">
              <img
                src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=700&h=420&fit=crop"
                alt="confident job seeker"
                className="w-full h-full object-cover md:absolute md:right-0 md:top-0 md:bottom-0 md:w-1/2"
              />
            </div>
            <div className="py-12 md:py-10 md:py-16 md:pr-10">
              <p className="text-[#00d7ff] text-sm uppercase tracking-widest mb-3">your edge</p>
              <h3 className="text-[32px] md:text-[44px] text-white tracking-[-2px] leading-[36px] md:leading-[48px]">
                career success starts
                <br />
                with the right tools
                <br />
                and mindset.
              </h3>
              <p className="text-gray-300 mt-5 max-w-md text-base leading-relaxed">
                our job seeker toolkit provides you with everything you need at every stage — from crafting your cv to negotiating your salary.
              </p>
              <button className="mt-8 h-[48px] px-7 text-sm border-2 border-[#00d7ff] text-[#00d7ff] hover:bg-[#00d7ff] hover:text-[#0b1f4d] rounded transition-colors">
                explore resources
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── STEP 2: BUILD YOUR TOOLKIT ── */}
      <section className="bg-white py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-sm font-semibold uppercase tracking-widest mb-1">step 2</p>
          <h2 className="text-[28px] md:text-[36px] tracking-[-1.5px] text-[#0f1941] mb-8">
            build your toolkit.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {step2Cards.map((card) => (
              <article key={card.title} className="group cursor-pointer bg-[#f8fafc] rounded overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] uppercase tracking-widest text-[#2175D9] font-semibold">{card.tag}</span>
                  <p className="text-[13px] text-[#0f1941] mt-1 leading-5">{card.title}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── STEP 3: APPLY FOR JOBS ── */}
      <section className="bg-[#f8fafc] py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-sm font-semibold uppercase tracking-widest mb-1">step 3</p>
          <h2 className="text-[28px] md:text-[36px] tracking-[-1.5px] text-[#0f1941] mb-8">
            apply for jobs.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {step3Cards.map((card) => (
              <article key={card.title} className="group cursor-pointer bg-white rounded overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] uppercase tracking-widest text-[#2175D9] font-semibold">{card.tag}</span>
                  <p className="text-[13px] text-[#0f1941] mt-1 leading-5">{card.title}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── DARK CHECKLIST BANNER ── */}
      <section className="bg-[#0b1f4d] py-14 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#00d7ff] text-sm uppercase tracking-widest mb-3">checklist</p>
            <h3 className="text-[30px] md:text-[40px] text-white tracking-[-2px] leading-[34px] md:leading-[44px] mb-6">
              before you hit send
              <br />
              on that application.
            </h3>
            <ul className="space-y-3">
              {[
                "tailored your resume to the job description",
                "written a personalised cover letter",
                "researched the company thoroughly",
                "confirmed all contact details are correct",
                "removed any spelling or grammar errors",
                "included relevant keywords for ATS",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-200 text-sm">
                  <span className="text-[#46e673] mt-0.5 text-base flex-shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop"
              alt="team collaboration"
              className="w-full h-64 md:h-80 object-cover rounded"
            />
          </div>
        </div>
      </section>

    
      {/* ── STEP 4: PREPARE FOR YOUR INTERVIEW ── */}
      <section className="bg-[#f8fafc] py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-sm font-semibold uppercase tracking-widest mb-1">step 4</p>
          <h2 className="text-[28px] md:text-[36px] tracking-[-1.5px] text-[#0f1941] mb-8">
            prepare for your interview.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {step4Cards.map((card) => (
              <article key={card.title} className="group cursor-pointer bg-white rounded overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[10px] uppercase tracking-widest text-[#2175D9] font-semibold">{card.tag}</span>
                  <p className="text-[15px] text-[#0f1941] mt-1 leading-6">{card.title}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── STEP 5: NEGOTIATE YOUR JOB OFFER ── */}
      <section className="bg-white py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-sm font-semibold uppercase tracking-widest mb-1">step 5</p>
          <h2 className="text-[28px] md:text-[36px] tracking-[-1.5px] text-[#0f1941] mb-8">
            negotiate your job offer.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {step5Cards.map((card) => (
              <article key={card.title} className="group cursor-pointer bg-[#f8fafc] rounded overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[10px] uppercase tracking-widest text-[#2175D9] font-semibold">{card.tag}</span>
                  <p className="text-[15px] text-[#0f1941] mt-1 leading-6">{card.title}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ SECTION ── */}
      <section className="bg-[#0b1f4d] py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 items-start">
            <div>
              <p className="text-[#00d7ff] text-sm uppercase tracking-widest mb-3">faqs</p>
              <h3 className="text-[28px] md:text-[36px] text-white tracking-[-1.5px] leading-[32px] md:leading-[40px]">
                got questions?
                <br />
                we have answers.
              </h3>
            </div>
            <div className="space-y-1">
              {faqItems.map((q, i) => (
                <div key={i}>
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between py-4 border-b border-[#1e3a6e] text-left"
                  >
                    <span className="text-[14px] text-gray-200">{q}</span>
                    <span className={`text-[#00d7ff] ml-4 text-lg transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`}>
                      ⌄
                    </span>
                  </button>
                  {openFaq === i && (
                    <div className="bg-[#0d2660] px-4 py-4 text-sm text-gray-300 border-b border-[#1e3a6e]">
                      Great question! Our career advisors recommend researching thoroughly, tailoring your approach, and staying confident throughout the process. Reach out to one of our consultants for personalised guidance.
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="bg-[#f3f3f1] py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-[34px] md:text-[48px] tracking-[-2px] leading-[38px] md:leading-[52px] text-[#0f1941]">
              want to talk to a
              <br />
              consultant?
            </h3>
            <p className="text-gray-500 mt-4 text-base max-w-sm">
              our talent specialists are ready to help you land your next role.
            </p>
            <div className="flex gap-4 mt-8">
              <Link to="/contact">
                <button className="h-[52px] px-8 text-base bg-[#2175D9] text-white hover:bg-[#175197] rounded transition-colors">
                  contact us
                </button>
              </Link>
              <Link to="/jobs">
                <button className="h-[52px] px-8 text-base border border-[#9ca3af] bg-white text-[#0f1941] hover:bg-[#f8fafc] rounded transition-colors">
                  find a job
                </button>
              </Link>
            </div>
          </div>

          {/* Decorative SVG */}
          <div className="flex justify-center md:justify-end">
            <svg viewBox="0 0 220 180" className="w-48 h-40 md:w-64 md:h-52" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Person silhouette */}
              <circle cx="110" cy="50" r="28" fill="#2175D9" opacity="0.15" />
              <circle cx="110" cy="44" r="16" fill="#2175D9" />
              <path d="M74 130 C74 105 90 95 110 95 C130 95 146 105 146 130" fill="#2175D9" opacity="0.8" />
              {/* Chat bubbles */}
              <rect x="148" y="30" width="58" height="36" rx="8" fill="#46E673" />
              <polygon points="148,52 136,60 156,52" fill="#46E673" />
              <rect x="156" y="40" width="34" height="4" rx="2" fill="white" />
              <rect x="156" y="50" width="24" height="4" rx="2" fill="white" />
              {/* Stars/sparkles */}
              <circle cx="40" cy="70" r="5" fill="#00D7FF" opacity="0.6" />
              <circle cx="60" cy="40" r="3" fill="#00D7FF" opacity="0.4" />
              <circle cx="30" cy="110" r="4" fill="#2175D9" opacity="0.4" />
            </svg>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Job_Seeker_Toolkit_;
