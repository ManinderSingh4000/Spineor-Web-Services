import PermanentRecruitmentimg from "../../src/assets/Services/Permanent-Recruitment.png"
import aboutus1img from "../../src/assets/Services/img-1.jpg"
import aboutus2img from "../../src/assets/Services/img-2.jpg"
import aboutbannerimg from "../assets/talent_shortage_bg.png"

const PayrollServicesPage = () => {
    const items = [
    {
      title: "Recruitment Process Outsourcing (RPO)",
      text: "End-to-end recruitment management where we handle sourcing, screening, employer branding, interview coordination, and hiring operations — fully integrated into your organization."
    },
    {
      title: "Talent Consulting & Workforce Planning",
      text: "Data-driven hiring strategies aligned with projected growth, expansion goals, and organizational restructuring."
    },
    {
      title: "Talent Market Mapping & Competitive Intelligence",
      text: "Insight into market talent availability, competitor hiring trends, compensation benchmarks, and skill demand analysis to support informed decision-making."
    },
    {
      title: "Talent Market Mapping & Competitive Intelligence",
      text: "Insight into market talent availability, competitor hiring trends, compensation benchmarks, and skill demand analysis to support informed decision-making."
    },
    {
      title: "High-Volume & Scale Hiring",
      text: "Structured recruitment frameworks designed for rapid workforce expansion without sacrificing quality."
    },
    {
      title: "Global Talent Acquisition",
      text: "Strategic sourcing of international professionals to support global expansion and remote workforce models."
    }
  ];
  const Processitems = [
    {
      number: "01.",
      title: "Business & Growth Alignment",
      text: "We assess your expansion plans, investment roadmap, and future skill requirements."
    },
    {
      number: "02.",
      title: "Workforce Gap Analysis",
      text: "Identify current capability gaps and forecast future hiring needs."
    },
    {
      number: "03.",
      title: "Talent Strategy Design",
      text: "Develop a structured, scalable recruitment plan aligned with operational objectives."
    },
    {
      number: "04.",
      title: "Execution & Optimization",
      text: "Deploy sourcing strategies, performance tracking, and continuous improvement processes."
    },
    {
      number: "05.",
      title: "Long-Term Partnership & Advisory",
      text: "Provide ongoing insights and workforce recommendations as your business evolves."
    }
  ];
    return (
      <>
        <section className=" bg-[#f5f5f5]">
          <div className="max-w-7xl mx-auto px-4 lg:px-5  grid md:grid-cols-2 gap-12 items-center">
            <div className="">
              <img src={PermanentRecruitmentimg} className="max-w-[80vh]" />
            </div>
            <div  className="py-10 md:py-16">

              {/* <span className="inline-block bg-red-100 text-[#184a88] px-4 py-1 rounded-full text-sm">
                About Us
              </span> */}
                 <div className="pt-0 py-10">
            {/* <span className="inline-block bg-red-100 text-[#184a88] px-4 py-1 rounded-full text-sm">
              About Us
            </span> */}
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
                Elevating Talent Strategy into a <span className="text-[#184a88]">Competitive Business </span>Advantage
              </h1>
    
              {/* <p className="text-gray-600 mt-4 leading-relaxed">
                End-to-end hiring solutions designed to secure the right talent for permanent, contract, and leadership roles. We combine strategic sourcing, rigorous screening, and cultural alignment to deliver hires that drive long-term business success.
              </p> */}
    
              <div className="grid grid-cols-2 gap-4 mt-8">
                
              </div>
            </div>
          </div>
          </div>
        </section>
  
        <section className="bg-gray-50 py-10 md:py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-5">
            <h2 className="text-2xl md:text-4xl font-bold text-center mb-5 md:mb-8">Overview</h2>
            <p className="text-center mb-3">In today’s fast-moving business environment, talent is not just a function of HR — it is a core driver of innovation, scalability, and long-term success.</p>
            <p className="text-center mb-3">Our Strategic Talent Solutions go beyond traditional recruitment. We partner with organizations to design forward-thinking workforce strategies that align hiring with growth objectives, market expansion, and digital transformation initiatives.</p>
            <p className="text-center mb-3">We help businesses anticipate talent needs, reduce hiring risk, and build workforce ecosystems that support sustainable performance.</p>
            <p className="text-center font-bold ">Strategic hiring. Intelligent planning. Long-term impact.</p>
          </div>
        </section>
      
        <section className="bg-white py-10 md:py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-5">
            <h2 className="text-2xl md:text-4xl font-bold text-center mb-4">Our Strategic Talent Services</h2>
            <p className="text-gray-600 text-center mb-8">We provide advanced talent solutions tailored for scaling and enterprise-level organizations:</p>
             <div className="grid md:grid-cols-3 gap-5">
            {items.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-6 border border-gray-200 border-gray-200 flex flex-col gap-3"
              >
                <h3 className="font-bold text-2xl text-[#184a88]">{item.title}</h3>
                <p className="text-gray-600 ">{item.text}</p>
              </div>
            ))}
          </div>
          </div>
        </section>
  
        <section className=" py-10 md:py-16 bg-[#184a88]">
          <div className="max-w-7xl mx-auto px-4 lg:px-5">
            <h2 className="text-2xl md:text-4xl font-bold text-[#fff] text-center mb-4">Our Strategic Approach</h2>
            <p className=" text-center mb-8 text-[#fff]">We follow a consultative and analytical methodology designed to create measurable business value:</p>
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
                  <h3 className="font-bold text-2xl text-[#184a88] mb-3">Who This Is Designed For</h3>
                  <p className="text-gray-600 mb-3">Our Strategic Talent Solutions are ideal for:</p>
                  <ul className="list-disc pl-[19px] text-gray-600 mb-3">
                    <li className="mb-2">Rapidly scaling startups</li>
                    <li className="mb-2">Venture-backed companies preparing for expansion</li>
                    <li className="mb-2">Enterprises undergoing digital transformation</li>
                    <li className="mb-2">Organizations entering new geographic markets</li>
                    <li className="mb-2">Businesses building future-ready leadership teams</li>
                  </ul>
                </div>
              </div>
              <div className="bg-white  overflow-hidden flex flex-col min-h-full rounded-xl shadow-[0_2px_12px_#00000014]">
                <div className="w-full h-[300px] bg-[#f5f5f5] flex items-center justify-center shrink-0 overflow-hidden">
                  <img className="w-full h-full object-cover" src={aboutus2img} />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-2xl text-[#184a88] mb-3">Why Partner With Us</h3>
                  <ul className="list-disc pl-[19px] text-gray-600 mb-3">
                    <li className="mb-2">Strategic, data-informed hiring frameworks</li>
                    <li className="mb-2">Deep understanding of technology and business alignment</li>
                    <li className="mb-2">Scalable recruitment infrastructure</li>
                    <li className="mb-2">Proactive market intelligence insights</li>
                    <li className="mb-2">Long-term advisory partnership mindset</li>
                  </ul>
                  <p className="text-gray-600">We don’t simply support hiring — we architect workforce strategies that strengthen competitive positioning and accelerate sustainable growth.</p>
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
            <h2 className="text-2xl md:text-4xl font-bold text-center mb-4">Build a Workforce Designed for the Future</h2>
            <p className=" text-center mb-8">The right strategy today defines your success tomorrow.
Partner with us to transform your talent acquisition approach into a powerful business advantage.</p>
            <div className="text-center"><span className="inline-flex mt-4 text-[#184a88] border border-[#184a88] px-8 py-4 rounded-full font-semibold text-lg sm:text-xl font-bold">Let’s design your future-ready workforce.</span></div>
          </div>
        </section>
  
      </>
    );
  
};

export default PayrollServicesPage;
