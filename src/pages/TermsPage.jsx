import React from "react";

const sections = [
  {
    title: "General Disclaimer",
    body: [
      "The information on this website is provided for general informational purposes only. While Spineor aims to keep all content accurate and up to date, we make no warranties or representations of any kind about the completeness, reliability, or suitability of the website or the information, products, services, or related graphics contained on it.",
    ],
  },
  {
    title: "No Warranties",
    body: [
      "Use of this website is at your own risk. All content, services, and materials are provided on an 'as is' and 'as available' basis without warranties of any kind, either express or implied.",
      "Spineor does not guarantee uninterrupted access to the website, error-free functionality, or that the site will always be free from viruses or other harmful components.",
    ],
  },
  {
    title: "Liability",
    body: [
      "To the fullest extent permitted by law, Spineor shall not be liable for any direct, indirect, incidental, consequential, or special damages arising out of or in any way connected with the use of this website or reliance on its contents.",
    ],
  },
  {
    title: "Third-Party Links",
    body: [
      "This website may contain links to third-party sites for convenience and reference. Spineor does not control and is not responsible for the content, policies, or practices of those external websites.",
    ],
  },
  {
    title: "Intellectual Property",
    body: [
      "Unless otherwise stated, all text, design, graphics, logos, and other material on this website are the property of Spineor and may not be copied, reproduced, distributed, or reused without prior written permission.",
    ],
  },
  {
    title: "Changes To These Terms",
    body: [
      "Spineor may update or modify these terms and conditions at any time without prior notice. Continued use of the website after changes are published constitutes your acceptance of those updates.",
    ],
  },
  {
    title: "Contact Information",
    body: [
      "If you have any questions regarding these terms and conditions, please contact Spineor using the contact details provided on the website.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#f7f5f0] font-sans">
      <section className="bg-[#111d52] text-white">
        <div className="max-w-6xl mx-auto px-6 py-10 md:py-14">
          <h1 className="font-serif text-[2.15rem] md:text-[3.25rem] font-light tracking-tight">
            Terms and Conditions
          </h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12 md:py-16">
        <div className="bg-white px-6 py-8 md:px-10 md:py-12 shadow-sm border border-black/5">
          <div className="grid md:grid-cols-[170px_1fr] gap-8 md:gap-12">
            <div className="md:pt-1">
              
              {/* <p className="mt-2 font-serif text-2xl text-[#111d52] leading-none">
                Spineor
              </p>
              <p className="mt-2 text-[11px] tracking-[0.24em] uppercase text-gray-500 font-medium">
                Website
              </p> */}
            </div>

            <div
              className="space-y-8 text-[15px] md:text-base leading-8 text-gray-700"
              style={{ fontFamily: '"Segoe UI", "Helvetica Neue", Arial, sans-serif' }}
            >
              <p>
                The following terms and conditions govern your access to and use of
                this website. By continuing to use this website, you agree to be
                bound by these terms and conditions and by all applicable laws and
                regulations.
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
