import PermanentRecruitmentimg from "../../src/assets/Services/Permanent-Recruitment.png"
import aboutus1img from "../../src/assets/Services/Why-Partner-With-Us.jpg"
import aboutus2img from "../../src/assets/Services/img-2.jpg"
import aboutbannerimg from "../assets/talent_shortage_bg.png"

const ContractRecruitment = () => {
    const items = [
    {
      title: "Payroll Management Services",
      text: "Accurate, timely payroll processing for contract and permanent employees, ensuring compliance with tax regulations and statutory requirements."
    },
    {
      title: "Employer of Record (EOR) Services",
      text: "Expand into new markets without setting up a legal entity. We act as the official employer on record, managing contracts, compliance, and payroll while you manage performance."
    },
    {
      title: "Compliance & Documentation Management",
      text: "We ensure all employment documentation, contracts, and regulatory obligations are handled professionally and in accordance with local labor laws."
    },
    {
      title: "Background Verification & Screening",
      text: "Comprehensive background checks, employment verification, and credential validation to mitigate hiring risks."
    },
    {
      title: "Onboarding & HR Administration",
      text: "Seamless onboarding support including documentation, policy alignment, and workforce integration for a smooth employee experience."
    }
  ];
  const Processitems = [
    {
      number: "01.",
      title: "Workforce Consultation",
      text: "We assess your operational needs, compliance requirements, and expansion goals."
    },
    {
      number: "02.",
      title: "Employment Structuring",
      text: "We design the appropriate workforce model contract, EOR, or managed employment."
    },
    {
      number: "03.",
      title: "Documentation & Legal Alignment",
      text: "All employment contracts, statutory compliance, and documentation are professionally managed."
    },
    {
      number: "04.",
      title: "Payroll & Administration Management",
      text: "Accurate payroll processing, benefits coordination, and regulatory reporting."
    },
    {
      number: "05.",
      title: "Ongoing Compliance & Support",
      text: "Continuous monitoring to ensure full legal compliance and workforce stability."
    }
  ];
  const firstThree = items.slice(0, 3);
const lastTwo = items.slice(3);
    return (
      <>
        <section className=" bg-[#f5f5f5]">
          <div className="max-w-7xl mx-auto px-4 lg:px-5  grid md:grid-cols-2 gap-12 items-center">
            <div className="">
              <img src={PermanentRecruitmentimg} className="max-w-[80vh]" />
            </div>
            <div  className="py-10 md:py-16">

                                  <div>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1275 850">
        <defs>
          <style>{`
            .cls-1 { fill: none; stroke: #184a88; }
            .cls-2 { fill: #7aace8; stroke-width: 0; }
            .cls-3 { fill: #0f1941; stroke-width: 0; }
            .cls-4 { fill: #184a88; stroke-width: 0; }
            .cls-5 { fill: #00d7ff; stroke-width: 0; }
          `}</style>
        </defs>
        <line className="cls-1" y1="425" x2="1275" y2="425" />
        <circle className="cls-2" cx="406.25" cy="425" r="68.75" />
        <circle className="cls-3" cx="887.5" cy="425" r="50" />
        <circle className="cls-4" cx="1000" cy="425" r="25" />
        <circle className="cls-4" cx="275" cy="425" r="25" />
        <path 
          className="cls-5" 
          d="m656.25,268.75c-86.29,0-156.25,69.96-156.25,156.25s69.96,156.25,156.25,156.25,156.25-69.96,156.25-156.25-69.96-156.25-156.25-156.25Zm0,225c-37.97,0-68.75-30.78-68.75-68.75s30.78-68.75,68.75-68.75,68.75,30.78,68.75,68.75-30.78,68.75-68.75,68.75Z" 
        />
      </svg>
    </div>
               <h1 className="text-4xl font-bold text-center mt-[-100px]">
                Simplifying Workforce Management with <span className="text-[#184a88]">Compliance, Precision, and Confidence</span>
              </h1>
              <div className="grid grid-cols-2 gap-4 mt-8">
              </div>
            </div>
          </div>
        </section>
  
        <section className="bg-gray-50 py-10 md:py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-5">
            <h2 className="text-2xl md:text-4xl font-bold text-center mb-5 md:mb-8">Overview</h2>
            <p className="text-center mb-3">Hiring great talent is only part of the equation. Managing employment, compliance, payroll, and documentation efficiently is what ensures long-term operational stability.</p>
            <p className="text-center mb-3">Our Workforce & Employment Solutions are designed to remove administrative complexity, reduce compliance risk, and streamline workforce operations. We provide structured, reliable support that allows organizations to focus on growth while we manage the operational backbone of employment.</p>
            <p className="text-center mb-3">From payroll processing to Employer of Record (EOR) services, we deliver secure, compliant, and scalable workforce solutions tailored to modern business needs.</p>
            <p className="text-center font-bold ">Operate efficiently. Stay compliant. Scale with confidence.</p>
          </div>
        </section>
      
       <section className="bg-white py-10 md:py-16">
  <div className="max-w-7xl mx-auto px-4 lg:px-5">
    <h2 className="text-2xl md:text-4xl font-bold text-center mb-4">
      Comprehensive Workforce Support Services
    </h2>

    <p className="text-gray-600 text-center mb-8">
      We offer end-to-end employment management solutions that simplify workforce administration:
    </p>

    {/* Row 1 */}
    <div className="grid md:grid-cols-3 gap-5">
      {firstThree.map((item) => (
        <div
          key={item.title}
          className="bg-white rounded-xl p-6 border border-gray-200 flex flex-col gap-3"
        >
          <h3 className="font-bold text-2xl text-[#184a88]">{item.title}</h3>
          <p className="text-gray-600">{item.text}</p>
        </div>
      ))}
    </div>

    {/* Row 2 centered */}
    <div className="flex justify-center gap-5 mt-5">
      {lastTwo.map((item) => (
        <div
          key={item.title}
          className="bg-white rounded-xl p-6 border border-gray-200 flex flex-col gap-3 w-full md:w-[32%]"
        >
          <h3 className="font-bold text-2xl text-[#184a88]">{item.title}</h3>
          <p className="text-gray-600">{item.text}</p>
        </div>
      ))}
    </div>

  </div>
</section>
  
        <section className=" py-10 md:py-16 bg-[#184a88]">
          <div className="max-w-7xl mx-auto px-4 lg:px-5">
            <h2 className="text-2xl md:text-4xl font-bold text-[#fff] text-center mb-4">How Our Process Works</h2>
            <p className=" text-center mb-8 text-[#fff]">Our approach is structured, transparent, and designed for efficiency:</p>
             <div className="grid md:grid-cols-5 gap-4">
            {Processitems.map((item) => (
              <div
                key={item.title}
                className="bg-[#1b3f6c] rounded-xl p-4 shadow-[0_2px_12px_#00000014] flex flex-col gap-3"
              >
                <div className=" text-[#fff] text-2xl">{item.number}</div>
                <h3 className=" text-[#fff] font-semibold text-xl mb-3">{item.title}</h3>
                <p className="text-[#fff]">{item.text}</p>
              </div>
            ))}
          </div>
          </div>
        </section>
        <section className="bg-gray-50 py-10 md:py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-5">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white  overflow-hidden flex flex-col min-h-full rounded-xl shadow-[0_2px_12px_#00000014]">
                <div className="w-full h-[300px] bg-[#f5f5f5] flex items-center justify-center shrink-0 overflow-hidden">
                  <img className="w-full h-full object-cover" src={aboutus1img} />
                </div>
                <div className="p-6 ">
                  <h3 className="font-bold text-2xl text-[#184a88] mb-3">Why Partner With Us</h3>
                  <ul className="list-disc pl-[19px] text-gray-600 mb-3">
                    <li className="mb-2">Reduced legal and compliance risk</li>
                    <li className="mb-2">Simplified administrative workload</li>
                    <li className="mb-2">Faster market expansion through EOR</li>
                    <li className="mb-2">Transparent payroll and documentation processes</li>
                    <li className="mb-2">Scalable workforce management solutions</li>
                  </ul>
                  <p className="text-gray-600">We combine operational precision with strategic workforce insight to ensure your employment processes remain efficient, compliant, and growth-ready.</p>
                </div>
              </div>
              <div className="bg-white  overflow-hidden flex flex-col min-h-full rounded-xl shadow-[0_2px_12px_#00000014]">
                <div className="w-full h-[300px] bg-[#f5f5f5] flex items-center justify-center shrink-0 overflow-hidden">
                  <img className="w-full h-full object-cover" src={aboutus2img} />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-2xl text-[#184a88] mb-3">Who Benefits from Our Workforce Solutions?</h3>
                  <ul className="list-disc pl-[19px] text-gray-600 mb-3">
                    <li className="mb-2">Companies expanding into new geographic markets</li>
                    <li className="mb-2">Startups hiring remote or global employees</li>
                    <li className="mb-2">Enterprises managing contract-based teams</li>
                    <li className="mb-2">Organizations seeking compliance-driven employment support</li>
                    <li className="mb-2">Businesses looking to reduce administrative burden</li>
                  </ul>
                </div>
                
              </div>
                
            </div>
          </div>
        </section>
        
        <section className=" py-10 md:py-16 bg-white"
          style={{
            backgroundImage:`url(${aboutbannerimg})`,
            backgroundRepeat:'no-repeat',
            backgroundSize:'contain'
          }}>
          <div className="max-w-7xl mx-auto px-4 lg:px-5">
            <h2 className="text-2xl md:text-4xl font-bold text-center mb-4">Ready to Streamline Your Workforce Operations?</h2>
            <p className=" text-center mb-8">Partner with us to manage employment complexity while you focus on innovation and business growth.</p>
            <div className="text-center"><span className="inline-flex mt-4 text-[#184a88] border border-[#184a88] px-8 py-4 rounded-full font-semibold text-lg sm:text-xl font-bold">Let’s simplify your workforce management.</span></div>
          </div>
        </section>
  
      </>
    );
};

export default ContractRecruitment;
