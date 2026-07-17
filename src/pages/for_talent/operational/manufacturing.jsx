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
import Manufacturing_Roles from "../../find_a_job/operational_jobs/manufacturing_jobs";


const Manufacturing_talent = () => {
  return (
    <div className="w-full">
      <section className="bg-[#0b1f4d] text-white py-30 flex flex-col md:flex-row items-center justify-between">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="max-w-xl">
              <h1 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">
                a reliable partner for talent in manufacturing.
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
              <h2 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">what we do.</h2>
              <p className="text-lg text-gray-700 mt-5">
                Time is of the essence when seeking employment. Our consultants prioritise speed, connecting you with the best matching job opportunities swiftly and efficiently. Our agile hiring process ensures you won't be left waiting in uncertainty, we value your time and strive to provide a seamless experience from start to finish. Digital or personal, in the way you prefer. We believe in fairly rewarding our employees for their contributions, with us, you can rest assured knowing that your salary is competitive in the marketplace.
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
              <h2 className="text-[40px] md:text-[60px] text-white tracking-[-3px] leading-[40px] md:leading-[60px]">what we offer you.</h2>
              <p className="text-lg mt-5 text-white">
                Beyond competitive pay, we offer a supportive environment conducive to your personal and professional development. Whether you're starting your career or seeking advancement, we provide the resources and opportunities to help you thrive. Looking for more? Embark on a transformative career path that aligns with your aspirations and exceeds your expectations. Don't settle for anything less than what you deserve – unlock your full potential with us. 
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

        <Manufacturing_Roles/>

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
                join our talent pool for future opportunities in manufacturing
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

export default Manufacturing_talent;