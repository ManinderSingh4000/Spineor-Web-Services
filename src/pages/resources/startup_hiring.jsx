import React from "react";

const StartupHiring = () => {
  return (
    <div className="w-full">

      {/* HERO */}
      <section className="bg-[#0f2147] text-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 gap-8 items-center">

          <div>
            <p className="text-sm opacity-70 mb-4">
              home / hr news / workforce insights / startup hiring
            </p>

            <h1 className="text-4xl font-semibold mb-4 leading-snug">
              spineor - FICCI
              <span className="text-blue-400 block mt-1">
                startup hiring trends report 2023.
              </span>
            </h1>

            <p className="text-gray-300 max-w-md mb-8">
              The 'Startup Hiring Trends 2023' report aims to gather
              insights on hiring and firing trends, talent acquisition
              and retention strategies in startups in India.
            </p>

            <button className="border border-white text-white px-6 py-2 hover:bg-white hover:text-[#0f2147] transition-colors">
              download report
            </button>
          </div>

          <div className="hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
              alt="startup hiring trends"
              className="w-full h-72 object-cover rounded-lg"
            />
          </div>

        </div>
      </section>



      {/* REPORT CONTENT */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-16 items-center">

        <div>
          <p className="text-gray-400 mb-3 text-sm font-medium tracking-wide uppercase">
            2023.
          </p>

          <h2 className="text-3xl font-semibold mb-6 text-gray-800">
            startup hiring trends report.
          </h2>

          <p className="text-gray-600 mb-5 leading-relaxed">
            The Federation of Indian Chambers of Commerce and Industry
            (FICCI) in partnership with Spineor India conducted a survey
            to understand and analyze hiring trends for startups in India.
          </p>

          <ul className="list-disc pl-5 text-gray-600 space-y-3 leading-relaxed">
            <li>
              Nearly 80% of early-stage startups with employee strength
              less than twenty are looking to increase their workforce.
            </li>
            <li>
              92% startups stated hiring decisions will be driven by
              new project orders and expansion strategies.
            </li>
            <li>
              32% foresee increasing hiring by over 30%. Once day passes
              without a vacancy solution, revenue opportunity may be lost.
            </li>
            <li>
              Sectors showing highest hiring intent include healthcare,
              aerospace & defence and energy.
            </li>
            <li>
              38% startups mentioned that they will hire at junior level
              positions to maintain a sustainable and agile workforce.
            </li>
          </ul>
        </div>

        <img
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80"
          alt="startup hiring professional"
          className="rounded-lg w-full h-[420px] object-cover"
        />

      </section>



      {/* LEAD FORM */}
      <section className="bg-gray-100 py-10 md:py-16">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">

          <div>
            <h3 className="text-2xl font-semibold mb-4 text-gray-800">
              startup hiring trends report 2023.
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Fill in your details to download the full report and get
              exclusive access to startup hiring trend insights for India.
            </p>
          </div>

          <form className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First name"
              className="border bg-white p-3 col-span-1 focus:outline-none focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Last name"
              className="border bg-white p-3 col-span-1 focus:outline-none focus:border-blue-500"
            />
            <input
              type="email"
              placeholder="Business Email"
              className="border bg-white p-3 col-span-2 focus:outline-none focus:border-blue-500"
            />
            <input
              type="tel"
              placeholder="Phone number"
              className="border bg-white p-3 col-span-1 focus:outline-none focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Company name"
              className="border bg-white p-3 col-span-1 focus:outline-none focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Designation"
              className="border bg-white p-3 col-span-2 focus:outline-none focus:border-blue-500"
            />

            <div className="col-span-2 flex items-start gap-3">
              <input type="checkbox" className="mt-1 accent-blue-600" />
              <label className="text-sm text-gray-600 leading-relaxed">
                I would like to receive email notifications once a month
                with the latest workforce insights blog.
              </label>
            </div>

            <div className="col-span-2">
              <button
                type="submit"
                className="border border-blue-600 text-blue-600 px-8 py-2 hover:bg-blue-600 hover:text-white transition-colors"
              >
                Submit
              </button>
            </div>
          </form>

        </div>
      </section>



      {/* REFERENCE CHECK CTA */}
      <section className="grid md:grid-cols-2 min-h-[400px]">

        <div className="bg-[#0f2147] text-white p-12 md:p-16 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold mb-6 leading-snug">
            what is a reference check
            and why are they important?
          </h2>

          <p className="text-gray-300 mb-8 leading-relaxed">
            To make the most of your reference checking process,
            it's important to understand what this recruitment
            tool is and how it helps choose the right candidates
            to offer the right job.
          </p>

          <div>
            <button className="border border-white text-white px-6 py-2 hover:bg-white hover:text-[#0f2147] transition-colors">
              read more
            </button>
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80"
          alt="reference check professional"
          className="w-full h-full object-cover min-h-[300px]"
        />

      </section>



      {/* FINAL DOWNLOAD CTA */}
      <section className="py-10 md:py-16 bg-gray-50 text-center px-6">
        <h2 className="text-3xl font-semibold mb-4 text-gray-800">
          what questions to ask during a reference check.
        </h2>

        <p className="text-blue-600 text-xl mb-8 font-medium">
          download your copy of our list of reference checking questions today.
        </p>

        <button className="border border-blue-600 text-blue-600 px-8 py-2 hover:bg-blue-600 hover:text-white transition-colors">
          download now
        </button>
      </section>

    </div>
  );
};

export default StartupHiring;
