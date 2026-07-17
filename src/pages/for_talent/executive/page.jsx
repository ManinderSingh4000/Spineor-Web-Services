import React from "react";
import { Link } from "react-router-dom";
import Sonic_Wave_Logo from "../../find_a_job/professional_jobs/sonic_wave";
import Talent_Pool from "../../../assets/Services/talent_pool.jpg";
import Phone_Freq from "../operational/phone";
import GPS_Comp from "../operational/gps";

const HeroImage = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80";
const TalentImage = "https://images.unsplash.com/photo-1560472354-b33ff0ad82a3?w=800&q=80";
const ArticleImageOne = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80";
const ArticleImageTwo = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80";
const ArticleImageThree = "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80";

const latestJobs = [
  {
    id: 202,
    title: "executive assistant to ceo",
    location: "new delhi, india",
    type: "temporary",
    date: "posted 27 march 2026",
  },
  {
    id: 901,
    title: "chief strategy officer",
    location: "mumbai, maharashtra",
    type: "permanent",
    date: "posted 27 march 2026",
  },
];

const articleCards = [
  { image: ArticleImageOne, title: "how to build executive presence in interviews." },
  { image: ArticleImageTwo, title: "top leadership skills employers are looking for." },
  { image: ArticleImageThree, title: "cxo hiring trends to watch this year." },
  
];

const sectionLinks = [
  { label: "our latest jobs", href: "/jobs" },
  { label: "join our talent pool", href: "/submit-a-resume" },
  { label: "latest executive insights", href: "/career_advice" },
];

const ExecutiveCxo = () => {
  return (
    <div className="w-full flex flex-col">
      <section id="top" className="bg-[#0b1f4d] text-white py-12 md:py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <h1 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">
                find your next CXO 
              <br />
              <span>role</span>
                
              </h1>
              <p className="text-lg text-gray-200 mt-5">
                As your trusted career partner, we simplify your job search by connecting you with top employers. With our success in executive hiring, we help you achieve your career goals.
              </p>
              <div className="flex gap-4 mt-8 flex-wrap">
                <a
                  href="/jobs"
                  className="h-[60px] min-w-[200px] text-lg leading-[56px] px-8 border-2 border-white text-white hover:bg-white hover:text-[#175197] rounded text-center"
                >
                  explore available jobs
                </a>
                <a
                  href="/submit-a-resume"
                  className="h-[60px] min-w-[190px] text-lg leading-[56px] px-8 border-2 border-white text-white hover:bg-white hover:text-[#175197] rounded text-center"
                >
                  submit your resume
                </a>
              </div>
            </div>
            <div className="w-full max-w-[520px] md:max-w-none justify-self-center">
              <Sonic_Wave_Logo />
            </div>
          </div>
        </div>
      </section>

      <section id="latest-jobs" className="bg-[#f3f3f1] py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-[40px] md:text-[50px] tracking-[-2px] leading-[42px] md:leading-[52px] text-[#0f1941]">
              our latest jobs in executive hiring.
            </h2>
            <Link
              to="/jobs"
              className="hidden md:block text-[#0f1941] text-lg underline underline-offset-4 hover:text-[#2175d9]"
            >
              see all jobs
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {latestJobs.map((job, index) => (
              <article
                key={index}
                className="bg-white rounded-sm p-7 border border-[#e5e7eb] min-h-[240px] flex flex-col"
              >
                <div className="flex justify-between items-start mb-5">
                  <Link
                    to={`/job-details/${job.id}`}
                    aria-label={`Open jobs listing for ${job.title}`}
                    className="text-[24px] leading-[32px] text-[#2175d9] capitalize hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2175d9] rounded"
                  >
                    {job.title}
                  </Link>
                  <button
                    type="button"
                    aria-label={`Save ${job.title} job`}
                    className="text-gray-400 text-[30px] leading-[22px] hover:text-[#e74536] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2175d9] rounded"
                  >
                    ♡
                  </button>
                </div>

                <div className="text-[#5c6b80] space-y-2 text-base mb-8">
                  <p>{job.location}</p>
                  <p>{job.type}</p>
                </div>

                <div className="flex justify-between items-center mt-auto">
                  <span className="text-sm text-[#6c738d]">{job.date}</span>
                  <Link
                    to={`/job-details/${job.id}`}
                    aria-label={`More details about ${job.title} job`}
                    className="text-[#6c738d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2175d9] rounded"
                  >
                    ⓘ
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


      <section id="talent-pool" className="relative overflow-hidden bg-[#0b1f4d]">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div className="md:order-2">
              <img
                src={Talent_Pool}
                alt="Join executive talent pool"
                className="object-cover w-full md:w-1/2 right-0 top-0 bottom-0 md:absolute h-full"
              />
            </div>
            <div className="py-12 md:py-[130px] md:pr-30">
              <h2 className="text-[40px] md:text-[60px] text-white tracking-[-3px] leading-[40px] md:leading-[60px]">
                join our talent pool for future opportunities in CXO roles.
              </h2>
              <p className="text-lg text-white mt-5 max-w-2xl">
                Submit your profile and resume to stay visible for upcoming
                leadership mandates. Our specialist consultants will reach out
                when a fitting role opens.
              </p>
              <button className="h-[60px] min-w-[200px] text-lg leading-[56px] px-8 border-2 border-white text-white hover:bg-white hover:text-[#175197] rounded mt-8">
               <Link to="/submit-a-resume">
                submit resume now
               </Link>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="latest-articles" className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[34px] md:text-[44px] tracking-[-2px] leading-[36px] md:leading-[46px] text-[#0f1941]">
              latest executive insights
            </h3>
            <button className="text-[#0f1941] text-base underline underline-offset-4 hover:text-[#2175d9]">
              see all articles
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {articleCards.map((item, index) => (
              <article key={index}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-36 md:h-40 object-cover rounded-sm"
                />
                <p className="text-sm text-[#0f1941] mt-3 leading-6">{item.title}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq-section" className="bg-[#0b1f4d] text-white py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px] mb-6">
                frequently asked questions and answers.
              </h3>
              <p className="text-lg text-gray-200 max-w-xl">
                Get quick answers on executive hiring, interview support, and
                career transition guidance from our specialists.
              </p>
              <button className="h-[60px] min-w-[150px] text-lg leading-[56px] px-8 border-2 border-white text-white hover:bg-white hover:text-[#175197] rounded mt-8">
                learn more
              </button>
            </div>
            <div className="justify-self-center md:justify-self-end">
              <Phone_Freq />
            </div>
          </div>
        </div>
      </section>

      <section id="locations" className="bg-[#f3f3f1] py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px] text-[#0f1941]">
                we'd love to have you over.
              </h3>
              <p className="text-lg text-gray-600 mt-4">find an office close to you.</p>
              <div className="flex mt-8 max-w-md">
                <input
                  type="text"
                  placeholder="postcode / city"
                  className="w-full border border-[#cfd4dc] px-4 h-12 text-sm bg-white"
                />
                <button className="h-12 w-12 bg-[#2175d9] text-white">→</button>
              </div>
            </div>
            <div className="justify-self-center md:justify-self-end">
              <GPS_Comp />
            </div>
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default ExecutiveCxo;