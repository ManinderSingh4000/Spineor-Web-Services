import React, { useState } from "react";
import Image1 from "../../../assets/Services/img-1.jpg"
import Image2 from "../../../assets/Services/img-2.jpg"
import Phone_Freq from "../operational/phone";
import GPS_Comp from "../operational/gps";
import { Link } from "react-router-dom";
import { logNavigation } from "../../../utils/navigationLogger";

import Image3 from "../../../assets/What_Offer.png"
import HeroSection from "./herosection";
import Accordion from "../../../components/Accordion";


const rolesData = [
  "Branch Relationship Executive",
  "Relationship Executive",
  "Telecalling Executive",
  "Trainer",
  "Business Development Associate",
  "Field Sales Executive",
  "Field Executive",
  "Field Supervisor",
  "Sales Promotion Executive - Volume ISP (CDIT)",
  "Sales Promotion Executive - 2W ISP",
];
const ItesGcc = () => {
  const [openIndex, setOpenIndex] = useState(null);
  
    const toggle = (index) => {
      setOpenIndex(openIndex === index ? null : index);
    };
  return (
    <div className="w-full">
      <section className="bg-[#0b1f4d] text-white py-30 flex flex-col md:flex-row items-center justify-between">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <h1 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">
a partner for ITES & GCC professionals.
              </h1>
              <p className="text-lg text-gray-300 mt-5">
Find the right job, love what you do, and develop your career. With access to a wide range of roles with top employers, a global community of professional peers, and specialised training and support, we’ll be your guiding partner and help you build a rewarding career.              </p>
              <div className="flex gap-4 mt-[30px]">
                <Link
                  to="/jobs"
                  onClick={() =>
                    logNavigation(
                      "jobs",
                      "/jobs/",
                    )
                  }
                >
                  <button className="h-[60px] min-w-[120px] text-lg leading-[56px] px-8 border-2 border-[#fff] text-[#fff] hover:bg-[#fff] hover:text-[#175197] rounded">
                    explore available jobs
                  </button>
                </Link>
                <Link
                  to="/jobs"
                  onClick={() =>
                    logNavigation(
                      "submit_resume",
                      "/submit-a-resume",
                    )
                  }
                >
                  <button className="h-[60px] min-w-[120px] text-lg leading-[56px] px-8 border-2 border-[#fff] text-[#fff] hover:bg-[#fff] hover:text-[#175197] rounded">
                    submit your resume
                  </button>
                </Link>
              </div>
            </div>
            <div>
              <HeroSection/>
            </div>
          </div>
        </div>
      </section>
      
      {/* <div className="text-white bg-[#0b1f4d]">
        <Accordion/>
      </div> */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div className="md:order-2">
              <img
                src={Image1}
                className="object-cover w-full md:w-1/2 right-0 top-0 bottom-0 md:absolute"
              />
            </div>
            <div className="py-10 md:py-[130px] md:pr-30">
              <h2 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">what we do.</h2>
              <p className="text-lg text-gray-700 mt-5">
               The ITES/GCC (global capability centre) sector is a thriving hub of opportunities in India, offering a diverse range of roles that leverage your skills and expertise. Whether you're a customer service representative, data analyst, legal researcher, medical transcriptionist, IT support specialist, or any other professional seeking a fulfilling career in ITES/GCC, we understand the unique appeal of this dynamic sector. Our consultants are specialists in matching talent with ITES/GCC needs, ensuring you find roles that align with your qualifications, interests, and career aspirations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#0b1f4d]">
            <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
              <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
                <div className="">
                  <img
                    src={Image3}
                    alt="engineering"
                    className="object-cover w-full md:w-1/2 left-0 top-0 bottom-0 md:absolute"
                  />
                </div>
                <div className="py-10 md:py-[130px] md:pl-30">
                  <h2 className="text-[40px] md:text-[60px] text-white tracking-[-3px] leading-[40px] md:leading-[60px]">what we offer you.</h2>
                  <p className="text-lg mt-5 text-white">
                   Your career in ITES/GCC is a journey of continuous learning and growth. We're dedicated to supporting your professional development through tailored career guidance, access to industry-leading training and certifications, and insights into the latest ITES/GCC trends and technologies. Join our community of ITES/GCC professionals to network with like-minded individuals, exchange ideas, and stay ahead of the curve in this ever-evolving field.
                  </p>
                </div>
              </div>
            </div>
      </section>
      
      <section className="relative overflow-hidden bg-[#0b1f4d]">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div className="md:order-2">
              <img
                src={Image2}
                className="object-cover w-full md:w-1/2 right-0 top-0 bottom-0 md:absolute"
              />
            </div>
            <div className="py-10 md:py-[130px] md:pr-30">
              <h2 className="text-[40px] md:text-[60px] text-white tracking-[-3px] leading-[40px] md:leading-[60px]">join our talent pool for future opportunities in ITES/GCC.</h2>
              <p className="text-lg text-gray-700 text-white mt-5">
                Can't find a job in the ITES/GCC sector that matches your interests? Submit your application and resume, and our team will contact you when a suitable opportunity arises.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#0b1f4d]">
            <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
              <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
                <div className="">
                  <img
                    src={Image3}
                    alt="engineering"
                    className="object-cover w-full md:w-1/2 left-0 top-0 bottom-0 md:absolute"
                  />
                </div>
                <div className="py-10 md:py-[130px] md:pl-30">
                  <h2 className="text-[40px] md:text-[60px] text-white tracking-[-3px] leading-[40px] md:leading-[60px]">what we offer you.</h2>
                  <p className="text-lg mt-5 text-white">
                    We provide you with a wonderful experience as we will be your guiding partner throughout every stage of your career. With timely and honest feedback, aiming at a lasting relationship even during the stages when you don't work for us. By becoming a member of our lively communities, you will have the opportunity to build valuable relationships with peers and networks within your industry.
                  </p>
                </div>
              </div>
            </div>
      </section>

     <section className=" flex justify-between py-10 md:py-16 items-center">
        <div className="max-w-7xl w-full mx-auto px-6 ">
          <div className="flex flex-col items-center md:flex-row md:gap-10">
            <div className="flex-1 pr-4">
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
      
      <section className="bg-[#0b1f4d] text-white py-10 md:py-16 flex justify-between items-center">
        <div className="max-w-7xl w-full mx-auto px-6 ">
          <div className="flex flex-col md:flex-row items-center md:gap-10">
            <div className="flex-1 pr-4">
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
 
export default ItesGcc;
