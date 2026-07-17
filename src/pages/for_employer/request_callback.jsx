import React, { useState } from "react";
import { Link } from "react-router-dom";
import { submitCallbackRequest } from "../../utils/formSubmit";

/* ── SVGs ── */
const PersonCircleSVG = () => (
  <svg viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-52 h-52 md:w-64 md:h-64">
    <circle cx="130" cy="130" r="125" stroke="#2175d9" strokeWidth="3" opacity="0.3" />
    <circle cx="130" cy="130" r="100" stroke="#2175d9" strokeWidth="2" opacity="0.2" />
    <circle cx="130" cy="130" r="76" stroke="#2175d9" strokeWidth="8" strokeDasharray="60 300" strokeDashoffset="-20" opacity="0.9" />
    <circle cx="130" cy="130" r="76" stroke="#2175d9" strokeWidth="2" opacity="0.4" />
    {/* Person silhouette */}
    <circle cx="130" cy="108" r="26" fill="#2175d9" opacity="0.85" />
    <path d="M80 178 C80 152 104 138 130 138 C156 138 180 152 180 178" fill="#2175d9" opacity="0.7" />
    {/* Outer ring accent dot */}
    <circle cx="130" cy="54" r="7" fill="#00c8ff" />
    <circle cx="206" cy="130" r="5" fill="#2175d9" opacity="0.6" />
  </svg>
);

const PuzzleSVG = () => (
  <svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-24 h-20">
    <rect x="10" y="10" width="40" height="38" rx="4" fill="#2175d9" opacity="0.15" stroke="#2175d9" strokeWidth="2" />
    <path d="M50 24 Q60 24 60 29 Q60 34 50 34" fill="#2175d9" opacity="0.3" stroke="#2175d9" strokeWidth="1.5" />
    <rect x="60" y="10" width="40" height="38" rx="4" fill="#2175d9" opacity="0.15" stroke="#2175d9" strokeWidth="2" />
    <path d="M60 24 Q50 24 50 29 Q50 34 60 34" fill="white" stroke="#2175d9" strokeWidth="1.5" />
    <rect x="10" y="52" width="40" height="38" rx="4" fill="#2175d9" opacity="0.15" stroke="#2175d9" strokeWidth="2" />
    <path d="M30 52 Q30 42 35 42 Q40 42 40 52" fill="#2175d9" opacity="0.3" stroke="#2175d9" strokeWidth="1.5" />
    <rect x="60" y="52" width="40" height="38" rx="4" fill="#2175d9" opacity="0.8" stroke="#2175d9" strokeWidth="2" />
    <path d="M80 52 Q80 42 75 42 Q70 42 70 52" fill="white" stroke="#2175d9" strokeWidth="1.5" />
    <path d="M60 72 Q50 72 50 67 Q50 62 60 62" fill="#2175d9" opacity="0.3" stroke="#2175d9" strokeWidth="1.5" />
  </svg>
);

/* ── SHARED FIELD STYLES ── */
const inputCls =
  "w-full h-11 rounded-[10px] border border-[#cfd8e3] px-4 text-sm text-[#0f1941] bg-[#f7f9fc] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.95),inset_-2px_-2px_4px_rgba(148,163,184,0.18)] focus:outline-none focus:border-[#7aa6e6] focus:bg-white focus:shadow-[inset_0_1px_2px_rgba(15,25,65,0.1),0_0_0_3px_rgba(33,117,217,0.16)] placeholder:text-gray-400 transition-all";
const selectCls =
  "w-full h-11 rounded-[10px] border border-[#cfd8e3] px-4 text-sm text-[#0f1941] bg-[#f7f9fc] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.95),inset_-2px_-2px_4px_rgba(148,163,184,0.18)] focus:outline-none focus:border-[#7aa6e6] focus:bg-white focus:shadow-[inset_0_1px_2px_rgba(15,25,65,0.1),0_0_0_3px_rgba(33,117,217,0.16)] appearance-none transition-all";

