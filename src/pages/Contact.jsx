import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { officesData } from "../data/officesData";

const PersonSearchIcon = () => (
  <svg
    width="120"
    height="120"
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="mx-auto"
  >
    <circle cx="60" cy="60" r="50" stroke="#A0BCC9" strokeWidth="3" />
    <circle cx="60" cy="50" r="18" stroke="#A0BCC9" strokeWidth="3" />
    <path
      d="M35 90C35 75 45 65 60 65C75 65 85 75 85 90"
      stroke="#A0BCC9"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

const BriefcaseSearchIcon = () => (
  <svg
    width="120"
    height="120"
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="mx-auto"
  >
    <circle cx="60" cy="60" r="50" stroke="#A0BCC9" strokeWidth="3" />
    <rect x="45" y="45" width="30" height="25" rx="2" stroke="#A0BCC9" strokeWidth="3" />
    <path
      d="M52 45V40C52 38 54 36 56 36H64C66 36 68 38 68 40V45"
      stroke="#A0BCC9"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <line x1="45" y1="55" x2="75" y2="55" stroke="#A0BCC9" strokeWidth="3" />
  </svg>
);

const Contact = () => {
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const officeCards = useMemo(() => {
    const cards = [];
    Object.entries(officesData || {}).forEach(([countryKey, cities]) => {
      Object.entries(cities || {}).forEach(([cityKey, office]) => {
        cards.push({
          id: `${countryKey}-${cityKey}`,
          countryKey,
          cityKey,
          title: office?.title ?? `${cityKey}, ${countryKey}`,
          address: office?.address ?? "",
          email: office?.email ?? "",
          hours: office?.hours ?? "",
        });
      });
    });
    return cards;
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setStatus({ state: "idle", message: "" });

    const requiredMissing =
      !form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim();
    if (requiredMissing) {
      setStatus({ state: "error", message: "Please fill the required fields." });
      return;
    }

    const to = "hrd@spineor.com";
    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`,
    );

    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    setStatus({ state: "success", message: "Opening your email app to send the message." });
  };

  return (
    <div>
      <section className="bg-[#0f2147] text-white py-10 md:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm mb-4 opacity-80">home / contact</p>
          <h1 className="text-3xl md:text-5xl font-semibold leading-tight">Contact Us</h1>
          <p className="mt-4 max-w-2xl text-white/80">
            Tell us what you’re looking for — hiring support, career questions, or general enquiries.
            We’ll route your message to the right team.
          </p>
        </div>
      </section>

      <section className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h2 className="text-xl font-semibold text-[#0f2147]">Get in touch</h2>
              <p className="mt-2 text-sm text-gray-600 leading-7">
                Prefer email? Reach us at{" "}
                <a className="text-[#184a88] hover:underline" href="mailto:hrd@spineor.com">
                  hrd@spineor.com
                </a>
                . For urgent queries, call{" "}
                <a className="text-[#184a88] hover:underline" href="tel:+17807081869">
                  +1 78070-81869
                </a>
                .
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
                  <div className="text-sm font-semibold text-slate-900">Hiring</div>
                  <div className="mt-1 text-xs text-slate-600">Employer solutions & services</div>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
                  <div className="text-sm font-semibold text-slate-900">Careers</div>
                  <div className="mt-1 text-xs text-slate-600">Jobs, resumes, and advice</div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
                <PersonSearchIcon />
                <h3 className="mt-4 text-base font-semibold text-slate-900 text-center">
                  Looking to hire?
                </h3>
                <p className="mt-2 text-sm text-gray-600 text-center leading-6">
                  Share your role requirements and timelines. We’ll follow up with next steps.
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
                <BriefcaseSearchIcon />
                <h3 className="mt-4 text-base font-semibold text-slate-900 text-center">
                  Looking for opportunities?
                </h3>
                <p className="mt-2 text-sm text-gray-600 text-center leading-6">
                  Ask about roles, share your profile, or get guidance on where to start.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h2 className="text-xl font-semibold text-[#0f2147]">Send a message</h2>
              <p className="mt-2 text-sm text-gray-600">
                Required fields are marked with <span className="text-red-600">*</span>.
              </p>

              {status.state !== "idle" && (
                <div
                  className={`mt-4 rounded-xl px-4 py-3 text-sm ${
                    status.state === "success"
                      ? "bg-green-50 text-green-800 border border-green-100"
                      : "bg-red-50 text-red-800 border border-red-100"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <form onSubmit={onSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700" htmlFor="name">
                      Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={onChange}
                      className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-[#5d94d8]/40"
                      placeholder="Your full name"
                      autoComplete="name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700" htmlFor="email">
                      Email <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={onChange}
                      className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-[#5d94d8]/40"
                      placeholder="name@example.com"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700" htmlFor="phone">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={onChange}
                      className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-[#5d94d8]/40"
                      placeholder="+1 ..."
                      autoComplete="tel"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700" htmlFor="subject">
                      Subject <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={onChange}
                      className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-[#5d94d8]/40"
                      placeholder="How can we help?"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700" htmlFor="message">
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    rows={6}
                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-[#5d94d8]/40"
                    placeholder="Write your message…"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <p className="text-xs text-gray-500">
                    This form opens your email app (no data is stored on the site).
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-[#184a88] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#123a6a] transition"
                  >
                    Send message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">Our offices</h2>
              <p className="mt-2 text-sm text-gray-600">View office details and directions by location.</p>
            </div>
            <Link to="/offices" className="text-sm text-[#184a88] hover:underline">
              View all locations
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {officeCards.map((office) => (
              <Link
                key={office.id}
                to={`/offices/${office.countryKey}/${office.cityKey}`}
                className="block bg-white rounded-2xl border border-gray-200 shadow-sm p-6 hover:border-[#184a88] transition"
              >
                <div className="text-sm text-slate-500 capitalize">
                  {office.cityKey}, {office.countryKey}
                </div>
                <div className="mt-1 text-lg font-semibold text-slate-900">{office.title}</div>
                <div className="mt-3 text-sm text-gray-600 leading-6">{office.address}</div>
                <div className="mt-4 text-sm text-[#184a88]">{office.email}</div>
                {office.hours ? (
                  <div className="mt-1 text-xs text-slate-500">Hours: {office.hours}</div>
                ) : null}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
