import React from "react";

const sections = [
  {
    title: "General Information",
    body: [
      "The content on this website is provided for general information only and does not constitute professional or legal advice. Spineor makes reasonable efforts to keep information current; however, we do not guarantee accuracy, completeness, or suitability for any purpose.",
    ],
  },
  {
    title: "No Guarantees",
    body: [
      "Any reliance you place on information from this website is strictly at your own risk. Spineor is not responsible for any outcomes, losses, or damages resulting from the use of the website or its content.",
    ],
  },
  {
    title: "External Links",
    body: [
      "This website may contain links to third-party websites. These links are provided for convenience only. Spineor does not control, endorse, or assume responsibility for any third-party content, policies, or practices.",
    ],
  },
  {
    title: "Availability",
    body: [
      "We may modify, suspend, or discontinue any part of the website at any time without notice. We do not warrant that the website will be available without interruption or that it will be free of errors or harmful components.",
    ],
  },
  {
    title: "Limitation of Liability",
    body: [
      "To the maximum extent permitted by applicable law, Spineor will not be liable for any direct, indirect, incidental, consequential, or special damages arising from your access to or use of this website.",
    ],
  },
  {
    title: "Contact",
    body: [
      "If you have questions about this disclaimer, please contact Spineor using the contact details available on the website.",
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <main className="min-h-screen bg-[#f7f5f0] font-sans">
      <section className="bg-[#111d52] text-white">
        <div className="max-w-6xl mx-auto px-6 py-10 md:py-14">
          <h1 className="font-serif text-[2.05rem] md:text-[3.1rem] font-light tracking-tight">
            Disclaimer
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
                Please read this disclaimer carefully before using the Spineor
                website.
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

