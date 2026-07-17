import React from "react";
import { Link } from "react-router-dom";
import Sonic_Wave_Logo from "../../find_a_job/professional_jobs/sonic_wave";
import engineeringImg1 from "../../../assets/Services/engineering1.jpg";
import engineeringImg2 from "../../../assets/Services/engineering2.jpg";
import engineeringImg3 from "../../../assets/Services/engineering3.jpg";
import Talent_Pool from "../../../assets/Services/talent_pool.jpg"

import Phone_Freq from "./phone";
import GPS_Comp from "./gps";
import Engineering_Roles from "../../find_a_job/professional_jobs/Engineering_Roles";


const Engineering = () => {
  return (
    <div className="w-full">
      <section className="bg-[#0b1f4d] text-white py-30 flex flex-col md:flex-row items-center justify-between">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="max-w-xl">
              <h1 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">
                a partner for engineering professionals.
              </h1>
              <p className="text-lg text-gray-300 mt-5">
               Secure a job that complements your skills, supports work-life balance, and powers your goals. Get access to a range of job opportunities through permanent, temp, or contract roles with the best employers, plus ongoing training from a trusted partner who cares about your working life and well-being.
              </p>
              <div className="flex gap-4 mt-[30px]">
                <Link to="/jobs">
                <button type="button" className="h-[60px] min-w-[120px] text-lg leading-[56px] px-8 border-2 border-[#fff] text-[#fff] hover:bg-[#fff] hover:text-[#175197] rounded">
                  explore available jobs
                </button>
                </Link>
                
                <a href="/submit-a-resume">
                <button type="button" className="h-[60px] min-w-[120px] text-lg leading-[56px] px-8 border-2 border-[#fff] text-[#fff] hover:bg-[#fff] hover:text-[#175197] rounded">
                  submit your resume
                </button>
                </a>
              </div>
            </div>
            <div>
             <Sonic_Wave_Logo/>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div className="md:order-2">
              <img
                src={engineeringImg1}
                alt="engineering"
                className="object-cover w-full md:w-1/2 right-0 top-0 bottom-0 md:absolute"
              />
              </div>
            <div className="py-10 md:py-[130px] md:pr-30">
              <h2 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">What we do.</h2>
              <p className="text-lg text-gray-700 mt-5">
                Our consultants are experts within their specialisation and really understand your needs and preferences. Combined with our wide range of available jobs with the best companies in the market, this provides you with the guarantee that there are always jobs that are a perfect match for you.Our consultants are experts within their specialization and really
                understand your needs and preferences.
              </p>
            </div>
            
          </div>
        </div>
      </section>

      {/* OFFER SECTION */}
      <section className="relative overflow-hidden bg-[#0b1f4d]">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div className="">
              <img
                src={engineeringImg2}
                alt="engineering"
                className="object-cover w-full md:w-1/2 left-0 top-0 bottom-0 md:absolute"
              />
            </div>
            <div className="py-10 md:py-[130px] md:pl-30">
              <h2 className="text-[40px] md:text-[60px] text-white tracking-[-3px] leading-[40px] md:leading-[60px]">What we offer you.</h2>
              <p className="text-lg mt-5 text-white">
                We provide you with a wonderful experience as we will be your guiding partner throughout every stage of your career. With timely and honest feedback, aiming at a lasting relationship even during the stages when you don't work for us. By becoming a member of our lively communities, you will have the opportunity to build valuable relationships with peers and networks within your industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LEARN MORE */}
      <section className="relative overflow-hidden bg-[#0b1f4d]">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div className="md:order-2">
              <img
                src={engineeringImg3}
                alt="engineering"
                className="object-cover w-full md:w-1/2 right-0 top-0 bottom-0 md:absolute"
              />
            </div>
            <div className="py-10 md:py-[130px] md:pr-30">
              <h2 className="text-[40px] md:text-[60px] text-white tracking-[-3px] leading-[40px] md:leading-[60px]">
                learn more about job roles in engineering.
              </h2>
              <p className="text-lg text-gray-700 my-5 text-white">
                Our job profiles have been created to familiarise you with the responsibilities and day-to-day activities of a number of key job roles, so you can make the right decision before applying for a job. Start exploring qualifications, responsibilities, pay rates and more in each job.
              </p>
              <button className="h-[60px] min-w-[120px] text-lg leading-[56px] px-8 border-2 border-[#fff] text-[#fff] hover:bg-[#fff] hover:text-[#175197] rounded">
                learn more
              </button>
            </div>
          </div>
        </div>
      </section>

        <Engineering_Roles/>

      {/* TALENT POOL */}
      <section className="relative overflow-hidden bg-[#0b1f4d]">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div className="md:order-2">
              <img
          src={Talent_Pool}
          className="object-cover w-full md:w-1/2 right-0 top-0 bottom-0 md:absolute"
        />
            </div>
        <div className="py-10 md:py-[130px] md:pr-30">
              <h2 className="text-[40px] md:text-[60px] text-white tracking-[-3px] leading-[40px] md:leading-[60px]">
            join our talent pool for future opportunities.
          </h2>
          <p className="text-lg my-5 text-white">
            Can't find a job in the engineering sector that matches your interests? Submit your application and resume, and our team will contact you when a suitable opportunity arises.
          </p>
          <button className="h-[60px] min-w-[120px] text-lg leading-[56px] px-8 border-2 border-[#fff] text-[#fff] hover:bg-[#fff] hover:text-[#175197] rounded">
            submit resume now
          </button>
        </div>
        </div>
        </div>
        
      </section>
      {/* LOCATION */}
      <section className=" p-12 flex justify-between items-center">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div>
              <h2 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px] mb-8">
                we'd love to have you over.
              </h2>
              <input
                placeholder="postcode / city"
                className="border px-4 py-2"
              />
            </div>
            <div>
              <GPS_Comp/>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ */}
      <section className="bg-[#0b1f4d] text-white p-12 flex justify-between items-center">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div>
              <h2 className="text-[40px] md:text-[60px] text-white tracking-[-3px] leading-[40px] md:leading-[60px] mb-8">
                frequently asked questions and answers.
              </h2>
              <button className="h-[60px] min-w-[120px] text-lg leading-[56px] px-8 border-2 border-[#fff] text-[#fff] hover:bg-[#fff] hover:text-[#175197] rounded">
                learn more
              </button>
            </div>
            <div>
              <Phone_Freq/>
            </div>
          </div>
        </div>
      </section>

      

    </div>
  );
};

export default Engineering;