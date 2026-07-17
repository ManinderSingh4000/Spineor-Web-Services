import React from "react";
import { Link } from "react-router-dom";
import { logNavigation } from "../../utils/navigationLogger";

const Edi = () => {
  return (
    <div className="w-full font-sans text-[#0f2147]">

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl font-bold leading-tight mb-6">
            equity, diversity, inclusion &amp; belonging at spineor india
          </h1>
          <p className="text-gray-600 leading-7 mb-8">
            At Spineor, we believe diversity drives innovation and success. We strive to
            create an inclusive culture where everyone feels valued, respected, and
            empowered to contribute their best.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/resources/edi-reports"
              onClick={() =>
                logNavigation("edi_diversity_reports", "/resources/edi-reports")
              }
            >
              <button className="border border-[#0f2147] px-6 py-2 text-sm font-medium hover:bg-[#0f2147] hover:text-white transition-colors">
              diversity reports
              </button>
            </Link>
            <Link
              to="/resources/edi-reports"
              onClick={() =>
                logNavigation("edi_our_initiatives", "/resources/edi-reports")
              }
            >
              <button className="border border-[#0f2147] px-6 py-2 text-sm font-medium hover:bg-[#0f2147] hover:text-white transition-colors">
              our initiatives
              </button>
            </Link>
          </div>
        </div>

        {/* Overlapping circles */}
        <div className="relative h-64 flex items-center justify-center">
          <div className="absolute w-36 h-36 rounded-full bg-yellow-400 opacity-90" style={{ top: "16px", left: "80px" }} />
          <div className="absolute w-36 h-36 rounded-full bg-blue-500 opacity-80" style={{ top: "16px", right: "80px" }} />
          <div className="absolute w-36 h-36 rounded-full bg-[#0f2147] opacity-90" style={{ bottom: "8px", left: "50%", transform: "translateX(-50%)" }} />
        </div>
      </section>

      {/* ── PROMISE OF BELONGINGNESS ─────────────────────────────── */}
      <section className="bg-[#0f2147] text-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">
              promise of belongingness at spineor
            </h2>
            <p className="text-gray-300 leading-7">
              We focus on fostering an inclusive workplace where individuals from diverse
              backgrounds feel empowered to thrive. Our commitment goes beyond policy —
              it is embedded in our culture and lived every day.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white text-[#0f2147] p-8 rounded">
              <h3 className="text-lg font-bold mb-3">equity at work</h3>
              <p className="text-sm text-gray-600 leading-6">
                We strive to create fair opportunities, equal representation, and strong
                support networks across the organisation.
              </p>
            </div>
            {/* Venn diagram */}
            <div className="relative h-48 flex items-center justify-center">
              <div className="absolute w-20 h-20 rounded-full bg-yellow-400 opacity-80" style={{ top: "12px", left: "18px" }} />
              <div className="absolute w-20 h-20 rounded-full bg-blue-400 opacity-80" style={{ top: "12px", right: "18px" }} />
              <div className="absolute w-20 h-20 rounded-full bg-red-400 opacity-80" style={{ bottom: "12px", left: "50%", transform: "translateX(-50%)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── KEY DIFFERENTIATORS ──────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">key differentiators</p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {[
            { bg: "bg-yellow-400", title: "safe & healthy workplace", textColor: "text-[#0f2147]" },
            { bg: "bg-red-500",    title: "inclusive culture",        textColor: "text-white" },
            { bg: "bg-gray-100",   title: "empowering communities",   textColor: "text-[#0f2147]" },
          ].map(({ bg, title, textColor }, i) => (
            <div key={i} className={`${bg} rounded overflow-hidden min-h-[220px] flex flex-col`}>
              <div className="p-8 flex-1">
                <h3 className={`font-bold text-lg ${textColor}`}>{title}</h3>
              </div>
              <div className={`${bg === "bg-yellow-400" ? "bg-yellow-300" : bg === "bg-red-500" ? "bg-red-400" : "bg-gray-200"} h-28 flex items-center justify-center`}>
                <div className="w-12 h-12 rounded-full bg-white/30" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ACHIEVEMENTS ─────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 border-t border-gray-100">
        <h2 className="text-xl font-bold mb-10">our achievements speak for us</h2>
        <div className="flex gap-5 overflow-x-auto pb-4">
          {[
            { bg: "bg-yellow-400",  lines: ["ET Best", "Workplaces", "2022"] },
            { bg: "bg-blue-600",    lines: ["Great Place", "to Work", "2023"] },
            { bg: "bg-red-500",     lines: ["Best", "Workplaces", "for Women"] },
            { bg: "bg-yellow-500",  lines: ["Top Employer", "India", "2023"] },
            { bg: "bg-[#0f2147]",   lines: ["Diversity &", "Inclusion", "Award"] },
          ].map(({ bg, lines }, i) => (
            <div key={i} className={`${bg} min-w-[140px] h-52 rounded flex-shrink-0 flex flex-col items-center justify-center text-white font-bold text-center p-4 text-sm leading-6`}>
              {lines.map((l, j) => <span key={j}>{l}</span>)}
            </div>
          ))}
        </div>
      </section>

      {/* ── PHOTO + STORIES GRID ─────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16">
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {["DEI Team", "Workshops", "Events"].map((label, i) => (
            <div key={i} className="bg-gray-200 rounded-sm h-52 flex items-center justify-center text-gray-500 text-sm">
              [{label}]
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            { heading: "building bridges through inclusion", sub: "How our teams come together to foster belonging for every individual across all levels." },
            { heading: "empowering women in leadership",     sub: "Spotlight on the programmes that are driving gender equity and representation at Spineor India." },
          ].map(({ heading, sub }, i) => (
            <div key={i} className="flex flex-col">
              <div className="bg-gray-200 rounded-sm h-44 flex items-center justify-center text-gray-500 text-sm mb-4">
                [story photo {i + 1}]
              </div>
              <h3 className="font-bold text-[#0f2147] mb-2">{heading}</h3>
              <p className="text-gray-600 text-sm leading-6 mb-3">{sub}</p>
              <a href="#" className="text-blue-600 text-sm font-medium hover:underline">read more →</a>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW WE CAN HELP — BLUE ───────────────────────────────── */}
      <section className="bg-blue-600 text-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid md:grid-cols-2 gap-10 items-center mb-12">
            <h2 className="text-2xl font-bold leading-snug">
              learn more about how spineor can help you
            </h2>
            <p className="text-blue-100 leading-7">
              Our employee resource groups and programmes are designed to create a
              truly inclusive experience for everyone at Spineor India.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "society forward", icon: "🌍" },
              { label: "rainbow forward", icon: "🌈" },
              { label: "women forward",   icon: "♀" },
              { label: "access forward",  icon: "♿" },
            ].map(({ label, icon }, i) => (
              <div key={i} className="bg-blue-700 hover:bg-blue-800 transition p-6 rounded text-center cursor-pointer">
                <div className="text-3xl mb-3">{icon}</div>
                <p className="font-semibold text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMUNITY PARTNERS ───────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-8">our community partners</p>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {["SANE", "Care Forward", "Pride Network", "Allies Network"].map((label, i) => (
            <div key={i} className="border border-gray-200 rounded p-8 flex flex-col items-center gap-4 hover:shadow-md transition">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-lg font-bold text-gray-500">
                {label[0]}
              </div>
              <p className="font-semibold text-sm text-center text-[#0f2147]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── INCLUDED WITH HEART ──────────────────────────────────── */}
      <section className="bg-blue-600 text-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">included with heart</h2>
            <p className="text-blue-100 leading-7 mb-8">
              At Spineor India, every person matters. We ensure each team member
              feels included, celebrated, and heard throughout their entire journey
              with us — from day one and beyond.
            </p>
            <a href="#" className="underline text-sm font-medium hover:text-yellow-300 transition">
              learn more
            </a>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-36 h-36 rounded-full bg-red-500 flex items-center justify-center shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16">
        <div className="grid md:grid-cols-3 divide-x divide-gray-200 text-center">
          {[
            { stat: "48%",  label: "women in leadership roles" },
            { stat: "12+",  label: "DEI initiatives launched" },
            { stat: "95%",  label: "employees feel included" },
          ].map(({ stat, label }, i) => (
            <div key={i} className="px-8 py-4">
              <div className="text-5xl font-bold text-[#0f2147] mb-3">{stat}</div>
              <p className="text-gray-500 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────── */}
      <section className="bg-gray-50 py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <h2 className="text-xl font-bold mb-10">what our employees say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Priya Sharma",  role: "Senior Consultant",   quote: "Being part of Spineor India has been transformative. The inclusive culture here empowers me to be my authentic self every day." },
              { name: "Arjun Mehta",   role: "Talent Advisor",       quote: "The ERGs at Spineor have given me a community where I feel truly seen and supported. It's more than a workplace — it's family." },
              { name: "Sneha Kapoor",  role: "Delivery Manager",     quote: "Spineor's commitment to equity is not just talk. I've seen real programmes that create lasting change for underrepresented groups." },
            ].map(({ name, role, quote }, i) => (
              <div key={i} className="bg-white p-8 rounded shadow-sm">
                <p className="text-gray-600 text-sm leading-7 italic mb-6">"{quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-500 font-bold">
                    {name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-[#0f2147] text-sm">{name}</div>
                    <div className="text-gray-400 text-xs">{role}, Spineor India</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DARK FOOTER CTA ──────────────────────────────────────── */}
      <section className="bg-[#0f2147] text-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6 leading-tight">
              at spineor, diversity and inclusion are not just values — they are our way of life
            </h2>
            <p className="text-gray-300 leading-7 mb-8">
              Join us in building a more equitable future for all. Explore opportunities
              and become part of a truly inclusive organisation.
            </p>
            <Link
              to="/find_a_job"
              onClick={() => logNavigation("edi_explore_jobs", "/find_a_job")}
            >
              <button className="border border-white px-8 py-3 text-sm font-medium hover:bg-white hover:text-[#0f2147] transition-colors">
                explore jobs
              </button>
            </Link>
          </div>
          <div className="bg-gray-700 rounded h-64 flex items-center justify-center text-gray-400 text-sm">
            [CTA image]
          </div>
        </div>
      </section>

    </div>
  );
};

export default Edi;
