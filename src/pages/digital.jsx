import React from "react";
import Phone_Freq from "./for_talent/operational/phone";
import GPS_Comp from "./for_talent/operational/gps";

const TalentConnectionsImg =
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80";
const GlobalTalentImg =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80";
const ManagedSolutionsImg =
  "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80";

const DigitalCube = () => (
  <svg
    viewBox="0 0 340 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-[340px]"
  >
    <defs>
      <linearGradient id="blueGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00c8ff" />
        <stop offset="100%" stopColor="#0057ff" />
      </linearGradient>
      <linearGradient id="blueGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#0091ff" />
        <stop offset="100%" stopColor="#003dcc" />
      </linearGradient>
      <linearGradient id="blueGrad3" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#006dff" stopOpacity="0.9" />
      </linearGradient>
    </defs>
    {/* Back rectangle */}
    <rect
      x="120"
      y="20"
      width="110"
      height="155"
      rx="18"
      fill="url(#blueGrad2)"
      opacity="0.85"
      transform="rotate(-12 175 97)"
    />
    {/* Middle rectangle */}
    <rect
      x="80"
      y="60"
      width="110"
      height="155"
      rx="18"
      fill="url(#blueGrad1)"
      opacity="0.9"
      transform="rotate(6 135 137)"
    />
    {/* Front rectangle */}
    <rect
      x="150"
      y="80"
      width="110"
      height="155"
      rx="18"
      fill="url(#blueGrad3)"
      opacity="0.95"
      transform="rotate(-4 205 157)"
    />
    {/* Shine on front */}
    <rect
      x="165"
      y="90"
      width="40"
      height="60"
      rx="10"
      fill="white"
      opacity="0.12"
      transform="rotate(-4 185 120)"
    />
  </svg>
);

const expertiseAreas = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="22" stroke="#1a6fe8" strokeWidth="2" />
        <path d="M16 24C16 19.58 19.58 16 24 16C28.42 16 32 19.58 32 24" stroke="#1a6fe8" strokeWidth="2" strokeLinecap="round" />
        <circle cx="24" cy="30" r="4" fill="#1a6fe8" />
        <path d="M20 28L16 34M28 28L32 34" stroke="#1a6fe8" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "customer experience",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="8" stroke="#1a6fe8" strokeWidth="2" />
        <circle cx="24" cy="24" r="2" fill="#1a6fe8" />
        <path d="M24 12V8M24 40V36M12 24H8M40 24H36" stroke="#1a6fe8" strokeWidth="2" strokeLinecap="round" />
        <path d="M15.5 15.5L12.7 12.7M35.3 35.3L32.5 32.5M32.5 15.5L35.3 12.7M12.7 35.3L15.5 32.5" stroke="#1a6fe8" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "data & analytics",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="28" height="28" rx="4" stroke="#1a6fe8" strokeWidth="2" />
        <rect x="18" y="18" width="12" height="12" rx="2" stroke="#1a6fe8" strokeWidth="2" />
        <path d="M10 20H6M42 20H38M10 28H6M42 28H38M20 10V6M28 10V6M20 42V38M28 42V38" stroke="#1a6fe8" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "digital & product engineering",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 8C32.84 8 40 15.16 40 24C40 32.84 32.84 40 24 40C15.16 40 8 32.84 8 24" stroke="#1a6fe8" strokeWidth="2" strokeLinecap="round" />
        <path d="M8 14C8 10.69 10.69 8 14 8" stroke="#1a6fe8" strokeWidth="2" strokeLinecap="round" />
        <path d="M24 16V24L30 30" stroke="#1a6fe8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "cloud & infrastructure",
  },
];

const serviceCards = [
  { image: TalentConnectionsImg, label: "talent connections" },
  { image: GlobalTalentImg, label: "global talent connections" },
  { image: ManagedSolutionsImg, label: "managed solutions" },
];

const footerLinks = [
  {
    title: "find a job",
    links: ["search jobs", "saved jobs", "create alert", "career advice"],
  },
  {
    title: "for employers",
    links: ["submit vacancy", "request callback", "our services", "enterprise"],
  },
  {
    title: "workforce insights",
    links: ["market trends", "salary trends", "talent pulse", "work monitor"],
  },
  {
    title: "info",
    links: ["about us", "contact us", "privacy policy", "terms & conditions"],
  },
];

