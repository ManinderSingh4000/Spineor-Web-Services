import PermanentRecruitmentimg from "../../src/assets/Services/Permanent-Recruitment.png"
import aboutus1img from "../../src/assets/Services/our-technical-screening-approach.jpg"
import aboutus2img from "../../src/assets/Services/img-2.jpg"
import aboutbannerimg from "../assets/talent_shortage_bg.png"

const ExecutiveRecruitmentPage = () => {
    const items = [
    {
      title: "Frontend & UI Engineering",
      text: "React, Angular, Vue, Next.js, TypeScript, modern UI frameworks"
    },
    {
      title: "Backend & Application Development",
      text: "Node.js, Java, Python, .NET, PHP, microservices architecture"
    },
    {
      title: "Cloud & DevOps",
      text: "AWS, Azure, Google Cloud, CI/CD, Kubernetes, Docker, infrastructure automation"
    },
    {
      title: "Data & AI",
      text: "Data Engineering, Machine Learning, AI Solutions, Business Intelligence, Analytics"
    },
    {
      title: "Cybersecurity & Infrastructure",
      text: "Security engineering, risk management, network architecture, cloud security Our recruiters possess strong technical understanding, allowing us to accurately evaluate skills, frameworks, system design expertise, and problem-solving capability."
    }
  ];
  const Processitems = [
    {
      number: "01.",
      title: "Remote IT Staffing",
      text: "Access global talent to strengthen distributed or hybrid teams."
    },
    {
      number: "02.",
      title: "Dedicated Development Teams",
      text: "Build fully aligned technology teams working exclusively on your projects."
    },
    {
      number: "03.",
      title: "Project-Based Staffing",
      text: "Deploy skilled professionals for defined initiatives, product launches, or system upgrades."
    },
    {
      number: "04.",
      title: "Offshore & Nearshore Solutions",
      text: "Cost-effective and scalable staffing options without compromising quality."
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
                Powering Digital Innovation with <span className="text-[#184a88]">Future-Ready</span> Tech Talent
              </h1>
    
              {/* <p className="text-gray-600 mt-4 leading-relaxed">
                End-to-end hiring solutions designed to secure the right talent for permanent, contract, and leadership roles. We combine strategic sourcing, rigorous screening, and cultural alignment to deliver hires that drive long-term business success.
              </p> */}
    
              <div className="grid grid-cols-2 gap-4 mt-8">
                
              </div>
            </div>
          </div>
        </section>
  
        <section className="bg-gray-50 py-10 md:py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-5">
            <h2 className="text-2xl md:text-4xl font-bold text-center mb-5 md:mb-8">Overview</h2>
            <p className="text-center mb-3">Technology drives transformation but the right talent makes it possible.</p>
            <p className="text-center mb-3">In a rapidly evolving digital landscape, businesses need highly skilled technology professionals who can innovate, adapt, and deliver results from day one. Our IT & Technology Staffing solutions are designed to connect organizations with top-tier technical talent that accelerates product development, strengthens infrastructure, and supports long-term growth.</p>
            <p className="text-center mb-3">We don’t just recruit developers we build high-performance technology teams aligned with your architecture, culture, and strategic roadmap.</p>
            <p className="text-center font-bold ">Build smarter. Innovate faster. Scale confidently.</p>
          </div>
        </section>
      
        <section className="bg-white py-10 md:py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-5">
            <h2 className="text-2xl md:text-4xl font-bold text-center mb-4">Specialized Technology Hiring</h2>
            <p className="text-gray-600 text-center mb-8">We provide access to pre-vetted, high-performing professionals across modern technology domains:</p>
             <div className="space-y-5">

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
  <div className="flex justify-center gap-5">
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
          </div>
        </section>
  
        <section className=" py-10 md:py-16 bg-[#184a88]">
          <div className="max-w-7xl mx-auto px-4 lg:px-5">
            <h2 className="text-2xl md:text-4xl font-bold text-[#fff] text-center mb-4">Flexible Staffing Models</h2>
            <p className=" text-center mb-8 text-[#fff]">We offer adaptable engagement models designed for modern technology teams:</p>
             <div className="grid md:grid-cols-4 gap-4">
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
                  <h3 className="font-bold text-2xl text-[#184a88] mb-3">Our Technical Screening Approach</h3>
                  <p className="text-gray-600 mb-3">Quality is our priority. Every candidate undergoes a structured evaluation process that includes:</p>
                  <ul className="list-disc pl-[19px] text-gray-600 mb-3">
                    <li className="mb-2">Technical skill validation</li>
                    <li className="mb-2">Framework and stack proficiency assessment</li>
                    <li className="mb-2">System design and architecture understanding</li>
                    <li className="mb-2">Experience verification</li>
                    <li className="mb-2">Cultural and team-fit evaluation</li>
                  </ul>
                  <p className="text-gray-600">We ensure that every professional we present is technically capable, performance-ready, and aligned with your organizational goals.</p>
                </div>
              </div>
              <div className="bg-white  overflow-hidden flex flex-col min-h-full rounded-xl shadow-[0_2px_12px_#00000014]">
                <div className="w-full h-[300px] bg-[#f5f5f5] flex items-center justify-center shrink-0 overflow-hidden">
                  <img className="w-full h-full object-cover" src={aboutus2img} />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-2xl text-[#184a88] mb-3">Who We Support</h3>
                  <p className="text-gray-600 mb-3">Our IT staffing services are trusted by:</p>
                  <ul className="list-disc pl-[19px] text-gray-600 mb-3">
                    <li className="mb-2">Startups building their first engineering teams</li>
                    <li className="mb-2">SaaS and product companies scaling development</li>
                    <li className="mb-2">Enterprises undergoing digital transformation</li>
                    <li className="mb-2">Organizations modernizing legacy systems</li>
                    <li className="mb-2">Businesses expanding into global markets</li>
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
            <h2 className="text-2xl md:text-4xl font-bold text-center mb-4">Ready to Build Your Technology Team?</h2>
            <p className=" text-center mb-8">Partner with us to access exceptional IT talent that drives innovation, improves productivity, and strengthens your competitive edge.</p>
            <div className="text-center"><span className="inline-flex mt-4 text-[#184a88] border border-[#184a88] px-8 py-4 rounded-full font-semibold text-lg sm:text-xl font-bold">Let’s power your next phase of digital growth.</span></div>
          </div>
        </section>
  
      </>
    );
};

export default ExecutiveRecruitmentPage;