/* ── FAQ DATA ── */
const faqItems = [
  {
    q: "If I submit hiring requirements, am I committed to something?",
    a: "Not at all. Submitting your requirements is completely free and there is no obligation to proceed. It simply helps our consultants understand your needs so they can offer the most relevant solutions.",
  },
  {
    q: "Can I search for all profiles online?",
    a: "Yes. You can browse our talent pool and filter by industry, location, experience level and role type. Our consultants can also share shortlisted profiles directly with you.",
  },
  {
    q: "Why should I submit a job form?",
    a: "Submitting a form ensures our team has all the details needed to call you back with a tailored proposal — saving you time on back-and-forth emails.",
  },
  {
    q: "Why don't I need to select a specific role on each form?",
    a: "Our consultants are trained across all specialisations. Describing your requirement in your own words is often more useful than forcing it into a fixed category.",
  },
  {
    q: "How long after submitting my request will I get a call back?",
    a: "Our team typically responds within one business day. For urgent requirements, please mention it in the message box and we'll prioritise your request.",
  },
  {
    q: "Can I request a callback outside of business hours?",
    a: "Yes, you can submit the form at any time. Our team will follow up during business hours — Monday to Friday, 9 AM to 6 PM IST.",
  },
  {
    q: "Can I include additional documents or attachments when submitting a vacancy?",
    a: "Yes. There is a file upload option on the form where you can attach a job description, org chart, or any supporting documents.",
  },
  {
    q: "I would like details on my requirement and I'm not sure what I need. Do I still fill out this form?",
    a: "Absolutely. Our consultants are here to help you define your needs. Just describe your situation as best you can and we'll guide you through the rest.",
  },
];

