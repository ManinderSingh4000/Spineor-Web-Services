
import ServicesGrid from "../../components/industries/common/ServicesGrid";
import StaffingBenefits from "../../components/industries/common/StaffingBenefits";
import aboutbannerimg from "../../assets/talent_shortage_bg.png"
import RolesWeStaffFor from "../../components/industries/common/RolesWeStaffFor";
import aboutherobanner from "../../assets/TechnologyITTalentSolutions.jpg";
import techbranding from "../../assets/techbranding.jpg";
import fullrecruitment from "../../assets/fullrecruitment.jpg";
import talentsourcing from "../../assets/talentsourcing.jpg";
import techanalytics from "../../assets/techanalytics.jpg";
import FeatureSection from "../../components/industries/common/FeatureSection";

const description = `Our recruitment expertise spans a wide range of technology roles, enabling us to support organizations in building complete and balanced engineering teams.`

const heading = "Roles We Hire For",
descriptiontitle= "Specialized Technology Professionals Across Modern Tech Ecosystems"
const benefits = [
  {
    id: 1,
    title: "Software Engineering & Application Development",
    description: "We source developers with expertise in modern programming languages, frameworks, and scalable application architecture. Our talent pool includes professionals experienced in building high-performance web applications, enterprise platforms, and cloud-native solutions."
  },
  {
    id: 2,
    title: "Cloud Infrastructure & DevOps",
    description: "Our network includes engineers with deep expertise in cloud platforms, infrastructure automation, and continuous delivery practices. These professionals help organizations build resilient and scalable infrastructure while accelerating development cycles."
  },
  {
    id: 3,
    title: "Artificial Intelligence & Data Engineering",
    description: "Data-driven decision-making has become a strategic priority for many organizations. We provide professionals skilled in machine learning, predictive analytics, big data platforms, and advanced data engineering solutions."
  },
  {
    id: 4,
    title: "Cybersecurity & Information Security",
    description: "In an increasingly connected world, cybersecurity has become critical for protecting digital assets. We help organizations hire security experts who design and implement robust security frameworks, protect sensitive data, and ensure compliance with evolving regulations."
  }
];

const stafingheading="Our Areas of Expertise"
const stafingsubheading="Deep Technical Expertise Across Emerging and Enterprise Technologies"

  const roles = [
    { id: 1, title: "Access to a vast network of pre-qualified technology professionals" },
    { id: 2, title: "Deep understanding of modern technology stacks and development ecosystems" },
    { id: 3, title: "Rigorous technical screening and multi-stage candidate evaluation" },
    { id: 4, title: "Faster hiring cycles for high-demand and specialized roles" },
    { id: 5, title: "Flexible hiring models that support both short-term and long-term workforce strategies" }
  ];

  const rolesSubtitle = "Organizations choose Spineor Technology because we go beyond traditional recruitment practices to deliver true talent solutions."
const Technology = () => {

  const services = [
    {
      id: 1,
      image: fullrecruitment,
      title: "Full-Cycle IT Recruitment",
      description:
        "End-to-end recruitment for software engineering, data, and infrastructure roles.",
    },
    {
      id: 2,
      image: talentsourcing,
      title: "Talent Sourcing",
      description:
        "Proactive sourcing of hard-to-find tech talent using specialized networks.",
    },
    {
      id: 3,
      image: techanalytics,
      title: "Tech Analytics",
      description:
        "Data-driven insights to optimize hiring funnels and salary benchmarking.",
    },
  ];

  const features = [
    "Software Engineers (Frontend, Backend, and Full Stack)",
    "Cloud Engineers and Infrastructure Specialists",
    "DevOps Engineers and Site Reliability Engineers",
    "Data Scientists and Machine Learning Engineers",
    "Cybersecurity Analysts and Security Architects",
    "UI/UX Designers and Product Designers",
    "Technical Product Managers and Technology Leaders",
    "Enterprise Architects and Solutions Architects",
  ];
  return (

    <div>
      <div className="relative  w-full flex items-center overflow-hidden">

        {/* Background Image */}
        <div className="absolute inset-0 bg-cover bg-center" />

        <div className="absolute inset-0 bg-[#f5f5f5]"></div>
        <div className="relative max-w-7xl mx-auto px-4 lg:px-5 py-10 md:py-16 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h1 className="text-4xl font-bold">
              Technology & IT Talent Solutions
            </h1>
            <h3 className="text-xl font-semibold text-gray-700 mt-3">Powering Digital Innovation with Exceptional Technology Talent</h3>
            <p className="text-gray-600  mt-3 leading-relaxed">
              Technology continues to redefine how businesses operate, compete, and innovate. At Spineor Technology, we help organizations stay ahead of the curve by connecting them with highly skilled technology professionals who design, build, and maintain the digital solutions that power modern enterprises.
              <br />From emerging startups to global technology companies, we support organizations in building agile, high-performing technology teams capable of delivering scalable platforms, innovative applications, and secure digital infrastructures.
            </p>
          </div>

          {/* RIGHT IMAGE CARD */}
          <div className="relative">
            <div className="rounded-lg overflow-hidden ">
              <img
                src={aboutherobanner}
                alt="Technology Team"
                className="max-h-[550px] ml-auto"
              />
            </div>
          </div>

        </div>



      </div>
      <ServicesGrid services={services} heading="Industry Overview" Subtitle="Enabling Technology Transformation Through Strategic Talent." servicesdescription1="The rapid pace of technological innovation has created unprecedented demand for skilled technology professionals across every industry. Businesses are increasingly relying on advanced technologies such as cloud computing, artificial intelligence, data analytics, and cybersecurity solutions to remain competitive in an evolving digital landscape.
However, the growing demand for specialized talent has made hiring the right professionals more complex than ever. Organizations require individuals who not only possess strong technical capabilities but also understand how technology aligns with business strategy and long-term growth." servicesdescription2="At Spineor Technology, we combine deep industry insight with a robust recruitment methodology to identify and deliver highly qualified technology professionals who can contribute immediately and create long-term value." />
      <FeatureSection features={features} backgroundImage={aboutbannerimg} heading={heading} descriptiontitle={descriptiontitle} description={description} cardImage={techbranding} lastLine={true} />
      <StaffingBenefits benefits={benefits} stafingsubheading={stafingsubheading} stafingheading={stafingheading}/>
      <RolesWeStaffFor rolesHeading="Why Technology Companies Partner With Us" rolesSubtitle={rolesSubtitle} roles={roles} />
      <section className=" py-10 md:py-16 px-6 bg-[#184a88]" >
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl text-white font-bold text-center mb-4">
            Build Future-Ready Technology Teams
          </h2>
          <p className="text-white leading-relaxed text-center">
            Partner with Spineor Technology to access exceptional technology professionals who can transform your digital vision into reality.
          </p>
        </div>
    
    </section>
    </div>
  );
};

export default Technology;