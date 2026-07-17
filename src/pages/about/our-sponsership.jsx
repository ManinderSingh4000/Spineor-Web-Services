import React from "react";
import { Link } from "react-router-dom";
import { logNavigation } from "../../utils/navigationLogger";

const OurSponsership = () => {
  return (
    <div className="w-full">

      {/* HERO SECTION */}
      <section className="bg-[#7faab5] py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 items-center">

          <div>
            <p className="text-sm text-gray-700 mb-3">
              home / about us / our sponsorships
            </p>

            <h1 className="text-4xl font-semibold text-[#0f2147] mb-6">
              our sponsorships define who we are.
            </h1>

            <p className="text-gray-700 max-w-md">
              We feel it's important to work alongside likeminded companies
              and lend our expertise to projects that are particularly close
              to our hearts. These purposeful associations help us achieve
              a shared vision.
            </p>
          </div>

          <div className="flex justify-end">
            <Link
              to="/contact"
              onClick={() => logNavigation("our_sponsership_contact_us", "/contact")}
            >
              <button className="border border-[#0f2147] px-6 py-2 text-[#0f2147]">
                contact us
              </button>
            </Link>
          </div>

        </div>
      </section>



      {/* HOCKEY FOUNDATION */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-16 items-center">

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13"
            alt="hockey"
            className="rounded-lg"
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow">
              ▶
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-semibold text-[#0f2147] mb-6">
            hockey goes higher with Spineor India & the hockey foundation.
          </h2>

          <p className="text-gray-600 leading-7">
            We see the bigger picture and take our social responsibility
            seriously. Our business must always benefit the society and
            partnering with hockey goes higher is our way of developing
            the region of the Leh in the district of Ladakh.
          </p>
        </div>

      </section>



      {/* CLIPPER STAD */}
      <section className="grid md:grid-cols-2">

        <div className="bg-gray-100 flex items-center px-12 py-10 md:py-16">

          <div>
            <h2 className="text-3xl font-semibold text-[#0f2147] mb-6">
              clipper stad amsterdam.
            </h2>

            <p className="text-gray-600 mb-6">
              A tribute to the Dutch trading spirit and connection
              to the sea throughout the ages. Clipper stad symbolises
              our aspirations and pride in our global operations.
            </p>

            <button className="border border-blue-500 text-blue-500 px-5 py-2">
              learn more
            </button>
          </div>

        </div>

        <img
          src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
          alt="ship"
          className="w-full h-full object-cover"
        />

      </section>



      {/* VSO */}
      <section className="grid md:grid-cols-2">

        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="community"
          className="w-full h-full object-cover"
        />

        <div className="bg-gray-100 flex items-center px-12 py-10 md:py-16">

          <div>
            <h2 className="text-3xl font-semibold text-[#0f2147] mb-6">
              VSO.
            </h2>

            <p className="text-gray-600 mb-6">
              We have a desire to apply our knowledge and skills
              to help alleviate poverty in communities outside our
              regular remit, and partnering with VSO allows us to do so.
            </p>

            <button className="border border-blue-500 text-blue-500 px-5 py-2">
              learn more
            </button>
          </div>

        </div>

      </section>



      {/* ── LATEST UPDATES ───────────────────────────────────────── */}
      <section className="bg-[#f0ede8] py-10 md:py-16">
        <div className="max-w-5xl mx-auto px-6">

          {/* Header row */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-semibold text-[#0f2147]">latest updates</h2>
            <a href="#" className="text-sm text-gray-500 hover:text-[#0f2147] hover:underline transition-colors">
              see all articles
            </a>
          </div>

          {/* Article grid — 2 rows × 3 cols */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              {
                date: "17 January 2023",
                title: "how to stand out in an interview.",
                img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&q=80",
              },
              {
                date: "17 January 2023",
                title: "5 tips to ace your video interview.",
                img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80",
              },
              {
                date: "12 January 2023",
                title: "prepare answers for tough interview questions.",
                img: "https://images.unsplash.com/photo-1573497491208-6b1acb260507?w=400&q=80",
              },
              {
                date: "11 January 2019",
                title: "5 tips to face an exit interview.",
                img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80",
              },
              {
                date: "11 January 2019",
                title: "top 5 job interview questions you should be prepared to answer.",
                img: "https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=400&q=80",
              },
              {
                date: "28 November 2019",
                title: "4 ways to deal with a counter offer.",
                img: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=400&q=80",
              },
            ].map(({ date, title, img }, i) => (
              <a key={i} href="#" className="group block">
                <div className="overflow-hidden rounded-sm mb-3">
                  <img
                    src={img}
                    alt={title}
                    className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-xs text-gray-400 mb-1">{date}</p>
                <p className="text-sm text-[#0f2147] leading-5 group-hover:underline">{title}</p>
              </a>
            ))}
          </div>

        </div>
      </section>



      {/* ── GET IN TOUCH ─────────────────────────────────────────── */}
      <section className="bg-white py-10 md:py-16">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* Left — text + CTA */}
          <div>
            <h2 className="text-3xl font-semibold text-[#0f2147] leading-tight mb-8">
              get in touch or<br />explore available<br />jobs.
            </h2>
            <Link
              to="/contact"
              onClick={() =>
                logNavigation("our_sponsership_get_in_touch", "/contact")
              }
              className="inline-block border border-[#0f2147] text-[#0f2147] text-xs px-5 py-2 hover:bg-[#0f2147] hover:text-white transition-colors text-center"
            >
              contact us
            </Link>
          </div>

          {/* Right — phone + wifi illustration */}
          <div className="flex items-center justify-center">
            <div className="relative w-40 h-40">
              {/* Wifi arcs */}
              <svg
                viewBox="0 0 160 160"
                className="absolute inset-0 w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Outer arc */}
                <path
                  d="M110 60 Q140 80 110 110"
                  stroke="#3b82f6"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Middle arc */}
                <path
                  d="M115 70 Q135 85 115 102"
                  stroke="#3b82f6"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Inner arc */}
                <path
                  d="M120 78 Q130 88 120 98"
                  stroke="#3b82f6"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>

              {/* Phone body */}
              <div className="absolute left-6 top-4 w-20 h-32 border-4 border-blue-500 rounded-2xl bg-white flex flex-col items-center justify-between py-3">
                {/* Speaker */}
                <div className="w-8 h-1 bg-blue-300 rounded-full" />
                {/* Screen area */}
                <div className="w-14 h-16 bg-blue-50 rounded" />
                {/* Home button dot */}
                <div className="w-3 h-3 rounded-full border-2 border-blue-400" />
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default OurSponsership;