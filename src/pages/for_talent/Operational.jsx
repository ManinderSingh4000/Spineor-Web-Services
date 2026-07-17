import React, { useState } from "react";
import { Link } from "react-router-dom";
import Sonic_Wave_Logo from "../find_a_job/professional_jobs/sonic_wave";
import Phone_Freq from "./operational/phone";
import GPS_Comp from "./operational/gps";
import { logNavigation } from "../../utils/navigationLogger";

const OperationalHeroImg = "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80";
const PartnerImg = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80";
const NewsletterImg = "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80";

const articleCards = [
  {
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80",
    category: "engineering",
    title: "engineering roles.",
    path : "operational/engineering"
  },
  {
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80",
    category: "manufacturing",
    title: "manufacturing roles.",
    path : "operational/manufacturing"

  },
  {
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80",
    category: "supply chain",
    title: "supply chain & logistics.",
    path : "operational/supply_chain"

  },
];

const insightCards = [
  {
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80",
    category: "productivity",
    title: "rockstars' net.",
  },
  {
    image: "https://images.unsplash.com/photo-1543269664-56d93c1b41a6?w=400&q=80",
    category: "leadership",
    title: "the future of effective conversations.",
  },
  {
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80",
    category: "career",
    title: "challenges in the workplace.",
  },
  {
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80",
    category: "teamwork",
    title: "building great teams in operational environments.",
  },
  {
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80",
    category: "workplace",
    title: "challenges transform the way we work.",
  },
  {
    image: "https://images.unsplash.com/photo-1560472354-b33ff0ad82a3?w=400&q=80",
    category: "insights",
    title: "upcoming roles in manufacturing and sustainable growth.",
  },
];




