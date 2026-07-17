import { useState } from "react";
import { Link } from "react-router-dom";
import { logNavigation } from "../../../utils/navigationLogger";

const accordionData = [
  {
    company: "Tata Steel",
    quote:
      "We have been very pleased with the services of Spineor. They were able to provide us with the personnel we needed quickly and efficiently. The staff was professional, knowledgeable and friendly. They made sure that most of our needs were met in a timely manner. The quality of the personnel they provided was excellent and they have continued to provide us with a steady stream of great candidates. We have been able to find the right people for the right job in a timely and cost-effective manner. We highly recommend Spineor.",
    author: "Kalka Dutta",
    title: "Sr. Manager HRBP WD, CRC & SRB | HRM Profit Centres & Corporate Functions, Tata Steel Ltd",
  },
  {
    company: "Edward Lifesciences",
    quote:
      "Spineor has been a strong business partner to Edwards Lifesciences supporting our business for around 7+ years now through Contractor hiring, amazing service levels around salary processing, relationship manager, query management, employee onboarding and offboarding etc.",
    author: "Malcolm Dsouza",
    title: "Head HR, Edward Lifesciences",
  },
  {
    company: "Mumbai Metro",
    quote:
      "Spineor has served as our trusted partner since 2014. Since that time, they have efficiently managed recruitment and payroll of ticket selling & sales promotion teams for Mumbai Metro Line-1. We value the association and the long-term relationship.",
    author: "Col. Shubhodoy Mukherjee",
    title: "CEO, Mumbai Metro One Pvt Ltd.",
  },
  {
    company: "Schueco",
    quote:
      "Schueco India was associated with Spineor India (earlier Ma Foi Management Consultants) since 2011. I've worked with Spineor on three different needs namely permanent staffing, contract staffing & other workforce solutions in the areas of engineering segment. Spineor has been extremely responsive and resourceful in helping us identify some great candidates. I would have no hesitation in giving my recommendations to use Spineor India Private Limited.",
    author: "Hemant Pramod Salvi",
    title: "Senior Manager – Human Resources, Schueco India Private Limited",
  },
  {
    company: "Steelcase",
    quote:
      "Spineor understands our requirements. They know the brand and know what we want.",
    author: "Praveen Rawal",
    title: "Country Manager – India, Steelcase Asia Pacific",
  },
  {
    company: "Canara Robeco",
    quote:
      "We share a tenured partnership with Spineor, and it has been a smooth journey. We find the team very supportive and professional.",
    author: "Upasna Saboo",
    title: "Head – HR, Canara Robeco",
  },
];

const testimonials = [
  {
    text: "I've been working with Spineor for 21 years now, they've given me the opportunity to experience my best and they've always been there for me. I'm grateful to the Spineor team for this positivity & growth.",
    author: "Prashant",
    bg: "bg-[#f5a623]",
  },
  {
    text: "I have been associated with Spineor for 12 years. I cannot measure how Spineor has helped me build my career. I cannot explain enough but this journey throughout the journey.",
    author: "Payal",
    bg: "bg-[#e05c2a]",
  },
  {
    text: "As a contract employee I have experienced many different employers. I can say with confidence that Spineor cares about their employees - that's why I chose to come back, after all these years.",
    author: "Namita",
    bg: "bg-[#f0c040]",
  },
];

