import React, { useState } from "react";
import VideoImage from "../../assets/Services/img-1.jpg";
import TeamImage from "../../assets/Services/img-2.jpg";
import BrandingImage from "../../assets/techbranding.jpg";
import AwardImage from "../../assets/fullrecruitment.jpg";
import NewsletterImage from "../../assets/RecruitmentExcellenceReimagined.jpg";

const reports = ["rebr 2025", "rebr 2024", "rebr 2023", "rebr 2022"];

const EmployerBrandResearch = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full">

      {/* HERO */}
      <section className="bg-[#0f2147] text-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 gap-8 items-center">

          <div>
            <p className="text-sm mb-4 opacity-80">
              home / hr news / workforce insights / employer brand research
            </p>

            <h1 className="text-4xl font-semibold mb-4">
              employer brand research
              <span className="text-blue-400 block">
                be a talent magnet.
              </span>
            </h1>

            <p className="text-gray-300 max-w-md">
              Employer perception of an organization’s culture
              determines its reputation in the talent market.
            </p>
          </div>

          <div className="text-right">
            <button className="border px-6 py-2">
              download reports
            </button>
          </div>

        </div>
      </section>



      {/* CTA SECTION */}
      <section className="bg-gray-100 py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 items-center">

          <h2 className="text-3xl font-semibold text-gray-700">
            celebrate India’s top employers with spineor
            <span className="text-blue-600 block">
              join us for insights, recognition, and more.
            </span>
          </h2>

          <div className="text-right">
            <button className="border border-blue-600 text-blue-600 px-6 py-2">
              register now
            </button>
          </div>

        </div>
      </section>



      {/* REPORTS ACCORDION */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-12">

        <h3 className="text-lg font-semibold">
          spineor employer brand research reports
        </h3>

        <div className="space-y-4">

          {reports.map((report, index) => (

            <div
              key={index}
              className="border-b pb-4 cursor-pointer"
              onClick={() => toggleAccordion(index)}
            >

              <div className="flex justify-between items-center">

                <p className="text-gray-700 capitalize">
                  {report}
                </p>

                <span className="text-xl">
                  {openIndex === index ? "-" : "+"}
                </span>

              </div>

              {openIndex === index && (
                <p className="text-sm text-gray-500 mt-3">
                  Download the Spineor Employer Brand Research report.
                </p>
              )}

            </div>

          ))}

        </div>

      </section>



      {/* SECTION 1 */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-16 items-center">

        <div>

          <h2 className="text-3xl font-semibold mb-4">
            be a talent magnet,
            build a standout brand
          </h2>

          <p className="text-gray-600 mb-6">
            Employees are drawn to great work cultures,
            not companies. Employer perception determines
            an organization’s reputation in the talent market.
          </p>

        </div>

        <img
          src={VideoImage}
          alt="video"
          className="rounded-lg"
        />

      </section>



      {/* SECTION 2 */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-16 items-center">

        <img
          src={TeamImage}
          alt="team"
          className="rounded-lg"
        />

        <div>

          <h2 className="text-3xl font-semibold mb-4">
            spineor employer brand research (REBR)
          </h2>

          <p className="text-gray-600 mb-6">
            The most comprehensive independent employer
            brand research in the world.
          </p>

          <button className="border px-6 py-2">
            learn more
          </button>

        </div>

      </section>



      {/* SECTION 3 */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-16 items-center">

        <div>

          <h2 className="text-3xl font-semibold mb-4">
            why employer branding?
          </h2>

          <p className="text-gray-600 mb-6">
            Offering an outstanding package is not enough
            to attract good talent. Employer branding
            helps companies stand out.
          </p>

          <button className="border px-6 py-2">
            download report
          </button>

        </div>

        <img
          src={BrandingImage}
          alt="branding"
          className="rounded-lg"
        />

      </section>



      {/* SECTION 4 */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-16 items-center">

        <img
          src={AwardImage}
          alt="award"
          className="rounded-lg"
        />

        <div>

          <h2 className="text-3xl font-semibold mb-4">
            recognizing the best of the best
          </h2>

          <p className="text-gray-600 mb-6">
            Each year, Spineor recognizes leading
            brands that stand out as employers.
          </p>

          <button className="border px-6 py-2">
            view winners
          </button>

        </div>

      </section>



      {/* NEWSLETTER */}
      <section className="bg-gray-100 py-10 md:py-16">

        <div className="max-w-7xl mx-auto px-4 lg:px-5 grid md:grid-cols-2 gap-16 items-center">

          <img
            src={NewsletterImage}
            alt="newsletter"
            className="rounded-lg"
          />

          <div>

            <h2 className="text-3xl font-semibold mb-4">
              workforce insights
              delivered to your inbox.
            </h2>

            <p className="text-gray-600 mb-6">
              Sign up to the monthly workforce insights
              newsletter and stay updated with recruitment
              trends and reports.
            </p>

            <button className="border px-6 py-2">
              subscribe
            </button>

          </div>

        </div>

      </section>

    </div>
  );
};

export default EmployerBrandResearch;
