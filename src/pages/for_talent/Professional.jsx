import React, { useState } from "react";
import HeroSection from "./professional/herosection";
import Phone_Freq from "./operational/phone";
import GPS_Comp from "./operational/gps";
import { Link } from "react-router-dom";

const AboutImg = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80";
const PartnerImg = "https://images.unsplash.com/photo-1543269664-56d93c1b41a6?w=800&q=80";
const NewsletterImg = "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80";
const TalentPoolImg = "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80";

const roleCards = [
  {
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80",
    category: "finance",
    title: "financial industry.",
    href: "/for_talent/finance",
  },
  {
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80",
    category: "technology",
    title: "ITES / GCC.",
    href: "/for_talent/ites",
  },
  {
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
    category: "sales",
    title: "sales & marketing.",
    href: "/for_talent/sales",
  },
  {
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&q=80",
    category: "retail",
    title: "retail.",
    href: "/for_talent/retail",
  },
  {
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80",
    category: "accounting",
    title: "finance accounting.",
    href: "/for_talent/finance",
  },
  {
    image: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=400&q=80",
    category: "banking",
    title: "banking & sales.",
    href: "/for_talent/banking",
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
    title: "building great teams in professional environments.",
  },
  {
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80",
    category: "workplace",
    title: "challenges transform the way we work.",
  },
  {
    image: "https://images.unsplash.com/photo-1560472354-b33ff0ad82a3?w=400&q=80",
    category: "insights",
    title: "upcoming roles in sales and sustainable growth.",
  },
];

const latestJobs = [
  {
    title: "finance & accounts manager",
    location: "mumbai, maharashtra",
    type: "permanent",
    date: "posted 27 march 2026",
  },
  {
    title: "sales development representative",
    location: "bengaluru, karnataka",
    type: "permanent",
    date: "posted 27 march 2026",
  },
  {
    title: "hr business partner",
    location: "delhi ncr, india",
    type: "temporary",
    date: "posted 26 march 2026",
  },
  {
    title: "ites / bpo team lead",
    location: "hyderabad, telangana",
    type: "permanent",
    date: "posted 26 march 2026",
  },
];

const sectionLinks = [
  { label: "our latest jobs", href: "#latest-jobs" },
  { label: "join our talent pool", href: "#talent-pool" },
  { label: "professional career insights", href: "#career-insights" },
];

const Professional = () => {
  const [jobIndex, setJobIndex] = useState(0);
  const [email, setEmail] = useState("");

  const visibleJobs = latestJobs.slice(jobIndex, jobIndex + 2);

  return (
    <div className="w-full flex flex-col">

      {/* HERO */}
      <section className="bg-[#0b1f4d] text-white py-12 md:py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <h1 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">
                professional careers with spineor.
              </h1>
              <p className="text-lg text-gray-200 mt-5">
               We bring diverse and pre-qualified professional talent and businesses together to connect the right people with the right roles. By building specialized teams, we help individuals flourish in their careers and businesses succeed.
              </p>
              <div className="flex gap-4 mt-8 flex-wrap">
                <Link
                  to="/jobs"
                  className="h-[60px] min-w-[200px] text-lg leading-[56px] px-8 border-2 border-white text-white hover:bg-white hover:text-[#175197] rounded text-center">
                  browse jobs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ABOUT PROFESSIONAL ROLES */}
      <section className="relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div className="md:order-1">
              <img
                src={AboutImg}
                alt="about professional roles"
                className="object-cover w-full md:w-1/2 left-0 top-0 bottom-0 md:absolute h-full"
              />
            </div>
            <div className="py-10 md:py-[130px] md:pl-30 md:col-start-2">
              <h2 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px] text-[#0f1941]">
                about professional roles.
              </h2>
              <p className="text-lg text-gray-700 mt-5">
               Professional careers, whether they involve numbers, words, or hands-on skills, have the power to shape lives, communities, and the world. However, the landscape of the global workforce is undergoing rapid evolution, marked by challenges such as AI, changing ways of working, talent scarcity, and uncertainty. 
              </p>
              <p className="text-lg text-gray-700 mt-4">
                For professionals, this means navigating a world where the demands for specialized skills are shifting swiftly, propelled by technological advancements and the fierce competition for prime positions.
              </p>
              <div className="flex gap-3 mt-8">
                
                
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
               Our specialization strategy is uniquely designed to provide an answer to these challenges, offering you perfectly matched professional occupations through tailored solutions. We connect you with roles where you can hit the ground running, ready to make an immediate impact and contribute value from day one. Your culture fit, professional experience, and aspirations are taken into account, ensuring a placement that allows professionals like you to truly make a mark in highly competitive professional talent markets. 
              </p>
              <p className="text-lg text-gray-300 mt-4">
                We're here to support you in becoming future-ready, equipping you with the opportunities to meet the evolving demands of the global professional landscape head-on.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LEARN MORE ABOUT PROFESSIONAL CAREERS */}
      <section className="bg-[#f3f3f1] py-10 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[34px] md:text-[44px] tracking-[-2px] leading-[36px] md:leading-[46px] text-[#0f1941]">
              learn more about professional careers.
            </h2>
          </div>
          <p className="text-gray-600 text-base mb-6">
            browse jobs in your area of expertise.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-4">
            {roleCards.map((item, index) => (
              <a key={index} href={item.href} className="cursor-pointer group block">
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
            ))}
          </div>
        </div>
      </section>

      
     
      

    </div>
  );
};

export default Professional;
