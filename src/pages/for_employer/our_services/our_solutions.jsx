import React, { useState } from "react";
import { Link } from "react-router-dom";

/* ── SVGs ── */
const DotsAccent = () => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-28 h-28">
    <circle cx="20" cy="20" r="14" fill="#2175d9" opacity="0.25" />
    <circle cx="60" cy="20" r="9"  fill="#2175d9" opacity="0.45" />
    <circle cx="100" cy="20" r="5" fill="#2175d9" opacity="0.6" />
    <circle cx="20" cy="60" r="9"  fill="#2175d9" opacity="0.35" />
    <circle cx="60" cy="60" r="20" fill="#2175d9" opacity="0.9" />
    <circle cx="100" cy="60" r="9" fill="#2175d9" opacity="0.55" />
    <circle cx="20" cy="100" r="5" fill="#2175d9" opacity="0.5" />
    <circle cx="60" cy="100" r="9" fill="#2175d9" opacity="0.4" />
    <circle cx="100" cy="100" r="14" fill="#2175d9" opacity="0.2" />
  </svg>
);

const EnvelopeSVG = () => (
  <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-56 h-48">
    {/* Shadow */}
    <ellipse cx="120" cy="192" rx="80" ry="7" fill="#2175d9" opacity="0.08" />
    {/* Envelope body */}
    <rect x="20" y="50" width="200" height="128" rx="10" fill="white" stroke="#2175d9" strokeWidth="2.5" />
    {/* Envelope flap lines */}
    <polyline points="20,50 120,128 220,50" stroke="#2175d9" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
    <line x1="20"  y1="178" x2="78"  y2="118" stroke="#d1d5db" strokeWidth="1.5" />
    <line x1="220" y1="178" x2="162" y2="118" stroke="#d1d5db" strokeWidth="1.5" />
    {/* Down arrow into envelope */}
    <circle cx="120" cy="32" r="22" fill="#00c8ff" opacity="0.9" />
    <line x1="120" y1="20" x2="120" y2="42" stroke="white" strokeWidth="3" strokeLinecap="round" />
    <polyline points="110,36 120,46 130,36" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PeopleProductIcon = () => (
  <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
    <circle cx="28" cy="28" r="12" fill="#2175d9" opacity="0.8" />
    <circle cx="52" cy="28" r="12" fill="#2175d9" opacity="0.5" />
    <path d="M8 64 C8 48 18 40 28 40 C38 40 48 48 48 64" fill="#2175d9" opacity="0.7" />
    <path d="M38 64 C38 52 44 44 52 44 C60 44 68 52 68 64" fill="#2175d9" opacity="0.4" />
  </svg>
);

const DocumentProductIcon = () => (
  <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
    <rect x="14" y="8" width="44" height="58" rx="4" fill="#2175d9" opacity="0.15" stroke="#2175d9" strokeWidth="2" />
    <line x1="24" y1="26" x2="56" y2="26" stroke="#2175d9" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="24" y1="36" x2="56" y2="36" stroke="#2175d9" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="24" y1="46" x2="44" y2="46" stroke="#2175d9" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="58" cy="58" r="12" fill="#2175d9" />
    <line x1="54" y1="58" x2="62" y2="58" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="58" y1="54" x2="58" y2="62" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

/* ── DATA ── */
const serviceCards = [
  {
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500&q=80",
    label: "executive search",
    sub: "permanent recruitment",
    href: "/services/executive-search",
  },
  {
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80",
    label: "permanent recruitment",
    sub: "find your next hire",
    href: "/services/perm-recruitment",
  },
  {
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80",
    label: "temporary staffing",
    sub: "flexible workforce",
    href: "/services/temp_recruit",
  },
  {
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=80",
    label: "talent acquisition",
    sub: "end-to-end hiring",
    href: "/services/talent-acquisition",
  },
  {
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=500&q=80",
    label: "managed services",
    sub: "outsourced solutions",
    href: "/services/managed-services",
  },
  {
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
    label: "payroll solutions",
    sub: "compliance & payroll",
    href: "/services/payroll",
  },
  {
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&q=80",
    label: "talent export",
    sub: "global mobility",
    href: "/services/talent_export",
  },
  {
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=500&q=80",
    label: "hire to retire",
    sub: "full lifecycle",
    href: "/services/hire-to-retire",
  },
  {
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80",
    label: "workforce advisory",
    sub: "strategy & planning",
    href: "/services/workspace-advisory",
  },
];

const quickLinks = [
  {
    heading: "find out from an expert specialisation.",
    links: ["executive search", "permanent recruitment", "temporary staffing"],
  },
  {
    heading: "industry or something specific.",
    links: ["technology", "finance & banking", "healthcare"],
  },
  {
    heading: "need to find something more.",
    links: ["submit a vacancy", "request a callback", "free consultation"],
  },
];

const productCards = [
  {
    icon: <PeopleProductIcon />,
    title: "spineor talent pool",
    desc: "Access a ready-to-hire pool of pre-screened candidates across all major sectors in India. Reduce time-to-hire and ensure quality with every placement.",
    cta: "learn more",
    href: "/services/talent-acquisition",
  },
  {
    icon: <DocumentProductIcon />,
    title: "workforce analytics platform",
    desc: "Make data-driven hiring decisions with our workforce analytics dashboard. Track market trends, benchmark salaries, and get real-time hiring insights.",
    cta: "learn more",
    href: "/services/workspace-advisory",
  },
];

const footerCols = [
  {
    title: "find a job",
    links: ["search jobs", "saved jobs", "create job alert", "career advice"],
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

/* ── COMPONENT ── */
const OurSolutions = () => {
  const [email, setEmail] = useState("");

  return (
    <div className="w-full flex flex-col">

      {/* HERO */}
      <section className="bg-[#0b1f4d] text-white py-14 md:py-10 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs text-gray-400 tracking-widest uppercase mb-3">for employers</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <h1 className="text-[38px] md:text-[58px] tracking-[-2.5px] leading-[40px] md:leading-[60px]">
                our services and
                <br />unique products.
              </h1>
              <p className="text-base text-gray-300 mt-5 max-w-md leading-relaxed">
                Spineor offers a comprehensive portfolio of workforce solutions —
                from executive search and permanent recruitment to managed services,
                payroll, and strategic advisory — all tailored to your organisation's
                unique needs.
              </p>
              <Link to="/for_employer/callback">
                <button className="mt-8 h-[52px] px-8 border-2 border-white text-white text-base hover:bg-white hover:text-[#0b1f4d] transition rounded">
                  connect with us
                </button>
              </Link>
            </div>
            <div className="flex justify-center md:justify-end">
              <DotsAccent />
            </div>
          </div>
        </div>
      </section>

      {/* OUR PORTFOLIO */}
      <section className="bg-[#f3f3f1] py-14 px-6 border-b border-[#e5e7eb]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-[28px] md:text-[38px] tracking-[-1.5px] leading-[32px] md:leading-[42px] text-[#0f1941]">
                our portfolio.
              </h2>
            </div>
            <div>
              <p className="text-base text-gray-600 leading-relaxed">
               As the largest personnel service provider in India, we bring companies of all industries and sizes together with the right employees within the framework of temporary employment and personnel placement. In addition, we support and advise you in all aspects of HR management and offer solutions that make HR processes in your company more efficient.
              </p>
             
              
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS & SERVICES GRID */}
      <section className="bg-white py-10 md:py-16 px-6" id="product_services">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[28px] md:text-[40px] tracking-[-1.5px] leading-[32px] md:leading-[44px] text-[#0f1941] mb-10">
            products and services.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
            {serviceCards.map((card) => (
              <Link key={card.href} to={card.href} className="group relative overflow-hidden block cursor-pointer">
                <img
                  src={card.image}
                  alt={card.label}
                  className="w-full h-44 md:h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f4d]/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-4">
                  <p className="text-white text-sm font-medium leading-5">{card.label}</p>
                  <p className="text-gray-300 text-xs mt-0.5">{card.sub}</p>
                  <button className="mt-2 text-[#00c8ff] text-xs hover:underline">
                    find out more
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SPINEOR ENTERPRISES */}
      <section className="relative overflow-hidden bg-white border-t border-[#e5e7eb]">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10 items-stretch">
            <div className="py-12 md:py-[110px] md:pr-10">
              <div className="flex items-center gap-4 mb-6">
                <DotsAccent />
              </div>
              <h2 className="text-[32px] md:text-[48px] tracking-[-2px] leading-[34px] md:leading-[50px] text-[#0f1941]">
                spineor enterprises.
              </h2>
              <p className="text-base text-gray-600 mt-5 max-w-md leading-relaxed">
                Spineor Enterprise is our global solutions division designed for
                large, complex organisations. From RPO and MSP to workforce analytics
                and advisory, we partner with enterprise clients to transform their
                talent strategy at scale.
              </p>
              <Link to="/for_employer/enterprise">
                <button className="mt-8 h-[52px] px-8 border-2 border-[#0f1941] text-[#0f1941] text-base hover:bg-[#0f1941] hover:text-white transition rounded">
                  find out more
                </button>
              </Link>
            </div>
            <div className="md:order-2">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80"
                alt="spineor enterprises"
                className="object-cover w-full md:w-1/2 right-0 top-0 bottom-0 md:absolute h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* LOOKING FOR SOLUTIONS */}
      <section className="bg-[#0b1f4d] text-white py-10 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-xs text-[#00c8ff] uppercase tracking-widest mb-3">looking for solutions?</p>
              <h2 className="text-[30px] md:text-[44px] tracking-[-2px] leading-[32px] md:leading-[46px]">
                tell us a few details, we'll take care of hiring, and without obligation.
              </h2>
              <Link to="/for_employer/callback">
                <button className="mt-8 h-[52px] px-8 border-2 border-white text-white text-base hover:bg-white hover:text-[#0b1f4d] transition rounded">
                  connect with us
                </button>
              </Link>
            </div>
            <div className="hidden md:block" />
          </div>
        </div>
      </section>

      {/* WORKFORCE INSIGHTS NEWSLETTER */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-[28px] md:text-[40px] tracking-[-1.5px] leading-[32px] md:leading-[44px] text-[#0f1941]">
                workforce insights
                <br />delivered to your
                <br />inbox.
              </h2>
              <p className="text-base text-gray-500 mt-5 max-w-md leading-relaxed">
                Stay ahead of the market. Our newsletter delivers the latest hiring
                trends, salary benchmarks, talent insights, and workforce strategy
                tips — straight to your inbox every month.
              </p>
              <div className="flex mt-8 max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your email address"
                  className="flex-1 border border-[#cfd4dc] px-4 h-12 text-sm bg-white focus:outline-none focus:border-[#2175d9]"
                />
                <button className="h-12 px-6 bg-[#2175d9] text-white text-sm hover:bg-[#185ec0] transition whitespace-nowrap">
                  subscribe
                </button>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <EnvelopeSVG />
            </div>
          </div>
        </div>
      </section>

      
      {/* OUR PRODUCTS */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[28px] md:text-[40px] tracking-[-1.5px] leading-[32px] md:leading-[44px] text-[#0f1941] mb-10">
            our products.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {productCards.map((card) => (
              <div
                key={card.title}
                className="border border-[#e5e7eb] p-8 hover:border-[#2175d9] hover:shadow-md transition-all group cursor-pointer"
              >
                <div className="mb-5 group-hover:scale-105 transition-transform duration-200 w-fit">
                  {card.icon}
                </div>
                <h3 className="text-lg font-semibold text-[#0f1941] mb-3">{card.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5">{card.desc}</p>
                <Link to={card.href}>
                  <button className="text-sm text-[#2175d9] underline underline-offset-4 hover:text-[#175197] transition">
                    {card.cta}
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0b1f4d] text-white py-14 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {footerCols.map((col) => (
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
          © Spineor India. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default OurSolutions;