/* ── COMPONENT ── */
const Callback = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    sector: "",
    orgSize: "",
    hireType: "",
    vacancies: "",
    roleNeeded: "",
    message: "",
    timeline: "",
    consent: false,
  });
  const [openFaq, setOpenFaq] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.consent) {
      alert("Please agree to the privacy policy before submitting.");
      return;
    }
    if (!formData.firstName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      alert("Please fill in all required fields.");
      return;
    }
    submitCallbackRequest(formData);
    setSubmitted(true);
  };

  return (
    <div className="w-full flex flex-col">

      {/* HERO */}
      <section className="bg-[#0b1f4d] text-white py-14 md:py-10 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs text-gray-400 tracking-widest uppercase mb-3">for employers</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <h1 className="text-[40px] md:text-[62px] tracking-[-3px] leading-[42px] md:leading-[64px]">
                are you hiring?
              </h1>
              <p className="text-base text-gray-300 mt-5 max-w-md leading-relaxed">
                If you're an employer and would like to discuss your hiring needs,
                fill in the form below and we will call you back to share our services
                and understand what we can do to help you.
              </p>
              <div className="flex gap-4 mt-8 flex-wrap">
                <a href="#callback-form">
                  <button className="h-[52px] px-8 border-2 border-white text-white text-base hover:bg-white hover:text-[#0b1f4d] transition rounded">
                    fill the form
                  </button>
                </a>
                <a href="#faq-section">
                  <button className="h-[52px] px-8 border-2 border-white/50 text-white text-base hover:border-white transition rounded">
                    FAQs by clients
                  </button>
                </a>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <PersonCircleSVG />
            </div>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section
        id="callback-form"
        className="py-10 md:py-16 px-6 bg-[radial-gradient(circle_at_20%_10%,#ffffff_0%,#edf2f9_55%,#e5ecf6_100%)]"
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-10">

            {/* Left label */}
            <div className="pt-0 md:pt-4 md:pr-4">
              <p className="text-[18px] md:text-[20px] text-[#0f1941] font-semibold leading-[1.35]">
                I'm an employer looking for...
              </p>
              <p className="text-sm md:text-[15px] text-[#5b6b86] mt-3 leading-6 max-w-[230px]">
                Fill in your details and we'll call you back.
              </p>
            </div>

            {/* Right form */}
            <div className="rounded-2xl border border-[#dbe4f1] bg-[linear-gradient(145deg,#f8fbff_0%,#e9eff9_100%)] shadow-[12px_12px_26px_rgba(136,155,183,0.25),-10px_-10px_24px_rgba(255,255,255,0.95)] p-4 md:p-6">
              {submitted ? (
                <div className="bg-[#eef4ff] border border-[#2175d9] rounded-xl p-8 text-center shadow-[inset_1px_1px_2px_rgba(255,255,255,0.9),inset_-1px_-1px_2px_rgba(148,163,184,0.2)]">
                  <svg className="w-12 h-12 mx-auto mb-4 text-[#2175d9]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="#2175d9" strokeWidth="2"/>
                    <path d="M8 12l3 3 5-5" stroke="#2175d9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h3 className="text-xl font-semibold text-[#0f1941] mb-2">Request submitted!</h3>
                  <p className="text-sm text-gray-500">Our team will call you back within one business day.</p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 rounded-xl border border-[#e3e8f3] bg-[linear-gradient(145deg,#f8fbff_0%,#edf3fb_100%)] p-4 md:p-6 shadow-[inset_1px_1px_1px_rgba(255,255,255,0.9),inset_-1px_-1px_1px_rgba(148,163,184,0.18)]"
                >

                  {/* Name row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      name="firstName" value={formData.firstName} onChange={handleChange}
                      placeholder="First name" required className={inputCls}
                    />
                    <input
                      name="lastName" value={formData.lastName} onChange={handleChange}
                      placeholder="Last name" required className={inputCls}
                    />
                  </div>

                  <input
                    name="email" type="email" value={formData.email} onChange={handleChange}
                    placeholder="Business email" required className={inputCls}
                  />
                  <input
                    name="phone" type="tel" value={formData.phone} onChange={handleChange}
                    placeholder="Phone number" required className={inputCls}
                  />
                  <input
                    name="company" value={formData.company} onChange={handleChange}
                    placeholder="Company name" required className={inputCls}
                  />

                  {/* Sector */}
                  <div className="relative">
                    <select name="sector" value={formData.sector} onChange={handleChange} className={selectCls}>
                      <option value="">Sector</option>
                      {["IT & Technology","Banking & Finance","Healthcare","Manufacturing","Retail","FMCG","Engineering","Other"].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs">▾</span>
                  </div>

                  {/* Organisation size */}
                  <div className="relative">
                    <select name="orgSize" value={formData.orgSize} onChange={handleChange} className={selectCls}>
                      <option value="">Organisation size</option>
                      {["1–50","51–200","201–500","501–1000","1001–5000","5000+"].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs">▾</span>
                  </div>

                  {/* Hire type */}
                  <div className="relative">
                    <select name="hireType" value={formData.hireType} onChange={handleChange} className={selectCls}>
                      <option value="">Hire type</option>
                      {["Permanent","Temporary / Contract","Executive Search","Managed Services","Payroll","Not Sure"].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs">▾</span>
                  </div>

                  {/* Number of vacancies */}
                  <div className="relative">
                    <select name="vacancies" value={formData.vacancies} onChange={handleChange} className={selectCls}>
                      <option value="">Number of vacancies</option>
                      {["1","2–5","6–10","11–25","26–50","50+"].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs">▾</span>
                  </div>

                  {/* Subject with inline dropdown */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <span className="text-sm text-gray-500 whitespace-nowrap">I have a need to recruit someone in</span>
                    <div className="relative flex-1">
                      <select name="roleNeeded" value={formData.roleNeeded} onChange={handleChange} className={selectCls}>
                        <option value="">Please select</option>
                        {["Engineering","Finance & Accounting","IT / Software","Sales & Marketing","HR","Operations","Legal","Healthcare","Other"].map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs">▾</span>
                    </div>
                  </div>

                  {/* Message */}
                  <textarea
                    name="message" value={formData.message} onChange={handleChange}
                    placeholder="I'd like to tell you more about it..."
                    rows={4}
                    className="w-full rounded-[10px] border border-[#cfd8e3] px-4 py-3 text-sm text-[#0f1941] bg-[#f7f9fc] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.95),inset_-2px_-2px_4px_rgba(148,163,184,0.18)] focus:outline-none focus:border-[#7aa6e6] focus:bg-white focus:shadow-[inset_0_1px_2px_rgba(15,25,65,0.1),0_0_0_3px_rgba(33,117,217,0.16)] placeholder:text-gray-400 resize-none transition-all"
                  />

                  {/* Timeline */}
                  <div className="relative">
                    <select name="timeline" value={formData.timeline} onChange={handleChange} className={selectCls}>
                      <option value="">How soon do you need this?</option>
                      {["Immediately","Within 2 weeks","Within a month","1–3 months","3–6 months","Just exploring"].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs">▾</span>
                  </div>

                  {/* Consent */}
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox" name="consent" checked={formData.consent} onChange={handleChange}
                      className="mt-1 w-4 h-4 border border-[#d1d5db] accent-[#2175d9] flex-shrink-0"
                    />
                    <span className="text-xs text-gray-500 leading-5">
                      By submitting this form, I agree to Spineor's{" "}
                      <a href="#" className="text-[#2175d9] underline">privacy policy</a>{" "}
                      and consent to being contacted by our team regarding my hiring requirements.
                      I understand Spineor will process my data in accordance with applicable data
                      protection legislation.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="h-[52px] px-10 text-white text-base rounded-[10px] bg-[linear-gradient(180deg,#4a8fe8_0%,#2175d9_58%,#1a5fba_100%)] shadow-[0_10px_18px_rgba(33,117,217,0.35),inset_0_1px_0_rgba(255,255,255,0.45)] hover:translate-y-[1px] hover:shadow-[0_6px_12px_rgba(33,117,217,0.3),inset_0_1px_0_rgba(255,255,255,0.35)] transition-all"
                  >
                    submit
                  </button>

                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq-section" className="bg-[#2175d9] py-10 md:py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-10">
            <div>
              <h2 className="text-[22px] md:text-[28px] tracking-[-1px] leading-[26px] md:leading-[32px] text-white">
                frequently asked questions online:
              </h2>
            </div>
            <div>
              <div className="space-y-0">
                {faqItems.map((item, i) => (
                  <div key={i}>
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between py-4 border-b border-white/30 text-left"
                    >
                      <span className="text-[14px] text-white pr-4">{item.q}</span>
                      <span className={`text-white flex-shrink-0 text-lg leading-none transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`}>
                        ⌄
                      </span>
                    </button>
                    {openFaq === i && (
                      <div className="bg-[#1a56db] px-4 py-4 text-sm text-blue-100 border-b border-white/20 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <button className="mt-8 h-[48px] px-8 border-2 border-white text-white text-sm hover:bg-white hover:text-[#2175d9] transition rounded">
                get more help
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* THE RECRUITING PROCESS */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-[28px] md:text-[38px] tracking-[-1.5px] leading-[32px] md:leading-[42px] text-[#0f1941] mb-2">
            the recruiting process.
          </h2>
          <p className="text-base text-gray-500 mb-10">
            We will do our best for our recruiting solutions.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Step 1 */}
            <div className="border border-[#e5e7eb] p-8 flex flex-col gap-5">
              <PuzzleSVG />
              <div>
                <p className="text-xs text-[#2175d9] uppercase tracking-widest font-semibold mb-2">step 1</p>
                <h3 className="text-[20px] md:text-[24px] tracking-[-1px] leading-[24px] md:leading-[28px] text-[#0f1941] mb-3">
                  submit your hiring requirements for free.
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  It's completely free and no strings attached. Simply fill in the
                  form above with your hiring details and submit. Our consultants
                  will review your requirement and prepare a tailored response.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-[#0b1f4d] p-8 flex flex-col gap-5">
              <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
                <circle cx="40" cy="40" r="36" stroke="#2175d9" strokeWidth="3" opacity="0.5" />
                <circle cx="40" cy="40" r="24" stroke="#00c8ff" strokeWidth="3" opacity="0.7" />
                <circle cx="40" cy="40" r="10" fill="#2175d9" />
                <path d="M40 16 L40 8 M64 40 L72 40 M40 64 L40 72 M16 40 L8 40" stroke="#2175d9" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <div>
                <p className="text-xs text-[#00c8ff] uppercase tracking-widest font-semibold mb-2">step 2</p>
                <h3 className="text-[20px] md:text-[24px] tracking-[-1px] leading-[24px] md:leading-[28px] text-white mb-3">
                  we will contact you.
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  After reviewing your submission, one of our specialist consultants
                  will call you back — usually within one business day. We'll share
                  the services we have to offer and discuss how we can fulfil your
                  hiring needs without any obligation.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Callback;
