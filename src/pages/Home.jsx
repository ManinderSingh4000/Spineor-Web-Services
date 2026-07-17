import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logNavigation } from "../utils/navigationLogger";
import bannerimg from "../assets/banner.webp";
import jobSeekerImg from "../assets/Services/job-seeker.png";
import clientImg from "../assets/talentsourcing.jpg";
import Services from "../components/Services";
import PrinciplesOfWork from "../components/PrinciplesOfWork";
import Aboutus from "../components/ourcompany/Aboutus";
import JobSearchFilter from "../components/JobSearchFilter";
import jobs from "../data/jobs";
import {
  buildJobsSearchParams,
  DEFAULT_SEARCH_VALUES,
  filterJobsBySearch,
} from "../utils/filterJobs";

const IMAGE_POOLS = {
  recruitment: [
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&w=1200&q=80",
  ],
  itStaffing: [
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80",
  ],
  workforce: [
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?auto=format&fit=crop&w=1200&q=80",
  ],
  strategy: [
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
  ],
  clients: [
    "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  ],
  reports: [
    "https://images.unsplash.com/photo-1551281044-8b7e1fcb0cda?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=1200&q=80",
  ],
  faq: [
    "https://images.unsplash.com/photo-1573497161079-f3fd25cc6b90?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&w=1200&q=80",
  ],
};

const pickRandomImage = (poolKey) => {
  const pool = IMAGE_POOLS[poolKey];
  return pool[Math.floor(Math.random() * pool.length)];
};

const services = [
  {
    title: "Recruitment Solutions",
    imgSrc: pickRandomImage("recruitment"),
    path:"/recruitment-solutions",
  hoverDescription:`End-to-end hiring solutions designed to secure the right talent for permanent, contract, and leadership roles. We combine strategic sourcing, rigorous screening, and cultural alignment to deliver hires that drive long-term business success.`

  },
  {
     title: "IT & Technology Staffing",
    imgSrc: pickRandomImage("itStaffing"),
    path :"/it-technology-staffing",
    hoverDescription:`Specialized technology hiring aligned with modern digital transformation needs.
From remote developers to niche tech experts, we provide future-ready talent that accelerates innovation and performance.`
  },
  {
    title: "Workforce & Employment Solutions",
    imgSrc: pickRandomImage("workforce"),
    path :"/workforce-employment-solutions",
    hoverDescription:`Comprehensive workforce support including payroll, compliance, onboarding, and employer-of-record services. We simplify employment operations so you can focus on scaling your business with confidence.`
    
  },

   {
    title: "Strategic Talent Solutions",
    imgSrc: pickRandomImage("strategy"),
    path : "/strategic-talent-solutions ",
    hoverDescription:`Advanced recruitment strategies for growing and enterprise organizations.
Through RPO, workforce planning, and global talent acquisition, we align hiring strategy with your long-term business vision.`
    
  } 
];
const jobSeakers=[
    {
    title: "For job seekers",
    imgSrc: jobSeekerImg,
    path:"/jobs",
    },
      {
    title: "For clients",
    imgSrc: clientImg,
    path:"/for_employer",
  
    }

]
const whatsNewData=[
      {
    title: "blogs",
    imgSrc: pickRandomImage("clients"),
    path:"/resources/blogs",
      hoverDescription:`Explore employer insights, hiring trends, and practical workforce strategies on our blogs page.`
  
    },
      {
    title: "FAQs",
    imgSrc: pickRandomImage("faq"),
    path:"/faqs",
      hoverDescription:`here you will find answers to the most common questions that applicants and companies ask us.`
  
    }
]
const servicesHeading="Our Services"
const jobSeakersheading="Talent Solutions Across Industries"

const Home = () => {
    const navigate = useNavigate();
    const [searchForm, setSearchForm] = useState(DEFAULT_SEARCH_VALUES);
    const [hasSearched, setHasSearched] = useState(false);

    const filteredJobs = useMemo(
      () => filterJobsBySearch(jobs, searchForm),
      [searchForm],
    );

    const hasActiveFilters =
      Boolean((searchForm.keyword || "").trim()) ||
      Boolean((searchForm.location || "").trim());

    const handleSearchChange = (form) => {
      setSearchForm(form);
    };

    const handleSearchSubmit = (form) => {
      setSearchForm(form);
      setHasSearched(true);
      const params = buildJobsSearchParams(form);
      const query = params.toString();
      navigate(query ? `/jobs?${query}` : "/jobs");
    };

    const showResults = hasSearched || hasActiveFilters;

    return (
        <div>
            <section className="relative overflow-hidden bg-no-repeat bg-cover bg-center" style={{ backgroundImage: `url(${bannerimg})` }}>
              <div className="absolute inset-0 bg-[#0f1941]/35" aria-hidden="true" />

              <div className="relative max-w-7xl mx-auto px-4 lg:px-5 pt-12 md:pt-16 lg:pt-20 pb-6 md:pb-10">
                <div className="text-white lg:max-w-3xl">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight">
                    Connecting Exceptional IT Talent with Visionary Companies
                  </h1>
                  <p className="mt-8 md:mt-10 lg:mt-12 text-base md:text-lg text-white/90 leading-relaxed max-w-2xl">
                    {/* <b className="font-semibold text-white">Spineor teams. Accelerate innovation. Hire with confidence.</b>{" "} */}
                    We empower forward-thinking businesses to hire top-tier technology professionals faster and smarter — while helping IT experts unlock meaningful, growth-driven careers. Your growth starts with the right people.
                  </p>
                </div>
              </div>

              <JobSearchFilter
                showHeading={false}
                className="relative z-20 overflow-visible bg-[#184a88]/92 pt-8 md:pt-10 lg:pt-12 pb-10 md:pb-14 lg:pb-16"
                labelClassName="text-white text-base md:text-lg mb-3 font-semibold tracking-wide"
                submitButtonClassName="h-11 lg:h-14 px-10 w-full lg:w-auto shrink-0 rounded-lg bg-[#2175d9] hover:bg-[#194a89] active:bg-[#153d73] text-white text-base font-semibold shadow-md shadow-[#0f1941]/20 transition-colors"
                onSearch={handleSearchSubmit}
                onChange={handleSearchChange}
                autoSearch
                jobCount={filteredJobs.length}
              />
            </section>

            {showResults && (
              <section className="bg-[#f3f3f3] py-10 md:py-14">
                <div className="max-w-7xl mx-auto px-4 lg:px-5">
                  <h2 className="text-xl md:text-2xl font-medium text-[#0f1941] mb-6">
                    {filteredJobs.length} jobs found for you
                  </h2>

                  {filteredJobs.length === 0 ? (
                    <p className="text-gray-600 text-lg">
                      No jobs match your search. Try different keywords or location.
                    </p>
                  ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                      {filteredJobs.map((job) => (
                        <Link
                          key={job.id}
                          to={`/job-details/${job.id}`}
                          className="bg-white rounded-xl p-6 border-2 border-transparent hover:border-[#2175d9] transition min-h-[220px] flex flex-col"
                        >
                          <h3 className="text-[18px] leading-[28px] text-[#2175d9] mb-3">
                            {job.title}
                          </h3>
                          <p className="text-[#5c6b80] text-sm mb-2">{job.location}</p>
                          <p className="text-[#5c6b80] text-sm mb-4">{job.type}</p>
                          {job.salary && (
                            <span className="inline-flex items-center px-3 py-1 rounded-md bg-[#2175d91a] text-[#1a2b49] text-sm mt-auto w-fit">
                              {job.salary}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            )}



      <div className="bg-gray-100 py-10 md:py-16 ">
        <div className="max-w-7xl px-6 mx-auto flex flex-col lg:flex-row gap-5 md:gap-10">
          <div className="lg:max-w-[350px]">
            <p className="text-2xl leading-relaxed">
              Are you a job seeker? choose the appropriate option based on your needs.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:gap-8 flex-1">
            <div className="w-[100%] md:w-[calc(50%-16px)]">
              <Link
                to="/submit-a-resume"
                onClick={() => logNavigation("submit_your_resume", "/find_a_job")}
                className="text-xl md:text-2xl hover:underline text-[#444] hover:text-[#184a88]"
              >
                Submit your Resume
              </Link>
              <hr className="mt-3 border-gray-300" />
            </div>
            <div className="w-[100%] md:w-[calc(50%-16px)]">
              <Link
                to="/find_a_job"
                onClick={() => logNavigation("apply_for_trending_jobs", "/find_a_job")}
                className="text-xl md:text-2xl hover:underline text-[#444] hover:text-[#184a88]"
              >
                Apply for Trending Jobs
              </Link>
              <hr className="mt-3 border-gray-300" />
            </div>
            <div className="w-[100%] md:w-[calc(50%-16px)]">
              <Link
                to="/submit-a-resume"
                onClick={() => logNavigation("refer_a_friend", "/career_advice")}
                className="text-xl md:text-2xl hover:underline text-[#444] hover:text-[#184a88]"
              >
                Refer a Friend
              </Link>
              <hr className="mt-3 border-gray-300" />
            </div>

            <div className="w-[100%] md:w-[calc(50%-16px)]">
              <Link
                to="/jobs"
                onClick={() => logNavigation("view_all_current_job_openings", "/find_a_job")}
                className="text-xl md:text-2xl hover:underline text-[#444] hover:text-[#184a88]"
              >
                View all current job openings
              </Link>
              <hr className="mt-3 border-gray-300" />
            </div>
          </div>
        </div>
      </div>

    <Services data={jobSeakers} heading={jobSeakersheading} className="lg:grid-col-2" />
    <div>
      <Aboutus />
      <PrinciplesOfWork />
      <Services data={services} heading={servicesHeading} />
      <Services data={whatsNewData} heading="What's New"  />
    </div>
    <section className="bg-[#184a88] py-10 md:py-24">
      <div className="max-w-7xl mx-auto px-4 lg:px-5 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
        
        {/* Left Text */}
        <div className="w-full md:max-w-3xl">
          <h2 className="text-white text-3xl md:text-5xl md:text-6xl font-light leading-tight">
            reach out to us
          </h2>

          <p className="text-[#87BBE5] text-3xl md:text-5xl font-light leading-tight mt-2 md:mt-4">
            do you have a request? feel free to contact us.
          </p>
        </div>

        {/* Button */}
        <div>
          <Link
            to="/contact"
            onClick={() => logNavigation("home_contact_us", "/contact")}
            className="border border-white text-white px-10 py-2 md:py-4 rounded-md text-lg hover:bg-white hover:text-[#0f1f4b] transition inline-flex items-center justify-center"
          >
            Contact us
          </Link>
        </div>

      </div>
    </section>
  </div>

    );
};

export default Home;
