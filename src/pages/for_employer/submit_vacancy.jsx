import React, { useState } from "react";

const Submit_Vacancy = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    designation: "",
    industry: "",
    turnover: "",
    strength: "",
    services: "",
    description: "",
    source: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    // integrate API here
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="bg-[#0c2d6b] text-white py-10 md:py-16 px-6 text-center">
        <h1 className="text-3xl font-semibold mb-2">are you hiring?</h1>
        <p className="text-sm mb-6">
          If you're an employer and would like to discuss your hiring needs, fill in the form below and we will call you back.
        </p>
        <div className="flex justify-center gap-4">
          <button className="border px-4 py-2 rounded">fill the form</button>
          <button className="border px-4 py-2 rounded">FAQs by clients</button>
        </div>
      </div>

      {/* Form Section */}
      <div className="max-w-3xl mx-auto py-10 px-6">
        <h2 className="text-lg font-medium mb-6">I'm an employer looking to hire.</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
          <input name="firstName" placeholder="First name" onChange={handleChange} className="input" />
          <input name="lastName" placeholder="Last name" onChange={handleChange} className="input" />
          <input name="email" placeholder="Business email" onChange={handleChange} className="input" />
          <input name="phone" placeholder="Phone number" onChange={handleChange} className="input" />
          <input name="company" placeholder="Company name" onChange={handleChange} className="input" />
          <input name="designation" placeholder="Designation" onChange={handleChange} className="input" />

          {/* Dropdowns */}
          <select name="industry" onChange={handleChange} className="input">
            <option value="">Industry</option>
            <option>IT</option>
            <option>Finance</option>
            <option>Healthcare</option>
          </select>

          <select name="turnover" onChange={handleChange} className="input">
            <option value="">Company turnover</option>
            <option>0-10 Cr</option>
            <option>10-50 Cr</option>
            <option>50+ Cr</option>
          </select>

          <select name="strength" onChange={handleChange} className="input">
            <option value="">Employee strength</option>
            <option>1-50</option>
            <option>50-200</option>
            <option>200+</option>
          </select>

          <select name="services" onChange={handleChange} className="input">
            <option value="">Need your services in</option>
            <option>Permanent Hiring</option>
            <option>Contract Staffing</option>
          </select>

          {/* File Upload */}
          <input type="file" className="input" />

          {/* Description */}
          <textarea
            name="description"
            placeholder="Brief discussion for callback request"
            rows={4}
            onChange={handleChange}
            className="input"
          />

          <select name="source" onChange={handleChange} className="input">
            <option value="">Where did you hear about us?</option>
            <option>Google</option>
            <option>LinkedIn</option>
            <option>Referral</option>
          </select>

          {/* Submit */}
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-4 rounded mt-4 w-fit"
          >
            Submit
          </button>
        </form>
      </div>

      {/* FAQ Section */}
      <div className="bg-blue-600 text-white py-12 px-6">
        <h3 className="text-xl mb-6">frequently asked questions by clients.</h3>

        <div className="space-y-3">
          {[
            "If I submit hiring requirements, am I committed to something?",
            "Can I register all profiles online?",
            "Why should I request a call back?",
            "Who will connect with me once I request a call back?",
            "How long after I submit my request will I get a call back?",
          ].map((q, i) => (
            <details key={i} className="bg-blue-500 p-3 rounded">
              <summary className="cursor-pointer">{q}</summary>
              <p className="text-sm mt-2">Answer placeholder...</p>
            </details>
          ))}
        </div>
      </div>

      {/* Process Section */}
      <div className="py-12 px-6 max-w-5xl mx-auto">
        <h3 className="text-xl mb-6">the recruiting process.</h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border p-6 rounded shadow-sm">
            <h4 className="font-semibold mb-2">
              1. submit your hiring requirements for free
            </h4>
            <p className="text-sm text-gray-600">
              It’s completely free & no strings attached.
            </p>
          </div>

          <div className="bg-blue-600 text-white p-6 rounded shadow-sm">
            <h4 className="font-semibold mb-2">2. we will contact you</h4>
            <p className="text-sm">
              Sharing the services we have to offer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Submit_Vacancy;
