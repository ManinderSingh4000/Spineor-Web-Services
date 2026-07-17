import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { logNavigation } from "../../utils/navigationLogger";

const PersonCircleSVG = () => (
  <svg viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-52 h-52 md:w-64 md:h-64">
    <circle cx="130" cy="130" r="125" stroke="#2175d9" strokeWidth="3" opacity="0.3" />
    <circle cx="130" cy="130" r="100" stroke="#2175d9" strokeWidth="2" opacity="0.2" />
    <circle cx="130" cy="130" r="76" stroke="#2175d9" strokeWidth="8" strokeDasharray="60 300" strokeDashoffset="-20" opacity="0.9" />
    <circle cx="130" cy="130" r="76" stroke="#2175d9" strokeWidth="2" opacity="0.4" />
    <circle cx="130" cy="108" r="26" fill="#2175d9" opacity="0.85" />
    <path d="M80 178 C80 152 104 138 130 138 C156 138 180 152 180 178" fill="#2175d9" opacity="0.7" />
    <circle cx="130" cy="54" r="7" fill="#00c8ff" />
    <circle cx="206" cy="130" r="5" fill="#2175d9" opacity="0.6" />
  </svg>
);

const SpeechBubbleIcon = () => (
  <svg viewBox="0 0 64 64" className="w-14 h-14 text-[#2175d9]" fill="currentColor" aria-hidden>
    <path d="M12 12h40c2.2 0 4 1.8 4 4v24c0 2.2-1.8 4-4 4H28l-8 8v-8H12c-2.2 0-4-1.8-4-4V16c0-2.2 1.8-4 4-4z" opacity="0.35" />
    <path d="M24 8h28c2.2 0 4 1.8 4 4v20c0 2.2-1.8 4-4 4H36l-6 6v-6H24c-2.2 0-4-1.8-4-4V12c0-2.2 1.8-4 4-4z" />
  </svg>
);