const Operational = () => {
  const [jobIndex, setJobIndex] = useState(0);
  const [email, setEmail] = useState("");


  return (
    <div className="w-full flex flex-col">

      {/* HERO */}
      <section className="bg-[#0b1f4d] text-white py-12 md:py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <h1 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">
                operational careers with spineor.
              </h1>
              <p className="text-lg text-gray-200 mt-5">
                We help talented individuals like you find fulfilling operational
                roles in engineering, manufacturing, and supply chain across India.
              </p>
              <div className="flex gap-4 mt-8 flex-wrap">
                <Link
                  to="/jobs"
                  onClick={() =>
                    logNavigation(
                      "operational_explore_available_jobs",
                      "/jobs",
                    )
                  }
                  className="h-[60px] min-w-[200px] text-lg leading-[56px] px-8 border-2 border-white text-white hover:bg-white hover:text-[#175197] rounded text-center inline-flex items-center justify-center"
                >
                  explore available jobs
                </Link>
                <Link
                  to="/find_a_job"
                  onClick={() =>
                    logNavigation("operational_submit_resume", "/find_a_job")
                  }
                  className="h-[60px] min-w-[190px] text-lg leading-[56px] px-8 border-2 border-white text-white hover:bg-white hover:text-[#175197] rounded text-center inline-flex items-center justify-center"
                >
                  submit your resume
                </Link>
              </div>
            </div>
            <div className="w-full max-w-[520px] md:max-w-none justify-self-center">
              <Sonic_Wave_Logo />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT OPERATIONAL ROLES */}
      <section className="relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div className="md:order-1">
              <img
                src={OperationalHeroImg}
                alt="operational roles"
                className="object-cover w-full md:w-1/2 left-0 top-0 bottom-0 md:absolute h-full"
              />
            </div>
            <div className="py-10 md:py-[130px] md:pl-30 md:col-start-2">
              <h2 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px] text-[#0f1941]">
                about operational roles.
              </h2>
              <p className="text-lg text-gray-700 mt-5">
                Operational careers aren’t just about tasks; they’re about making a difference. Whether you’re fixing machinery, managing a team, or serving customers, your work contributes to something larger—a fast-paced, smoothly functioning world. In this world, you're looking for more than just job opportunities. 
              </p>
              <p className="text-lg text-gray-700 mt-4">
               You value time and efficiency in your job search, seeking not just any role, but the right fit that matches your skills and aspirations, precisely when you need it.
              </p>
              <div className="flex gap-3 mt-8">
                <Link
                  to="/find_a_job"
                  onClick={() =>
                    logNavigation("operational_discover_more", "/find_a_job")
                  }
                  className="h-[44px] px-6 border-2 border-[#0f1941] text-[#0f1941] hover:bg-[#0f1941] hover:text-white text-sm rounded transition inline-flex items-center justify-center"
                >
                  discover more
                </Link>
                
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNER FOR TALENT */}
      <section className="relative overflow-hidden bg-[#0b1f4d]">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div className="md:order-2">
              <img
                src={PartnerImg}
                alt="partner for talent"
                className="object-cover w-full md:w-1/2 right-0 top-0 bottom-0 md:absolute h-full"
              />
            </div>
            <div className="py-10 md:py-[130px] md:pr-30">
              <h2 className="text-[40px] md:text-[60px] text-white tracking-[-3px] leading-[40px] md:leading-[60px]">
                partner for talent.
              </h2>
              <p className="text-lg text-white mt-5">
                Spineor recognizes the need for an efficient and tailored approach to your operations career path, offering comprehensive solutions rooted in global best practices. With our blend of HR expertise, deep market insights, and personalized delivery capabilities, we stand apart as your ally in navigating the operational talent landscape. 
              </p>
              <p className="text-lg text-gray-300 mt-4">
                With us, you have access to the finest matching solutions for all your career needs in operations roles, and crafting a fulfilling operational career path.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LEARN MORE ABOUT OPERATIONAL CAREERS */}
      <section className="bg-[#f3f3f1] py-10 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-[34px] md:text-[44px] tracking-[-2px] leading-[36px] md:leading-[46px] text-[#0f1941]">
              learn more about operational careers.
            </h2>
          </div>
          <p className="text-gray-600 text-base mb-3">
            Through our operational talent solutions, we connect you with roles that not only match your skills but also fuel your career growth in:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
            {articleCards.map((item, index) => (
              <article key={index} className="cursor-pointer group">
                <a href={item.path}>
                  <div className="overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest mt-3">{item.category}</p>
                  <p className="text-base text-[#0f1941] mt-1 font-medium leading-6 group-hover:text-[#2175d9] transition-colors">
                    {item.title}
                  </p>
                </a>
                
              </article>
            ))}
          </div>
        </div>
      </section>

      
      {/* NEWSLETTER / WORKFORCE INSIGHTS */}
      <section className="relative overflow-hidden bg-[#0b1f4d]">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div className="py-12 md:py-[100px] md:pr-30">
              <h2 className="text-[40px] md:text-[54px] text-white tracking-[-3px] leading-[40px] md:leading-[56px]">
                workforce insights delivered to your inbox.
              </h2>
              <p className="text-lg text-gray-300 mt-5 max-w-lg">
                There's always a development you need to know about in the world of
                work. Let us help you stay up to date. Sign up for our newsletter to
                obtain tips on topics like salary trends, job market insights and
                expert career advice.
              </p>
              <div className="flex mt-8 max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your email address"
                  className="w-full border border-white/30 bg-white/10 text-white placeholder:text-gray-400 px-4 h-12 text-sm focus:outline-none focus:border-white"
                />
                <button className="h-12 px-6 bg-[#2175d9] text-white text-sm hover:bg-[#185ec0] transition whitespace-nowrap">
                  subscribe
                </button>
              </div>
              <div className="md:order-2">
              <img
                src={NewsletterImg}
                alt="workforce insights"
                className="object-cover w-full md:w-1/2 right-0 top-0 bottom-0 md:absolute h-full"
              />
            </div>
            </div>
          </div>
        </div>
      </section>

      

      
      {/* FAQ */}
      <section className="bg-[#0b1f4d] text-white py-14 mt-1 md:py-18">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px] mb-6">
                frequently asked questions and answers.
              </h3>
              <p className="text-lg text-gray-200 max-w-xl">
                Get quick answers on operational hiring, application tips, and career
                development guidance from our specialist consultants.
              </p>
              <Link
                to="/faqs"
                onClick={() =>
                  logNavigation("operational_learn_more_faqs", "/faqs")
                }
                className="h-[60px] min-w-[150px] text-lg leading-[56px] px-8 border-2 border-white text-white hover:bg-white hover:text-[#175197] rounded mt-8 inline-flex items-center justify-center"
              >
                learn more
              </Link>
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

export default Operational;
