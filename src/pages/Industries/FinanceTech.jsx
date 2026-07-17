
import ServicesGrid from "../../components/industries/common/ServicesGrid";
import StaffingBenefits from "../../components/industries/common/StaffingBenefits";
import { Check } from "lucide-react";
import aboutbannerimg from "../../assets/talent_shortage_bg.png"
import RolesWeStaffFor from "../../components/industries/common/RolesWeStaffFor";
import Financeherobanner from "../../assets/FinanceFinTech.webp";
import techbranding from "../../assets/techbranding.jpg";
import fullrecruitment from "../../assets/fullrecruitment2.jpg";
import talentsourcing from "../../assets/talentsourcing2.jpg";
import techanalytics from "../../assets/recruitmentanalytics.jpg";
import FeatureSection from "../../components/industries/common/FeatureSection";
const FinanceTech = () => {

      const services = [
    {
      id: 1,
      image: fullrecruitment,
      title: "Full-Cycle Finance Recruitment",
      description:
        "End-to-end recruitment for CPA, controller, and analyst roles..",
    },
    {
      id: 2,
      image: talentsourcing,
      title: "Talent Sourcing",
      description:
        "Proactive sourcing of hard-to-find finance talent using specialized networks.",
    },
    {
      id: 3,
      image: techanalytics,
      title: "Financial Analytics",
      description:
        "Data-driven insights to optimize hiring funnels and salary benchmarking.",
    },
  ];

      const features = [
    "FinTech Software Engineers",
    "Financial Analysts and Data Specialists",
    "Blockchain Developers",
    "Risk Management Professionals",
    "Compliance and Regulatory Experts",
    "Payment Systems Specialists",
    "Financial Technology Product Managers",
  ];
  const stafingheading="Our Expertise"
  const heading="Roles We Hire For"
  const description=`Venus Hiring solutions power 15,000+ placements with 94% retention for American employers. We embed specialized recruiters into your workflow, delivering pre-vetted professionals ready to drive financial accuracy.`
  const benefits = [
    {
      id: 1,
      title: "FinTech Platform Development",
      description: "Professionals capable of designing and developing advanced financial technology platforms and digital banking systems."
    },
    {
      id: 2,
      title: "Financial Data Analytics",
      description: "Experts who analyze financial data to support risk management, forecasting, and strategic decision-making."
    },
    {
      id: 3,
      title: "Compliance & Regulatory Expertise",
      description: "Specialists ensuring organizations comply with evolving financial regulations and industry standards."
    },
    {
      id: 4,
      title: "Blockchain & Payment Technologies",
      description: "Engineers developing secure and scalable blockchain-based financial systems and digital payment infrastructures."
    }
  ];
  const roles = [
    { id: 1, title: "Certified Public Accountants (CPAs)" },
    { id: 2, title: "Financial Analysts" }, 
    {id:3,title:"Tax, Audit & Compliance Roles"},
    {id:4,title:"Leadership & Executive Roles"}
  ];
  const rolesSubtitle = "Full-Cycle Recruitment, Talent Sourcing, Candidate Screening, Accounting Expertise, Finance Staffing Solutions, Executive Finance Search."
  return (

    <div>
    <div className="relative  w-full flex items-center overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#f5f5f5]"></div>

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <div>


          <h1 className="text-4xl font-bold">
            Finance & FinTech <span className="text-[#184a88]">Talent Solutions</span>
          </h1>
            <h3 className="text-xl font-semibold text-gray-700 mt-3">Empowering Financial Institutions with Future-Ready Talent</h3>

          <p className="text-gray-600 mt-4 leading-relaxed">
            Financial institutions are experiencing a significant shift as digital technologies reshape the way financial services are delivered. Spineor Technology helps organizations navigate this transformation by connecting them with professionals who combine financial expertise with advanced technological capabilities.
          </p>
        </div>

        {/* RIGHT IMAGE CARD */}
        <div className="relative">
          <div className="">
            <img
              src={Financeherobanner}
              alt="Technology Team"
              className="max-h-[550px] ml-auto"
            />
          </div>
        </div>

      </div>

   

    </div>
    <ServicesGrid services={services} heading="Industry Overview" Subtitle="Talent for the Next Generation of Financial Services" servicesdescription1="The financial services industry has entered a new era characterized by digital banking, fintech innovation, and data-driven financial strategies. Organizations must constantly evolve to meet changing customer expectations while maintaining regulatory compliance and operational efficiency." servicesdescription2="As fintech platforms, blockchain technologies, and digital payment systems continue to expand, the demand for specialized professionals has grown rapidly. Spineor Technology provides financial institutions with highly qualified professionals who understand the complexities of modern finance and the technologies that drive innovation in the sector."/>
    
    <FeatureSection  features={features} backgroundImage={aboutbannerimg} heading={heading} cardImage={techbranding}/>

    <StaffingBenefits benefits={benefits} stafingheading={stafingheading} />

    {/* <RolesWeStaffFor rolesSubtitle={rolesSubtitle} roles={roles} /> */}
    <section className=" py-10 md:py-16 px-6 bg-[#184a88]" >
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl text-white font-bold text-center mb-4">
            Hire Talent Driving Financial Innovation
          </h2>
          <p className="text-white leading-relaxed text-center">
            Build high-performing teams capable of shaping the future of financial services.
          </p>
        </div>
    
    </section>
    
    </div>
  );
};

export default FinanceTech;