import React from "react";

const insights = Array.from({ length: 60 }, (_, i) => ({
  title: `industry insight article ${i + 1}`,
  date: "2025",
}));

const sidebar = [
  "spineor in the news",
  "press releases",
  "media contacts",
  "about spineor",
];

const IndustryInsights = () => {
  return (
    <div className="w-full">

      {/* HERO */}
      <section className="bg-[#0d1b3f] text-white px-6 md:px-16 py-12 flex justify-between items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">
            industry insights
          </h1>
          <p className="text-sm text-gray-300">
            stay updated with latest workforce and industry trends.
          </p>
        </div>

        {/* ICON */}
        <div className="hidden md:block">
          <div className="w-20 h-20 border-2 border-white rounded-full flex items-center justify-center">
            ☁️
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="px-6 md:px-16 py-10 grid md:grid-cols-[1fr_300px] gap-10">

        {/* LEFT LIST */}
        <div className="space-y-3">
          {insights.map((item, i) => (
            <div key={i} className="border-b pb-2">
              <p className="text-xs text-gray-500 mb-1">{item.date}</p>
              <a
                href="#"
                className="text-sm text-[#2c6ecb] hover:underline"
              >
                {item.title}
              </a>
            </div>
          ))}
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-6">

          {/* DROPDOWN */}
          <div>
            <select className="w-full border px-3 py-2 text-sm">
              <option>any year</option>
              <option>2025</option>
              <option>2024</option>
            </select>
          </div>

          {/* LINKS */}
          <div>
            <h3 className="font-semibold mb-3 text-sm">press room</h3>
            <ul className="space-y-2 text-sm">
              {sidebar.map((item, i) => (
                <li key={i}>
                  <button className="text-[#2c6ecb] hover:underline">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* PAGINATION */}
      <div className="px-6 md:px-16 py-6 flex gap-3 text-sm">
        <button className="px-3 py-1 border">1</button>
        <button className="px-3 py-1 border">2</button>
        <button className="px-3 py-1 border">3</button>
        <button className="px-3 py-1 border">→</button>
      </div>

      {/* FOOTER */}
      <footer className="bg-[#0d1b3f] text-white px-6 md:px-16 py-12 text-sm">
        <div className="grid md:grid-cols-4 gap-6">
          <div>
            <h4 className="font-semibold mb-3">find a job</h4>
            <ul className="space-y-2 text-gray-300">
              <li>explore jobs</li>
              <li>submit cv</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">resources</h4>
            <ul className="space-y-2 text-gray-300">
              <li>blogs</li>
              <li>press room</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">employers</h4>
            <ul className="space-y-2 text-gray-300">
              <li>services</li>
              <li>solutions</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">about</h4>
            <ul className="space-y-2 text-gray-300">
              <li>company</li>
              <li>careers</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 text-gray-400 text-xs">
          © 2026 Industry Insights UI
        </div>
      </footer>
    </div>
  );
};

export default IndustryInsights;