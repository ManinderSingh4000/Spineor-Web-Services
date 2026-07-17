
import ServicesGrid from "../../components/industries/common/ServicesGrid";
import StaffingBenefits from "../../components/industries/common/StaffingBenefits";
import { Check } from "lucide-react";
import aboutbannerimg from "../../assets/talent_shortage_bg.png"
import RolesWeStaffFor from "../../components/industries/common/RolesWeStaffFor";
import ECmmerceHeroBanner from "../../assets/e-commerce-hero.jpg";
import techbranding from "../../assets/techbranding.jpg";
import fullrecruitment from "../../assets/fullrecruitment2.jpg";
import talentsourcing from "../../assets/talentsourcing2.jpg";
import techanalytics from "../../assets/recruitmentanalytics.jpg";
import FeatureSection from "../../components/industries/common/FeatureSection";
const ECommerceRetail = () => {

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
    "E-commerce Platform Developers",
    "Digital Product Managers",
    "Performance Marketing Specialists",
    "Customer Experience Strategists",
    "Data Analysts",
    "UX/UI Designers",
  ];
  const stafingheading="Our Expertise"
  const heading="Roles We Hire For"
  const description=``
  const benefits = [
    {
      id: 1,
      title: "Digital Commerce Platforms",
      description: "Experts in developing scalable online stores and marketplace solutions."
    },
    {
      id: 2,
      title: "Performance Marketing & Customer Acquisition",
      description: "Professionals focused on driving traffic, improving conversion rates, and increasing revenue."
    },
    {
      id: 3,
      title: "Customer Experience & Interface Design",
      description: "Design specialists who enhance the online shopping journey."
    },
    {
      id: 4,
      title: "Retail Data Analytics",
      description: "Experts who analyze consumer behavior to optimize business strategies."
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
            E-Commerce & Retail <span className="text-[#184a88]">Talent Solutions</span>
          </h1>
          <h3 className="text-xl font-semibold text-gray-700 mt-3">Building Teams That Deliver Exceptional Digital Commerce Experiences</h3>
          <p className="text-gray-600 mt-4 leading-relaxed">
            The retail industry has evolved dramatically as digital commerce becomes the primary channel for customer engagement. Spineor Technology helps organizations recruit professionals who understand the intersection of technology, marketing, and customer experience.
          </p>

          {/* <button className="bg-white text-[#184a88] font-semibold px-8 py-4 rounded-lg shadow-md hover:bg-gray-100 transition">
            Schedule a Tech Talent Audit
          </button> */}
        </div>

        {/* RIGHT IMAGE CARD */}
        <div className="relative">
          <div className="rounded-lg overflow-hidden">
            <img
              src={ECmmerceHeroBanner}
              alt="Technology Team"
              className="max-h-[550px] ml-auto"
            />
          </div>
        </div>

      </div>

   

    </div>
    <ServicesGrid services={services} heading="Industry Overview" Subtitle="Talent for the Digital Commerce Er" servicesdescription1="The rise of e-commerce platforms, mobile shopping experiences, and data-driven marketing strategies has transformed how retailers interact with their customers. To remain competitive, businesses must build agile teams capable of delivering seamless digital experiences and scalable commerce platforms." servicesdescription2="Spineor Technology connects retail organizations with professionals who bring the technical expertise and digital strategy required to succeed in this rapidly evolving landscape."/>
    
    <FeatureSection  features={features} backgroundImage={aboutbannerimg} heading={heading} description={description} cardImage={techbranding}/>

    <StaffingBenefits benefits={benefits} stafingheading={stafingheading} />

    {/* <RolesWeStaffFor rolesSubtitle={rolesSubtitle} roles={roles} /> */}
    <section className=" py-10 md:py-16 px-6 bg-[#184a88]" >
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl text-white font-bold text-center mb-4">
            Scale Your Digital Commerce Business
          </h2>
          <p className="text-white leading-relaxed text-center">
           Hire professionals who help your brand succeed in the competitive e-commerce marketplace.
          </p>
        </div>
    
    </section>
    </div>
  );
};

export default ECommerceRetail;