import React, { useMemo } from "react";
import Services from "../components/Services";

import FAQSection from "../components/about/FAQSection";
import faq from "../assets/faq.avif"
import executiveRecruitmentImg from "../assets/Executive-Recruitment.svg";
import permanentRecruitmentImg from "../assets/Permanent-Recruitment.svg";
import temporaryRecruitmentImg from "../assets/Temporary-Recruitment.svg";
import payrollServicesImg from "../assets/Payroll-Services.svg";
import servicesImg from "../assets/Services/D4DF9BFE-20F0-41A7-80B94C9559BA6A94-1.png";

const baseFaqCards = [
  {
    id: "faq-job-seekers",
    title: "Job Seekers & Applicants",
    hoverDescription:
      "Get answers on applying for jobs, eligibility, application updates, and interview process support.",
    path: "#faq-job-seekers"
  },
  {
    id: "faq-employers",
    title: "Employers & Clients",
    hoverDescription:
      "Explore hiring services, turnaround time, candidate quality checks, and customized recruitment solutions.",
    path: "#faq-employers"
  },
  {
    id: "faq-media-partnerships",
    title: "Media & Industry Partnerships",
    hoverDescription:
      "Find details on collaborations, interviews, co-branded content, and event participation opportunities.",
    path: "#faq-media-partnerships"
  },
  {
    id: "faq-job-scams",
    title: "Job Scams & Safety",
    hoverDescription:
      "Learn how to identify fake offers, report suspicious messages, and protect your personal information.",
    path: "#faq-job-scams"
  }
];

const faqContentById = {
  "faq-job-seekers": [
    {
      question: "How do I apply for jobs through Spineor?",
      answer:
        "Browse open roles, submit your resume, and our team will contact you if your profile matches the job requirements."
    },
    {
      question: "Do I need to pay any fee as a candidate?",
      answer:
        "No. Candidate services are free of charge, and we never ask applicants for payment during hiring."
    },
    {
      question: "Can freshers apply for available roles?",
      answer:
        "Yes. We publish opportunities for both freshers and experienced professionals based on client needs."
    },
    {
      question: "How will I know the status of my application?",
      answer:
        "Our recruiters share updates via email or phone when your profile is shortlisted or moves to the next stage."
    },
    {
      question: "Can I apply for more than one role?",
      answer:
        "Yes, you can apply to multiple relevant roles if your skills align with the job descriptions."
    }
  ],
  "faq-employers": [
    {
      question: "What hiring services do you provide for employers?",
      answer:
        "We support permanent hiring, contract staffing, executive search, and project-based recruitment services."
    },
    {
      question: "How quickly can you share shortlisted candidates?",
      answer:
        "For most roles, we can share an initial shortlist within a few business days after requirement alignment."
    },
    {
      question: "Do you handle niche and leadership hiring?",
      answer:
        "Yes. Our team supports specialized technical hiring as well as senior and leadership-level mandates."
    },
    {
      question: "How do you ensure candidate quality?",
      answer:
        "We run structured screening, skill validation, and role-fit checks before sharing candidate profiles."
    },
    {
      question: "Can we request customized hiring support?",
      answer:
        "Absolutely. We tailor sourcing and engagement models based on your industry, timelines, and hiring volume."
    }
  ],
  "faq-media-partnerships": [
    {
      question: "Do you collaborate on media and industry initiatives?",
      answer:
        "Yes, we collaborate on talent reports, hiring insights, and industry-focused campaigns with relevant partners."
    },
    {
      question: "How can we propose a partnership?",
      answer:
        "Share your proposal through our contact form with objectives, target audience, and expected outcomes."
    },
    {
      question: "Are spokesperson interviews available?",
      answer:
        "Depending on availability, our experts can participate in interviews and discussions on workforce trends."
    },
    {
      question: "Can partners co-create content with your team?",
      answer:
        "Yes. We support co-branded webinars, articles, and research content aligned to recruitment and talent topics."
    },
    {
      question: "Do you support event participation requests?",
      answer:
        "We review speaking and event collaboration requests based on relevance, timeline, and strategic fit."
    }
  ],
  "faq-job-scams": [
    {
      question: "How can I identify a fake job offer?",
      answer:
        "Be cautious of offers without interviews, requests for money, or unofficial email domains pretending to represent us."
    },
    {
      question: "Does Spineor ask candidates for payment?",
      answer:
        "No. We never request payment for interviews, job offers, onboarding, or documentation."
    },
    {
      question: "Where should I report suspicious activity?",
      answer:
        "Report suspicious calls, emails, or messages through our official contact channels with screenshots if possible."
    },
    {
      question: "What should I do if I shared personal information?",
      answer:
        "Immediately change passwords, notify your bank if needed, and contact us so we can investigate further."
    },
    {
      question: "How can I verify recruiter communication?",
      answer:
        "Always verify sender details and only trust communication from official company email domains and channels."
    }
  ]
};

const FaqPage = () => {
  const faqs = useMemo(() => {
    const imagePool = [
      servicesImg,
      executiveRecruitmentImg,
      permanentRecruitmentImg,
      temporaryRecruitmentImg,
      payrollServicesImg
    ];

    // Pick random images once per page load; ensure no duplicates until pool is exhausted.
    const available = [...imagePool];

    return baseFaqCards.map((card) => {
      const idx = Math.floor(Math.random() * available.length);
      const imgSrc = available.splice(idx, 1)[0] ?? imagePool[0];
      return { ...card, imgSrc };
    });
  }, []);

  return (
    <div>
     <section className="bg-gray-50 py-10 md:py-16 px-6">
  <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-12">

    {/* Left Content */}
    <div>
      <h1 className="text-4xl md:text-5xl font-bold text-[#1c2b4a] leading-tight mb-6">
        FAQs: questions <br /> and answers about <br /> spineor.
      </h1>

      <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
        On this page we provide answers to the most common questions
        that applicants and companies ask us.
      </p>
    </div>

    {/* Right Image */}
    <div className="flex justify-center md:justify-end">
      <img
        src={faq}
        alt="FAQ Illustration"
        className="w-full max-w-md rounded-xl shadow-lg object-cover"
      />
    </div>

  </div>
</section>


      <Services
        data={faqs} heading="Frequently Asked Questions"
      />
      <FAQSection
        id="faq-job-seekers"
        tagline="FAQ Category"
        title="Job Seekers & Applicants FAQs"
        questions={faqContentById["faq-job-seekers"]}
      />
      <FAQSection
        id="faq-employers"
        tagline="FAQ Category"
        title="Employers & Clients FAQs"
        questions={faqContentById["faq-employers"]}
      />
      <FAQSection
        id="faq-media-partnerships"
        tagline="FAQ Category"
        title="Media & Industry Partnerships FAQs"
        questions={faqContentById["faq-media-partnerships"]}
      />
      <FAQSection
        id="faq-job-scams"
        tagline="FAQ Category"
        title="Job Scams & Safety FAQs"
        questions={faqContentById["faq-job-scams"]}
      />

    </div>
  );
};

export default FaqPage;