const Testimonial = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full">

      {/* HERO */}
      <section className="bg-[#0d1b3f] text-white px-6 md:px-16 py-14">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">

          <div>
            <p className="text-xs opacity-60 mb-5 tracking-wide">
              home &rsaquo; resources &rsaquo; testimonials
            </p>

            <h1 className="text-4xl font-semibold mb-3">testimonials</h1>

            <p className="text-gray-300 text-sm mb-7">
              see what our clients and candidates have to say about us.
            </p>

            <div className="flex gap-4">
              <Link
                to="/find_a_job"
                onClick={() =>
                  logNavigation("testimonial_looking_for_a_job", "/find_a_job")
                }
                className="border border-white text-white text-sm px-5 py-2 hover:bg-white hover:text-[#0d1b3f] transition-colors inline-flex items-center justify-center"
              >
                looking for a job
              </Link>
              <Link
                to="/for_employer/submit_vacancy"
                onClick={() =>
                  logNavigation(
                    "testimonial_looking_to_hire",
                    "/for_employer/submit_vacancy",
                  )
                }
                className="border border-white text-white text-sm px-5 py-2 hover:bg-white hover:text-[#0d1b3f] transition-colors inline-flex items-center justify-center"
              >
                looking to hire
              </Link>
            </div>
          </div>

          {/* Person group icon */}
          <div className="flex justify-end items-center pr-4">
            <svg viewBox="0 0 260 160" className="w-64 h-40" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Left person */}
              <circle cx="68" cy="46" r="22" stroke="#60a5fa" strokeWidth="5" />
              <path d="M24 148 C24 112 44 94 68 94 C92 94 112 112 112 148" stroke="#60a5fa" strokeWidth="5" strokeLinecap="round" />
              {/* Middle person */}
              <circle cx="128" cy="40" r="24" stroke="#60a5fa" strokeWidth="5" />
              <path d="M80 152 C80 114 100 96 128 96 C156 96 176 114 176 152" stroke="#60a5fa" strokeWidth="5" strokeLinecap="round" />
              {/* Right person */}
              <circle cx="190" cy="46" r="22" stroke="#60a5fa" strokeWidth="5" />
              <path d="M146 148 C146 112 166 94 190 94 C214 94 234 112 234 148" stroke="#60a5fa" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>

        </div>
      </section>



      {/* READ MORE CARDS */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 md:px-16 py-12">
        <h2 className="text-lg font-medium mb-6 text-gray-800">read more</h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-2xl">

          <div className="relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=600&q=80"
              alt="candidate testimonials"
              className="w-full h-[200px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 text-white text-xs font-medium tracking-wide">
              candidate testimonials
            </div>
          </div>

          <div className="relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=600&q=80"
              alt="client testimonials"
              className="w-full h-[200px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 text-white text-xs font-medium tracking-wide">
              client testimonials
            </div>
          </div>

        </div>
      </section>



      {/* CLIENT TESTIMONIALS ACCORDION */}
      <section id="employer" className="bg-[#0d1b3f] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 md:px-16 grid md:grid-cols-2 gap-12 items-start">

          <div>
            <h3 className="text-sm font-semibold mb-3 text-gray-300">Client Testimonials</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Discover the voices of our satisfied clients through their testimonials,
              sharing their experiences and successes with our services.
            </p>
          </div>

          <div>
            {accordionData.map((item, index) => (
              <div
                key={index}
                className="border-b border-gray-600 cursor-pointer"
                onClick={() => toggleAccordion(index)}
              >
                <div className="flex justify-between items-center py-4">
                  <span className="text-sm font-medium text-white">{item.company}</span>
                  <span className="text-blue-400 flex-shrink-0 ml-4">
                    {activeIndex === index ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </span>
                </div>

                {activeIndex === index && (
                  <div className="pb-5 pr-2">
                    {/* Quote mark */}
                    <span className="text-4xl font-serif text-blue-400/50 leading-none">"</span>
                    <p className="text-gray-300 text-sm leading-relaxed mt-1 mb-4 italic">
                      {item.quote}
                    </p>
                    <div className="border-l-2 border-blue-400 pl-3">
                      <p className="text-white text-xs font-semibold">{item.author}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{item.title}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>



      {/* TESTIMONIAL CARDS (talent) */}
      <section id="talent" className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 md:px-16">
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className={`${t.bg} p-7 relative overflow-hidden min-h-[200px] flex flex-col justify-between`}>

                {/* Quote mark */}
                <span className="text-6xl font-serif text-white/40 leading-none absolute top-3 left-5">"</span>

                <p className="text-white text-xs leading-relaxed mt-8 relative z-10">
                  {t.text}
                </p>

                <div className="flex justify-between items-end mt-6 relative z-10">
                  <p className="text-white text-xs font-semibold">— {t.author}</p>

                  {/* Person silhouette icon */}
                  <svg viewBox="0 0 48 56" className="w-10 h-12 opacity-30" fill="white" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="24" cy="14" r="12" />
                    <path d="M4 52 C4 36 12 28 24 28 C36 28 44 36 44 52 Z" />
                  </svg>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>



      {/* CTA */}
      <section className="bg-[#f5f0e8] py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 md:px-16 grid md:grid-cols-2 gap-8 items-center">

          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 leading-snug mb-3">
              upskilling and reskilling: essential ingredients in your future success
            </h2>
            <p className="text-blue-600 text-sm font-medium">
              download the guide to know more about this subject.
            </p>
          </div>

          <div className="md:text-right">
            <button className="border border-gray-700 text-gray-700 text-sm px-8 py-2 hover:bg-gray-700 hover:text-white transition-colors">
              download now
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Testimonial;
