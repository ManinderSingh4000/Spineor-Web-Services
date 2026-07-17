
import ServicesGrid from "../../components/industries/common/ServicesGrid";
import StaffingBenefits from "../../components/industries/common/StaffingBenefits";
import { Check } from "lucide-react";
import aboutbannerimg from "../../assets/talent_shortage_bg.png"
import RolesWeStaffFor from "../../components/industries/common/RolesWeStaffFor";
import ManufacturingEngineeringbanner from "../../assets/ManufacturingEngineering.png";
import techbranding from "../../assets/techbranding.jpg";
import fullrecruitment from "../../assets/fullrecruitment2.jpg";
import talentsourcing from "../../assets/talentsourcing2.jpg";
import techanalytics from "../../assets/recruitmentanalytics.jpg";
import FeatureSection from "../../components/industries/common/FeatureSection";
const ManufacturingSkilled = () => {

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
    "Mechanical Engineers",
    "Industrial Engineers",
    "Process Improvement Specialists",
    "Operations Managers",
    "Quality Assurance Engineers",
    "Supply Chain and Logistics Professionals",
  ];
  const stafingheading="Finance Staffing Benefits (ROI-Focused)"
  const heading="Roles We Hire For"
  const description=``
  const benefits = [
    {
      id: 1,
      title: "Reduced Hiring Costs",
      description: "Lower recruitment spend by eliminating agency markups and improving hiring efficiency."
    },
    {
      id: 2,
      title: "Cost-Effective Solutions",
      description: "Flexible staffing models optimize costs and improve ROI."
    },
    {
      id: 3,
      title: "Access to Top Talent",
      description: "Leverage our extensive network to find the best finance professionals."
    },
    {
      id: 4,
      title: "Scalable Workforce",
      description: "Quickly scale your team up or down based on project needs."
    },
    {
      id: 5,
      title: "Compliance & Risk Mitigation",
      description: "Ensure compliance with all regulations and reduce hiring risks."
    }
  ];
  const roles = [
    { id: 1, title: "Engineering Design and Product Development" },
    { id: 2, title: "Manufacturing Process Optimization" }, 
    {id:3,title:"Quality Assurance and Compliance"},
    {id:4,title:"Supply Chain and Logistics Management"}
  ];
  const rolesSubtitle = "Our Expertise"
  return (

    <div>
     <div className="relative  w-full flex items-center overflow-hidden">
          
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            // style={{
            //   backgroundImage:
            //     "url('/images/office-bg.jpg')", // replace with your background image
            // }}
          />
    
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-[#f5f5f5]"></div>
    
          {/* Content Container */}
          <div className="relative max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-12 items-center">
            
            {/* LEFT CONTENT */}
            <div>
    
    
              <h1 className="text-4xl font-bold">
                Manufacturing & Engineering <span className="text-[#184a88]">Talent Solutions</span>
              </h1>
              <h3 className="text-xl font-semibold text-gray-700 mt-3">Supporting Industrial Innovation with Skilled Engineering Professionals</h3>
              <p className="text-gray-600 mt-4 leading-relaxed">
                Manufacturing organizations require highly skilled engineers and operational experts to maintain efficiency, adopt advanced technologies, and optimize production systems.
              </p>
    
              {/* <button className="bg-white text-[#184a88] font-semibold px-8 py-4 rounded-lg shadow-md hover:bg-gray-100 transition">
                Schedule a Tech Talent Audit
              </button> */}
            </div>
    
            {/* RIGHT IMAGE CARD */}
            <div className="relative">
              <div className="rounded-lg overflow-hidden">
                <img
                  src={ManufacturingEngineeringbanner}
                  alt="Technology Team"
                  className="max-h-[550px] ml-auto"
                />
              </div>
            </div>
    
          </div>
    
       
    
        </div>
    <ServicesGrid services={services} heading="Industry Overview" servicesdescription1="The modern manufacturing sector is evolving rapidly with the integration of automation, advanced robotics, and data-driven operational strategies. Companies must continuously improve efficiency, reduce production costs, and maintain high quality standards while adapting to technological advancements." servicesdescription2="Spineor Technology helps organizations recruit engineering professionals capable of improving manufacturing processes and driving operational excellence."/>
    
    <FeatureSection  features={features} backgroundImage={aboutbannerimg} heading={heading} description={description} cardImage={techbranding}/>

    {/* <StaffingBenefits benefits={benefits} stafingheading={stafingheading} /> */}

    <RolesWeStaffFor rolesSubtitle={rolesSubtitle} roles={roles} />
    <section className=" py-10 md:py-16 px-6 bg-[#184a88]" >
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl text-white font-bold text-center mb-4">
            Build High-Performance Engineering Teams
          </h2>
          <p className="text-white leading-relaxed text-center">
           Access skilled professionals who improve efficiency, innovation, and operational performance.
          </p>
        </div>
    
    </section>
    </div>
  );
};

export default ManufacturingSkilled;