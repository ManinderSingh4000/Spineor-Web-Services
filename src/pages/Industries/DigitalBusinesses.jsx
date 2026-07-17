
import ServicesGrid from "../../components/industries/common/ServicesGrid";
import StaffingBenefits from "../../components/industries/common/StaffingBenefits";
import { Check } from "lucide-react";
import aboutbannerimg from "../../assets/talent_shortage_bg.png"
import RolesWeStaffFor from "../../components/industries/common/RolesWeStaffFor";
import DigitalBusinessBanner from "../../assets/DigitalBusinessBanner.jpg";
import techbranding from "../../assets/techbranding.jpg";
import fullrecruitment from "../../assets/fullrecruitment2.jpg";
import talentsourcing from "../../assets/talentsourcing2.jpg";
import techanalytics from "../../assets/recruitmentanalytics.jpg";
import FeatureSection from "../../components/industries/common/FeatureSection";
const DigitalBusinesses = () => {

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
    "Full Stack Developers",
    "Product Managers",
    "DevOps Engineers",
    "Growth Marketing Specialists",
    "UI/UX Designers",
    "Startup Technology Advisors",
  ];
  const stafingheading="Our Expertise"
  const heading="Roles We Hire For"
  const description=``
  const benefits = [
    {
      id: 1,
      title: "Product Development & Engineering",
      description: "Professionals who build scalable digital products from concept to launch."
    },
    {
      id: 2,
      title: "Growth & Customer Acquisition",
      description: "Experts who design and execute data-driven growth strategies."
    },
    {
      id: 3,
      title: "Technology Infrastructure",
      description: "Engineers who develop scalable cloud architectures and digital platforms."
    },
    {
      id: 4,
      title: "Startup Leadership",
      description: "Professionals capable of guiding startups through early-stage growth and expansion."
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
                Startup & Digital Business <span className="text-[#184a88]">Talent Solutions</span>
              </h1>
              <h3 className="text-xl font-semibold text-gray-700 mt-3">Helping Innovative Companies Build Teams That Scale</h3>
              <p className="text-gray-600 mt-4 leading-relaxed">
                Startups operate in fast-paced environments where the right talent can determine the success of a product or business model. Spineor Technology helps emerging companies recruit professionals who thrive in dynamic, high-growth environments.
              </p>
    
              {/* <button className="bg-white text-[#184a88] font-semibold px-8 py-4 rounded-lg shadow-md hover:bg-gray-100 transition">
                Schedule a Tech Talent Audit
              </button> */}
            </div>
    
            {/* RIGHT IMAGE CARD */}
            <div className="relative">
              <div className="rounded-lg overflow-hidden">
                <img
                  src={DigitalBusinessBanner}
                  alt="Technology Team"
                  className="max-h-[550px] ml-auto"
                />
              </div>
            </div>
    
          </div>
    
       
    
        </div>
    <ServicesGrid services={services} heading="Industry Overview" servicesdescription1="Startups require versatile professionals who can contribute across multiple areas of the business, from product development and technology infrastructure to growth marketing and operational strategy." servicesdescription2="Our recruitment approach focuses on identifying candidates who possess not only strong technical skills but also the adaptability and entrepreneurial mindset required to succeed in startup environments."/>
    
    <FeatureSection  features={features} backgroundImage={aboutbannerimg} heading={heading} description={description} cardImage={techbranding}/>

    <StaffingBenefits benefits={benefits} stafingheading={stafingheading} />

    {/* <RolesWeStaffFor rolesSubtitle={rolesSubtitle} roles={roles} /> */}
    <section className=" py-10 md:py-16 px-6 bg-[#184a88]" >
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl text-white font-bold text-center mb-4">
            Scale Your Startup with Exceptional Talent
          </h2>
          <p className="text-white leading-relaxed text-center">
           Partner with Spineor Technology to build agile teams capable of turning innovative ideas into successful businesses.
          </p>
        </div>
    
    </section>
    </div>
  );
};

export default DigitalBusinesses;