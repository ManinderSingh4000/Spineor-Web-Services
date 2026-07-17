import React from "react";

const sections = [
  {
    title: "Overview",
    body: [
      "This Privacy Policy explains how Spineor collects, uses, discloses, and safeguards your information when you visit our website or use our services. By accessing the website, you agree to the terms of this policy.",
    ],
  },
  {
    title: "Information We Collect",
    body: [
      "We may collect information you provide directly, such as your name, email address, phone number, resume/CV, and any other details submitted through forms.",
      "We may also collect limited technical data such as IP address, browser type, device information, pages visited, and approximate location derived from IP for security and analytics purposes.",
    ],
  },
  {
    title: "How We Use Information",
    body: [
      "We use your information to respond to inquiries, provide requested services, process applications, improve our website, and communicate important updates.",
      "We may use aggregated/anonymous analytics to understand usage patterns and enhance the user experience.",
    ],
  },
  {
    title: "Cookies & Tracking",
    body: [
      "We may use cookies and similar technologies to remember preferences, measure performance, and improve the website. You can control cookies through your browser settings; disabling cookies may affect some features.",
    ],
  },
  {
    title: "Sharing & Disclosure",
    body: [
      "We do not sell your personal information. We may share information with trusted service providers who help operate our website and services, under confidentiality obligations.",
      "We may disclose information if required by law, to protect rights and safety, or to prevent fraud and misuse.",
    ],
  },
  {
    title: "Data Retention",
    body: [
      "We retain personal information only as long as necessary to fulfill the purposes described in this policy, comply with legal obligations, resolve disputes, and enforce agreements.",
    ],
  },
  {
    title: "Security",
    body: [
      "We implement reasonable administrative, technical, and physical safeguards to protect your information. However, no method of transmission or storage is 100% secure.",
    ],
  },
  {
    title: "Your Choices",
    body: [
      "You may request access, correction, or deletion of your personal information where applicable. You may also opt out of non-essential communications.",
    ],
  },
  {
    title: "Changes To This Policy",
    body: [
      "We may update this Privacy Policy from time to time. Updates will be posted on this page and will take effect when published.",
    ],
  },
  {
    title: "Contact",
    body: [
      "For questions about this Privacy Policy, please contact Spineor using the contact details available on the website.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#f7f5f0] font-sans">
      <section className="bg-[#111d52] text-white">
        <div className="max-w-6xl mx-auto px-6 py-10 md:py-14">
          <h1 className="font-serif text-[2.05rem] md:text-[3.1rem] font-light tracking-tight">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12 md:py-16">
        <div className="bg-white px-6 py-8 md:px-10 md:py-12 shadow-sm border border-black/5">
          <div className="grid md:grid-cols-[170px_1fr] gap-8 md:gap-12">
            <div className="md:pt-1">
              
            </div>

            <div
              className="space-y-8 text-[15px] md:text-base leading-8 text-gray-700"
              style={{ fontFamily: '"Segoe UI", "Helvetica Neue", Arial, sans-serif' }}
            >
              <p>
                This page describes how we handle personal information when you
                browse our website or interact with our services.
              </p>

              {sections.map((section) => (
                <section key={section.title}>
                  <h2 className="font-serif text-base md:text-lg font-semibold tracking-[0.08em] uppercase text-[#111d52]">
                    {section.title}
                  </h2>
                  <div className="mt-3 space-y-4">
                    {section.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}

              <div className="pt-6 border-t border-gray-200 text-xs uppercase tracking-[0.18em] text-gray-500 font-medium">
                This information is last updated on 16 Apr 2026.
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

