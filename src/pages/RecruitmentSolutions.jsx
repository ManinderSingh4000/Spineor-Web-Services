import PermanentRecruitmentimg from "../../src/assets/Services/Permanent-Recruitment.png"
import aboutus1img from "../../src/assets/Services/img-1.jpg"
import aboutus2img from "../../src/assets/Services/img-2.jpg"
import aboutbannerimg from "../assets/talent_shortage_bg.png"

const ServicesPage = () => {
  const items = [
    {
      title: "Permanent Recruitment",
      text: "Secure long-term professionals who align with your technical needs, culture, and strategic objectives. Our focus is on retention, performance, and long-term value creation."
    },
    {
      title: "Contract Recruitment",
      text: "Access highly skilled professionals for short-term assignments, specialized projects, or peak workload demands — without long-term commitment."
    },
    {
      title: "Executive Search & Leadership Hiring",
      text: "Confidential and strategic recruitment of senior leaders, including CTOs, IT Directors, and technology executives who drive innovation and transformation."
    },
    {
      title: "Contract-to-Hire",
      text: "Evaluate talent in real-world scenarios before making a permanent commitment. This flexible model reduces hiring risk while ensuring strong cultural and performance alignment."
    },
    {
      title: "Temporary & Project-Based Staffing",
      text: "Rapid deployment of experienced professionals to support urgent requirements, digital initiatives, system upgrades, or product launches."
    }
  ];
  const Processitems = [
    {
      number: "01.",
      title: "Requirement Discovery",
      text: "We begin with a detailed consultation to understand your business goals, technical environment, team structure, and hiring priorities."
    },
    {
      number: "02.",
      title: "Strategic Talent Sourcing",
      text: "Leveraging our extensive network and advanced sourcing strategies, we identify top-tier professionals suited to your needs."
    },
    {
      number: "03.",
      title: "Rigorous Screening & Evaluation",
      text: "Each candidate undergoes comprehensive technical assessments, experience validation, and cultural fit analysis."
    },
    {
      number: "04.",
      title: "Shortlisting & Interview Management",
      text: "We present only the most qualified candidates and coordinate interviews efficiently to streamline your decision-making process."
    },
    {
      number: "05.",
      title: "Offer & Onboarding Support",
      text: "From negotiation to documentation and onboarding coordination, we ensure a seamless and professional hiring experience."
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
              Transforming Talent Acquisition into a  <span className="text-[#184a88]">Strategic Advantage</span>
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
          <p className="text-center mb-3">In today’s competitive market, hiring is more than filling positions — it’s about building the foundation for innovation, productivity, and long-term success. The right talent drives growth, strengthens culture, and accelerates business outcomes.</p>
          <p className="text-center mb-3">Our Recruitment Solutions are designed to help organizations hire smarter, faster, and more strategically. We combine industry expertise, structured screening methodologies, and a consultative approach to ensure every placement delivers measurable impact. Whether you are expanding your core team, launching a new initiative, or strengthening leadership, we provide recruitment solutions aligned with your business vision.</p>
          <p className="text-center font-bold ">Precision hiring. Sustainable growth. Lasting impact.</p>
        </div>
      </section>

      <section className="bg-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <h2 className="text-2xl md:text-4xl font-bold text-center mb-4">Our Recruitment Services</h2>
          <p className="text-gray-600 text-center mb-8">We offer flexible hiring models tailored to evolving workforce demands:</p>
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

            {/* Row 2 - Centered */}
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
          <h2 className="text-2xl md:text-4xl font-bold text-[#fff] text-center mb-4">Our Recruitment Process</h2>
          <p className=" text-center mb-8 text-[#fff]">Our structured recruitment methodology ensures quality, speed, and alignment at every stage:</p>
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
                <h3 className="font-bold text-2xl text-[#184a88] mb-3">Industries We Serve</h3>
                <p className="text-gray-600 mb-3">Our recruitment expertise supports organizations across diverse sectors, including:</p>
                <ul className="list-disc pl-[19px] text-gray-600 mb-3">
                  <li className="mb-2">Information Technology & SaaS</li>
                  <li className="mb-2">FinTech & Financial Services</li>
                  <li className="mb-2">E-commerce & Retail Technology</li>
                  <li className="mb-2">Healthcare IT</li>
                  <li className="mb-2">Enterprise Digital Transformation</li>
                </ul>
                <p className="text-gray-600">We understand the specific hiring challenges within each industry and tailor our strategies accordingly.</p>
              </div>
            </div>
            <div className="bg-white  overflow-hidden flex flex-col min-h-full rounded-xl shadow-[0_2px_12px_#00000014]">
              <div className="w-full h-[300px] bg-[#f5f5f5] flex items-center justify-center shrink-0 overflow-hidden">
                <img className="w-full h-full object-cover" src={aboutus2img} />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-2xl text-[#184a88] mb-3">Why Partner With Us</h3>
                <ul className="list-disc pl-[19px] text-gray-600 mb-3">
                  <li className="mb-2">Deep specialization in IT and technology hiring</li>
                  <li className="mb-2">Strong focus on quality and long-term retention</li>
                  <li className="mb-2">Accelerated time-to-hire without compromising standards</li>
                  <li className="mb-2">Transparent communication and consultative engagement</li>
                  <li className="mb-2">End-to-end recruitment and operational support</li>
                </ul>
                <p className="text-gray-600">We don’t simply fill vacancies we build teams that drive performance and sustainable growth.</p>
              </div>

            </div>

          </div>
        </div>
      </section>

      <section className=" py-10 md:py-16 bg-white"
        style={{
          backgroundImage: `url(${aboutbannerimg})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'contain'
        }}>
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <h2 className="text-2xl md:text-4xl font-bold text-center mb-4">Ready to Strengthen Your Workforce?</h2>
          <p className=" text-center mb-8">Partner with us to secure exceptional talent aligned with your goals and positioned to make an immediate impact.</p>
          <div className="text-center"><span className="inline-flex mt-4 text-[#184a88] border border-[#184a88] px-8 py-4 rounded-full font-semibold text-lg sm:text-xl font-bold">Let’s build your next high-performing team.</span></div>
        </div>
      </section>

    </>
  );
};

export default ServicesPage;
