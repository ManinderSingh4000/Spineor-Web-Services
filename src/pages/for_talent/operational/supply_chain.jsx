import React from "react";
import { Link } from "react-router-dom";
import GPS_Comp from "./gps";
import Phone_Freq from "./phone";
// import Engineering_Roles from "../../find_a_job/professional_jobs/Engineering_Roles";
import engineeringImg1 from "../../../assets/Services/engineering1.jpg";

import manufacturingImg1 from "../../../assets/Services/engineering1.jpg";
import manufacturingImg2 from "../../../assets/Services/engineering2.jpg";
import manufacturingImg3 from "../../../assets/Services/engineering3.jpg";

import Sonic_Wave_Logo from "../../find_a_job/professional_jobs/sonic_wave";

const jobsData = [
  {
    id: 1,
    title: "HR Executive",
    location: "Bangalore, Karnataka",
    type: "Permanent",
    date: "6 March 2026",
  },
  {
    id: 2,
    title: "HR Recruiter",
    location: "Mumbai, Maharashtra",
    type: "Temporary",
    date: "5 March 2026",
  },
  {
    id: 3,
    title: "HR Coordinator",
    location: "Hyderabad, Telangana",
    type: "Permanent",
    date: "3 March 2026",
  }
];
const SupplyChain_Talent = () => {
  const filteredJobs = jobsData;
  return (
    <div className="w-full">

      <section className="bg-[#0b1f4d] text-white py-30 flex flex-col md:flex-row items-center justify-between">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="max-w-xl">
              <h1 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">
                a reliable partner for a career in logistics.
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
                src={manufacturingImg1}
                className="object-cover w-full md:w-1/2 right-0 top-0 bottom-0 md:absolute"
              />
            </div>
            <div className="py-10 md:py-[130px] md:pr-30">
              <h2 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">what we do.</h2>
              <p className="text-lg text-gray-700 mt-5">
                Time is of the essence when seeking a career in logistics. Our consultants and platform prioritise speed, swiftly connecting you with the best matching logistics career opportunities. Our agile hiring process ensures you won't be left waiting in uncertainty; we value your time and strive to provide a seamless experience from start to finish, catering to your preference for digital or personal interaction.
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
                      src={manufacturingImg3}
                      alt="engineering"
                      className="object-cover w-full md:w-1/2 left-0 top-0 bottom-0 md:absolute"
                    />
                  </div>
                  <div className="py-10 md:py-[130px] md:pl-30">
                    <h2 className="text-[40px] md:text-[60px] text-white tracking-[-3px] leading-[40px] md:leading-[60px]">what we offer you.</h2>
                    <p className="text-lg mt-5 text-white">
                      We believe in fairly rewarding our employees for their significant contributions to logistics functions, ensuring that with us, you can rest assured knowing that your salary is competitive in the marketplace. Beyond competitive pay, we offer a supportive environment conducive to your personal and professional development in your logistics career. 
                    </p>
                  </div>
                </div>
              </div>
        </section>

      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div className="md:order-2">
              <img
                src={manufacturingImg1}
                className="object-cover w-full md:w-1/2 right-0 top-0 bottom-0 md:absolute"
              />
            </div>
            <div className="py-10 md:py-[130px] md:pr-30">
              <h2 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">Partner for talent.</h2>
              <p className="text-lg text-gray-700 mt-5">
               Whether you're just starting or seeking advancement, we provide the resources and opportunities to help you thrive in the logistics sector. Looking for more? Embark on a transformative logistics career path that aligns with your aspirations and exceeds your expectations. Don't settle for anything less than what you deserve – unlock your full potential with us in the logistics functions and beyond. Spineor, partner for talent.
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
                    src={manufacturingImg3}
                    alt="engineering"
                    className="object-cover w-full md:w-1/2 left-0 top-0 bottom-0 md:absolute"
                  />
                </div>
                <div className="py-10 md:py-[130px] md:pl-30">
                  <h2 className="text-[40px] md:text-[60px] text-white tracking-[-3px] leading-[40px] md:leading-[60px]">learn more about job roles in logistics.</h2>
                  <p className="text-lg mt-5 text-white">
                   Our job profiles have been created to familiarise you with the responsibilities and day-to-day activities of a number of key job roles, so you can make the right decision before applying for a job. Start exploring qualifications, responsibilities, pay rates and more in each job.
                  </p>
                </div>
              </div>
            </div>
      </section>
      <div className="bg-[#f3f3f3] py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <h2 className="text-[40px] md:text-[50px] tracking-[-3px] leading-[40px] md:leading-[50px] mb-[50px]">
            our latest jobs in supply chain and logistics.
          </h2>
          <div className=" grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-[#fff] rounded-xl p-7.5 border-2 border-transparent hover:border-[#2175d9] transition min-h-[290px] flex flex-col"
              >
                <div className="flex justify-between items-start mb-5">
                  <h3 className="text-[20px] tracking-normal leading-[30px] text-[#2175d9]">
                    {job.title}
                  </h3>
                  <span className="text-gray-400 text-[44px] leading-[30px] hover:text-[#e74536] cursor-pointer">
                    ♡
                  </span>
                </div>
                <div className="text-[#5c6b80] space-y-2 text-sm mb-8">
                  <div className="flex items-center gap-2 text-base">
                        <span>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="#6c738d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M12 2C9.87827 2 7.84344 2.84285 6.34315 4.34315C4.84285 5.84344 4 7.87827 4 10C4 11.892 4.402 13.13 5.5 14.5L12 22L18.5 14.5C19.598 13.13 20 11.892 20 10C20 7.87827 19.1571 5.84344 17.6569 4.34315C16.1566 2.84285 14.1217 2 12 2Z" stroke="#6c738d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                          </svg>
                        </span>
                        {job.location}
                      </div>

                      <div className="flex items-center gap-2 text-base mt-1 mb-2.5">
                        <span>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M3.75 9.894C3.75 9.23096 4.01339 8.59507 4.48223 8.12623C4.95107 7.65739 5.58696 7.394 6.25 7.394H17.75C18.413 7.394 19.0489 7.65739 19.5178 8.12623C19.9866 8.59507 20.25 9.23096 20.25 9.894V17.5C20.25 18.163 19.9866 18.7989 19.5178 19.2678C19.0489 19.7366 18.413 20 17.75 20H6.25C5.58696 20 4.95107 19.7366 4.48223 19.2678C4.01339 18.7989 3.75 18.163 3.75 17.5V9.894Z" stroke="#6c738d" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M17.75 7.394H6.25C5.58696 7.394 4.95107 7.65739 4.48223 8.12623C4.01339 8.59507 3.75 9.23096 3.75 9.894V10.197C3.75 10.9926 4.06607 11.7557 4.62868 12.3183C5.19129 12.8809 5.95435 13.197 6.75 13.197H17.25C18.0456 13.197 18.8087 12.8809 19.3713 12.3183C19.9339 11.7557 20.25 10.9926 20.25 10.197V9.894C20.25 9.23096 19.9866 8.59507 19.5178 8.12623C19.0489 7.65739 18.413 7.394 17.75 7.394ZM8.603 5.5C8.603 5.10218 8.76104 4.72064 9.04234 4.43934C9.32364 4.15804 9.70517 4 10.103 4H13.897C14.2948 4 14.6764 4.15804 14.9577 4.43934C15.239 4.72064 15.397 5.10218 15.397 5.5V7.394H8.603V5.5Z" stroke="#6c738d" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                          </svg>
                        </span>
                        {job.type}
                      </div>
                </div>
              {/* FOOTER */}
                <div className="flex justify-between items-center text-sm text-gray-500 mt-auto">

                  <span className="text-lg tracking-normal leading-7 text-[#6c738d]">{job.date}</span>

                  <span className="cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M12.713 16.713C12.9043 16.521 13 16.2833 13 16V12C13 11.7167 12.904 11.4793 12.712 11.288C12.52 11.0967 12.2827 11.0007 12 11C11.7173 10.9993 11.48 11.0953 11.288 11.288C11.096 11.4807 11 11.718 11 12V16C11 16.2833 11.096 16.521 11.288 16.713C11.48 16.905 11.7173 17.0007 12 17C12.2827 16.9993 12.5203 16.9043 12.713 16.713ZM12.713 8.712C12.9043 8.52067 13 8.28333 13 8C13 7.71667 12.904 7.47933 12.712 7.288C12.52 7.09667 12.2827 7.00067 12 7C11.7173 6.99933 11.48 7.09533 11.288 7.288C11.096 7.48067 11 7.718 11 8C11 8.282 11.096 8.51967 11.288 8.713C11.48 8.90633 11.7173 9.002 12 9C12.2827 8.998 12.5203 8.902 12.713 8.712ZM12 22C10.6167 22 9.31667 21.7373 8.1 21.212C6.88334 20.6867 5.825 19.9743 4.925 19.075C4.025 18.1757 3.31267 17.1173 2.788 15.9C2.26333 14.6827 2.00067 13.3827 2 12C1.99933 10.6173 2.262 9.31733 2.788 8.1C3.314 6.88267 4.02633 5.82433 4.925 4.925C5.82367 4.02567 6.882 3.31333 8.1 2.788C9.318 2.26267 10.618 2 12 2C13.382 2 14.682 2.26267 15.9 2.788C17.118 3.31333 18.1763 4.02567 19.075 4.925C19.9737 5.82433 20.6863 6.88267 21.213 8.1C21.7397 9.31733 22.002 10.6173 22 12C21.998 13.3827 21.7353 14.6827 21.212 15.9C20.6887 17.1173 19.9763 18.1757 19.075 19.075C18.1737 19.9743 17.1153 20.687 15.9 21.213C14.6847 21.739 13.3847 22.0013 12 22ZM12 20C14.2333 20 16.125 19.225 17.675 17.675C19.225 16.125 20 14.2333 20 12C20 9.76667 19.225 7.875 17.675 6.325C16.125 4.775 14.2333 4 12 4C9.76667 4 7.875 4.775 6.325 6.325C4.775 7.875 4 9.76667 4 12C4 14.2333 4.775 16.125 6.325 17.675C7.875 19.225 9.76667 20 12 20Z" fill="#6c738d"/>
                    </svg>
                  </span>

                </div>
              </div>
            ))}
          </div> 
        </div>
      </div>
      
      <section className="relative overflow-hidden bg-[#0b1f4d]">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div className="md:order-2 md:w-1/2 right-0 top-0 bottom-0 md:absolute">
              <img
                src={manufacturingImg1}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="py-10 md:py-[130px] md:pr-30">
              <h2 className="text-[40px] md:text-[60px]  text-white tracking-[-3px] leading-[40px] md:leading-[60px]">join our talent pool for future opportunities in supply chain and logistics jobs.</h2>
              <p className="text-lg text-gray-700  text-white mt-5">Can't find a job in the supply chain and logistics sector that matches your interests? Submit your application and resume, and our team will contact you when a suitable opportunity arises.</p>
            </div>
          </div>
        </div>
      </section>
      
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

export default SupplyChain_Talent;