const SearchUserIcon = () => (
  <svg viewBox="0 0 120 120" fill="none" className="w-14 h-14 md:w-16 md:h-16" aria-hidden>
    <circle cx="52" cy="52" r="34" stroke="#2175d9" strokeWidth="5" />
    <path d="M76 76l20 20" stroke="#2175d9" strokeWidth="5" strokeLinecap="round" />
    <circle cx="52" cy="45" r="9" stroke="#2175d9" strokeWidth="4" />
    <path d="M39 63c2.5-6 7-9 13-9s10.5 3 13 9" stroke="#2175d9" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const PhonePingIcon = () => (
  <svg viewBox="0 0 120 120" fill="none" className="w-14 h-14 md:w-16 md:h-16" aria-hidden>
    <rect x="36" y="20" width="48" height="80" rx="10" stroke="#2175d9" strokeWidth="5" />
    <circle cx="60" cy="88" r="3.5" fill="#2175d9" />
    <path d="M92 28c8 4 13 11 14 20" stroke="#1fc5ea" strokeWidth="5" strokeLinecap="round" />
    <path d="M86 40c4 2 6 5 7 9" stroke="#1fc5ea" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

const TeamIcon = () => (
  <svg viewBox="0 0 120 120" fill="none" className="w-14 h-14 md:w-16 md:h-16" aria-hidden>
    <circle cx="30" cy="34" r="12" stroke="#1fc5ea" strokeWidth="5" />
    <circle cx="60" cy="30" r="14" stroke="#2175d9" strokeWidth="5" />
    <circle cx="90" cy="36" r="11" stroke="#1fc5ea" strokeWidth="5" />
    <path d="M15 90c0-12 7-19 15-19s15 7 15 19" stroke="#1fc5ea" strokeWidth="5" strokeLinecap="round" />
    <path d="M38 92c0-15 10-24 22-24s22 9 22 24" stroke="#2175d9" strokeWidth="5" strokeLinecap="round" />
    <path d="M75 90c0-11 6-18 15-18s15 7 15 18" stroke="#1fc5ea" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

const processSteps = [
  {
    step: "1. Fill out the form",
    text: "Share your role brief, timelines, and preferences. This request is free and non-binding.",
    icon: <SpeechBubbleIcon />,
  },
  {
    step: "2. Contact",
    text: "We will check your request and get back to you promptly to discuss your exact hiring needs.",
    icon: <PhonePingIcon />,
  },
  {
    step: "3. Candidate Search",
    text: "We search our extensive pool of applicants and approach relevant candidates directly.",
    icon: <SearchUserIcon />,
  },
  {
    step: "4. Perfect Match",
    text: "You meet suitable candidates and decide who you want to hire for your team.",
    icon: <TeamIcon />,
    cta: "to the form",
  },
];

const quickLinks = [
  {
    title: "our services",
    description:
      "Explore permanent, contract, executive search, and advisory solutions tailored to your hiring goals.",
    linkText: "read more",
    path: "/for_employer/our-solutions",
    imgSrc:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "search for candidates",
    description:
      "Browse current openings and talent pools to find the right fit for your teams.",
    linkText: "find candidates",
    path: "/find_a_job",
    imgSrc:
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "all our local branches",
    description:
      "Connect with a consultant near you for local market insight and support.",
    linkText: "find a local branch",
    path: "/contact",
    imgSrc:
      "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

const QuickLinkCard = ({ item }) => (
  <Link
    to={item.path}
    onClick={() => logNavigation(`employers_quick_${item.linkText}`, item.path)}
    className="group block rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-[0_4px_24px_rgba(15,25,65,0.06)] hover:shadow-[0_12px_40px_rgba(15,25,65,0.12)] hover:-translate-y-0.5 transition-all duration-300"
  >
    <div className="aspect-[16/10] overflow-hidden">
      <img
        src={item.imgSrc}
        alt={item.title}
        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
      />
    </div>
    <div className="p-6 md:p-7">
      <h3 className="text-lg font-bold text-[#0f1941] lowercase leading-snug group-hover:text-[#2175d9] transition-colors">
        {item.title}
      </h3>
      <p className="mt-3 text-sm text-gray-600 leading-relaxed">{item.description}</p>
      <span className="mt-4 inline-flex items-center text-sm font-medium text-[#2175d9] opacity-0 group-hover:opacity-100 transition-opacity lowercase">
        {item.linkText} →
      </span>
    </div>
  </Link>
);

const employerInsights = [
  {
    category: "culture",
    title: "emerging workforce trends",
    imgSrc:
      "https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    category: "insights",
    title: "employer brand",
    imgSrc:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80",
  },
  {
    category: "insights",
    title: "workforce planning",
    imgSrc:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
  },
];

const EmployersPage = () => {
  const processCarouselRef = useRef(null);

  const scrollProcessCarousel = (direction) => {
    const el = processCarouselRef.current;
    if (!el) return;
    const firstCard = el.querySelector("article");
    const gap = 24;
    const amount = firstCard ? firstCard.offsetWidth + gap : 400;
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <div className="w-full flex flex-col bg-white">
      {/* Hero — same structure as callback; CTA = Book a Call */}
      <section className="bg-[#0b1f4d] text-white py-14 md:py-10 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs text-gray-400 tracking-widest uppercase mb-3">for employers</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <h1 className="text-[36px] md:text-[56px] tracking-[-2px] leading-tight font-semibold">
                are you looking to hire for your company?
              </h1>
              <p className="text-base text-gray-300 mt-5 max-w-lg leading-relaxed">
                Partner with us to build stronger teams — from strategic workforce planning to fast,
                quality hires. Tell us what you need and we will align the right recruitment and
                advisory support for your business.
              </p>
              <div className="mt-8">
                <Link
                  to="/for_employer/callback"
                  onClick={() => logNavigation("employers_book_a_call", "/for_employer/callback")}
                  className="inline-flex h-[52px] px-8 items-center justify-center border-2 border-white text-white text-base hover:bg-white hover:text-[#0b1f4d] transition rounded"
                >
                  Book a Call
                </Link>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <PersonCircleSVG />
            </div>
          </div>
        </div>
      </section>

      {/* Process — scrollable four-step list (scrollbar hidden; use side arrows) */}
      <section className="bg-white py-10 md:py-16 md:py-10 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#0f1941] leading-snug">
            that&apos;s how easy it is to request staff from Spineor.
          </h2>
          <p className="mt-4 text-sm md:text-base text-[#475569] max-w-3xl leading-relaxed">
            Your new hires are just a few clicks away - all you have to do is fill out a form.
            Of course, this request is free of charge and non-binding.
          </p>

          <div className="mt-8 flex items-stretch gap-0 rounded-sm overflow-hidden border border-[#e5e7eb] bg-[#f6f5f3] shadow-sm">
            <button
              type="button"
              aria-label="Previous step"
              onClick={() => scrollProcessCarousel(-1)}
              className="shrink-0 w-10 md:w-12 flex items-center justify-center bg-[#5c6573] hover:bg-[#4f5763] text-white transition-colors"
            >
              <svg className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div
              ref={processCarouselRef}
              className="scrollbar-hide flex-1 min-w-0 flex gap-5 md:gap-6 overflow-x-auto overflow-y-hidden py-5 px-4 md:px-6 snap-x snap-mandatory scroll-smooth"
            >
              {processSteps.map((item) => (
                <article
                  key={item.step}
                  className="snap-start shrink-0 w-[min(100%,300px)] sm:w-[340px] md:w-[460px] bg-[#f4f1eb] border border-[#e8e4dc] rounded-sm px-5 py-5 md:px-7 md:py-6 flex items-center justify-between gap-4 md:gap-6"
                >
                  <div className="min-w-0 flex-1 max-w-[240px] md:max-w-[280px]">
                    <h3 className="text-base md:text-lg font-semibold text-[#0f1941] leading-snug">
                      {item.step}
                    </h3>
                    <p className="mt-2.5 text-xs md:text-sm leading-relaxed text-[#374151]">{item.text}</p>
                    {item.cta && (
                      <Link
                        to="/for_employer/callback"
                        onClick={() => logNavigation("employers_process_to_form", "/for_employer/callback")}
                        className="mt-3 inline-flex text-xs px-3 py-1.5 border border-[#2175d9] text-[#2175d9] hover:bg-[#2175d9] hover:text-white transition rounded-sm"
                      >
                        {item.cta}
                      </Link>
                    )}
                  </div>
                  <div className="shrink-0 opacity-90">{item.icon}</div>
                </article>
              ))}
            </div>

            <button
              type="button"
              aria-label="Next step"
              onClick={() => scrollProcessCarousel(1)}
              className="shrink-0 w-10 md:w-12 flex items-center justify-center bg-[#d1d6dd]/95 hover:bg-[#c4cad3] text-[#1e293b] transition-colors"
            >
              <svg className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Quick links */}
      <section className="py-10 md:py-16 md:py-10 md:py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#0b1f4d] lowercase mb-10">
            quick links to:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {quickLinks.map((item) => (
              <QuickLinkCard key={item.path + item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Employer insights — blogs */}
      <section className="bg-[#f8fafc] py-10 md:py-16 md:py-24 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <h2 className="text-2xl md:text-[1.65rem] font-semibold text-[#0b1f4d] lowercase max-w-2xl leading-snug">
              employer insights: strategies for building exceptional teams.
            </h2>
            <Link
              to="/resources/blogs"
              onClick={() => logNavigation("employers_view_all_blogs", "/resources/blogs")}
              className="text-[#2175d9] font-medium hover:underline whitespace-nowrap lowercase shrink-0"
            >
              view all news/stories
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {employerInsights.map((post) => (
              <Link
                key={post.title}
                to="/resources/blogs"
                onClick={() => logNavigation("employers_insight_card", "/resources/blogs")}
                className="group block rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-[0_4px_24px_rgba(15,25,65,0.06)] hover:shadow-[0_12px_40px_rgba(15,25,65,0.12)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={post.imgSrc}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 md:p-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2175d9] mb-2">
                    {post.category}
                  </p>
                  <h3 className="text-lg font-bold text-[#0f1941] lowercase leading-snug group-hover:text-[#2175d9] transition-colors">
                    {post.title}
                  </h3>
                  {/* <span className="mt-4 inline-flex items-center text-sm font-medium text-[#2175d9] opacity-0 group-hover:opacity-100 transition-opacity">
                    read on blogs →
                  </span> */}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default EmployersPage;
