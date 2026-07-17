
import ServicesGrid from "../../components/industries/common/ServicesGrid";
import StaffingBenefits from "../../components/industries/common/StaffingBenefits";
import aboutbannerimg from "../../assets/talent_shortage_bg.png"
import RolesWeStaffFor from "../../components/industries/common/RolesWeStaffFor";
import healthcarebanner from "../../assets/healthcare.png";
import techbranding from "../../assets/techbranding.jpg";
import fullrecruitment from "../../assets/fullrecruitment2.jpg";
import talentsourcing from "../../assets/talentsourcing2.jpg";
import techanalytics from "../../assets/recruitmentanalytics.jpg";
import FeatureSection from "../../components/industries/common/FeatureSection";

const Healthcare = () => {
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
    "Healthcare IT Specialists",
    "Health Informatics Professionals",
    "Clinical Data Analysts",
    "Medical Technology Engineers",
    "Healthcare Operations Managers",
    "Regulatory and Compliance Specialists",
    "Healthcare Project Managers",
    "Digital Health Technology Experts",
  ];
  const stafingheading="Our Areas of Expertise"
  const heading="Roles We Hire For"
  const description=``
  const benefits = [
    {
      id: 1,
      title: "Healthcare Technology & Digital Health Systems",
      description: "Professionals who design, implement, and manage healthcare information systems and digital health platforms."
    },
    {
      id: 2,
      title: "Clinical Data & Medical Analytics",
      description: "Experts capable of managing complex healthcare datasets and delivering insights that support clinical research and operational efficiency."
    },
    {
      id: 3,
      title: "Healthcare Operations & Administration",
      description: "Professionals focused on optimizing healthcare workflows, improving operational performance, and enhancing service delivery."
    },
    {
      id: 4,
      title: "Regulatory Compliance & Quality Assurance",
      description: "Specialists who ensure healthcare organizations meet regulatory standards and maintain the highest levels of quality and patient safety."
    }
  ];
  const roles = [
    { id: 1, title: "Deep understanding of healthcare industry requirements" },
    { id: 2, title: "Access to highly specialized healthcare professionals" }, 
    {id:3,title:"Thorough candidate verification and credential validation"},
    {id:4,title:"Reliable recruitment processes designed for critical roles"},
    {id:5,title:"Long-term partnership approach focused on workforce stability"}
  ];
  const rolesSubtitle = ""
  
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
            Healthcare & Life Sciences <span className="text-[#184a88]">Talent Solutions</span>
          </h1>
            <h3 className="text-xl font-semibold text-gray-700 mt-3">Supporting Innovation and Excellence in Modern Healthcare</h3>

          <p className="text-gray-600 mt-4 leading-relaxed">
            Healthcare organizations operate in a complex and highly regulated environment where innovation, efficiency, and patient care must remain perfectly balanced. At Spineor Technology, we support healthcare institutions by delivering professionals who possess the expertise, dedication, and industry understanding required to advance healthcare systems and improve patient outcomes.
          </p>

          {/* <button className="bg-white text-[#184a88] font-semibold px-8 py-4 rounded-lg shadow-md hover:bg-gray-100 transition">
            Schedule a Tech Talent Audit
          </button> */}
        </div>

        {/* RIGHT IMAGE CARD */}
        <div className="relative">
          <div className="">
            <img
              src={healthcarebanner}
              alt="Technology Team"
              className="max-h-[550px] ml-auto"
            />
          </div>
        </div>

      </div>

   

    </div>
    <ServicesGrid services={services} heading="Industry Overview" Subtitle="Talent That Enables Healthcare Innovation" servicesdescription1="The healthcare and life sciences sectors are undergoing rapid transformation driven by advances in medical technology, digital health platforms, and data-driven healthcare solutions. As organizations continue to adopt new technologies and improve healthcare delivery systems, the demand for skilled professionals has grown significantly. Hospitals, healthcare technology providers, pharmaceutical companies, and research organizations must build multidisciplinary teams capable of navigating both technological and regulatory challenges." servicesdescription2="Spineor Technology partners with healthcare organizations to provide professionals who bring specialized knowledge, technical capabilities, and a deep commitment to advancing healthcare innovation." />
    
    <FeatureSection  features={features} backgroundImage={aboutbannerimg} heading={heading} description={description} cardImage={techbranding} lastLine={false}/>

    <StaffingBenefits benefits={benefits} stafingheading={stafingheading} />

    <RolesWeStaffFor rolesHeading="Why Healthcare Organizations Choose Us" roles={roles} lastLine={false}/>
    <section className=" py-10 md:py-16 px-6 bg-[#184a88]" >
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl text-white font-bold text-center mb-4">
            Strengthen Your Healthcare Workforce
          </h2>
          <p className="text-white leading-relaxed text-center">
            Access skilled professionals who help healthcare organizations deliver exceptional care and drive meaningful innovation.
          </p>
        </div>
    
    </section>
    </div>
  );
};

export default Healthcare;