const Digital = () => {
  return (
    <div className="w-full flex flex-col">

      {/* HERO */}
      <section className="bg-[#060d1f] text-white py-10 md:py-16 md:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <p className="text-xs text-gray-400 tracking-widest uppercase mb-6">digital</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <h1 className="text-[38px] md:text-[56px] tracking-[-2px] leading-[40px] md:leading-[58px] font-semibold">
                spineor technologies
                <br />is becoming spineor
                <br />digital.
              </h1>
              <p className="text-base text-gray-300 mt-6 max-w-md leading-relaxed">
                As your digital staffing business, we exist to provide the talent
                needed to accelerate your digital journey. Finding the talent that
                you need to drive exciting projects at mind-blowing speed.
              </p>
              <button className="mt-8 h-[52px] px-8 border-2 border-white text-white text-base hover:bg-white hover:text-[#060d1f] transition rounded">
                connect with solutions
              </button>
            </div>
            <div className="flex justify-center md:justify-end">
              <DigitalCube />
            </div>
          </div>
        </div>
      </section>

      {/* DEDICATED SECTION */}
      <section className="bg-white py-10 md:py-16 px-6 border-b border-[#e5e7eb]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-[28px] md:text-[36px] tracking-[-1.5px] leading-[32px] md:leading-[40px] text-[#0f1941]">
                dedicated to
                accelerating &amp; enabling
                your digital ambitions.
              </h2>
            </div>
            <div>
              <p className="text-base text-gray-600 leading-relaxed">
                Here at Spineor we want to accelerate your transformation. Our
                suite of digital talent services contain the types of talent you
                need to deliver the managed programmes and dedicated resources to
                help build your future.
              </p>
              <button className="mt-6 h-[44px] px-7 border-2 border-[#0f1941] text-[#0f1941] text-sm hover:bg-[#0f1941] hover:text-white transition rounded">
                learn more
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TALENT-FIRST DIGITAL ENABLEMENT */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[28px] md:text-[38px] tracking-[-1.5px] leading-[32px] md:leading-[42px] text-[#0f1941] mb-4">
            a talent-first digital enablement approach.
          </h2>
          <p className="text-base text-gray-600 max-w-3xl leading-relaxed mb-10">
            As a leading digital staffing business, we work with you to
            build quality into every digital hire. Whether you need individual
            contributors or entire teams, we connect you with the right experts —
            at the speed digital demands.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {serviceCards.map((card, i) => (
              <div key={i} className="relative group overflow-hidden cursor-pointer">
                <img
                  src={card.image}
                  alt={card.label}
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060d1f]/80 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5">
                  <p className="text-white text-base font-medium">{card.label}</p>
                  <button className="mt-2 text-xs text-[#4fc3f7] underline underline-offset-2 hover:text-white transition">
                    learn more
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACCELERATING YOUR DIGITAL VISION */}
      <section className="bg-[#060d1f] py-10 md:py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-[38px] md:text-[54px] tracking-[-2px] leading-[40px] md:leading-[56px]">
                <span className="text-[#00c8ff]">accelerating your</span>
                <br />
                <span className="text-[#00c8ff]">digital vision.</span>
              </h2>
              <p className="text-gray-300 text-base mt-6 leading-relaxed max-w-lg">
                Our digital staffing consultants work closely with you to
                understand your strategy and architect a digital talent plan that
                creates measurable impact. From search to scale, we're the partner
                that keeps pace with your ambition.
              </p>
            </div>
            <div className="flex-shrink-0">
              <button className="h-[52px] w-[52px] border-2 border-white text-white text-xl hover:bg-white hover:text-[#060d1f] transition flex items-center justify-center">
                →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* OUR AREAS OF EXPERTISE */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[28px] md:text-[38px] tracking-[-1.5px] leading-[32px] md:leading-[42px] text-[#0f1941] mb-10">
            our areas of expertise.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {expertiseAreas.map((area, i) => (
              <div
                key={i}
                className="border border-[#e5e7eb] p-7 flex flex-col gap-5 hover:border-[#1a6fe8] hover:shadow-md transition cursor-pointer group"
              >
                <div className="group-hover:scale-110 transition-transform duration-200 w-fit">
                  {area.icon}
                </div>
                <p className="text-sm text-[#0f1941] leading-5 font-medium">{area.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* READY TO PARTNER */}
      <section className="bg-gradient-to-r from-[#1a4fc4] to-[#0d9fda] py-14 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <h2 className="text-[28px] md:text-[38px] tracking-[-1.5px] leading-[32px] md:leading-[42px] text-white max-w-xl">
            ready to partner with
            <br />spineor digital?
          </h2>
          <button className="h-[52px] min-w-[140px] px-8 border-2 border-white text-white text-base hover:bg-white hover:text-[#1a4fc4] transition rounded self-start md:self-auto flex-shrink-0">
            get in touch
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#060d1f] text-white py-14 md:py-18 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-[36px] md:text-[54px] tracking-[-2px] leading-[38px] md:leading-[56px] mb-6">
                frequently asked questions and answers.
              </h3>
              <p className="text-gray-300 text-base max-w-md leading-relaxed">
                Get quick answers about digital staffing, talent solutions, and how
                Spineor Digital can accelerate your digital transformation journey.
              </p>
              <button className="mt-8 h-[52px] px-8 border-2 border-white text-white text-base hover:bg-white hover:text-[#060d1f] transition rounded">
                learn more
              </button>
            </div>
            <div className="justify-self-center md:justify-self-end">
              <Phone_Freq />
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-[#f3f3f1] py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-[36px] md:text-[54px] tracking-[-2px] leading-[38px] md:leading-[56px] text-[#0f1941]">
                we'd love to have you over.
              </h3>
              <p className="text-lg text-gray-600 mt-4">find an office close to you.</p>
              <div className="flex mt-8 max-w-md">
                <input
                  type="text"
                  placeholder="postcode / city"
                  className="w-full border border-[#cfd4dc] px-4 h-12 text-sm bg-white focus:outline-none"
                />
                <button className="h-12 w-12 bg-[#1a6fe8] text-white flex items-center justify-center hover:bg-[#1457c0] transition">
                  →
                </button>
              </div>
            </div>
            <div className="justify-self-center md:justify-self-end">
              <GPS_Comp />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0b1f4d] text-white py-14 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-base font-medium">{col.title}</h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                {col.links.map((link) => (
                  <li key={link} className="hover:text-white cursor-pointer transition-colors">
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/20 text-xs text-gray-400">
          © Spineor Digital. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default Digital;
