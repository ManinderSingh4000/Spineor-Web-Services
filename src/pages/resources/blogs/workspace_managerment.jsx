import React from "react";

const articles = [
  {
    title: "the role of AI in finance and accounting",
    date: "15 December 2025",
    img: "/images/blog1.jpg",
  },
  {
    title: "transforming finance and accounting: how businesses are winning with AI",
    date: "08 December 2025",
    img: "/images/blog2.jpg",
  },
  {
    title: "AI use cases in finance: what they mean for your team",
    date: "01 December 2025",
    img: "/images/blog3.jpg",
  },
  {
    title: "top trends shaping finance and accounting: a mid-2025 outlook",
    date: "26 November 2025",
    img: "/images/blog4.jpg",
  },
  {
    title: "why supporting employees to set a career path is a top priority",
    date: "31 March 2025",
    img: "/images/blog5.jpg",
  },
  {
    title: "bridging skills gaps: a key step in successful career pathing",
    date: "24 March 2025",
    img: "/images/blog1.jpg",
  },
  {
    title: "building an effective learning and development strategy",
    date: "17 March 2025",
    img: "/images/blog2.jpg",
  },
  {
    title: "what does gen z think about manufacturing?",
    date: "03 March 2025",
    img: "/images/blog3.jpg",
  },
];

const categories = [
  "HR trends",
  "communication skills",
  "corporate culture",
  "diversity & inclusion",
  "employee engagement",
  "employee experience",
  "employee retention",
  "future of work",
  "workforce management",
];

const topics = [
  "diversity and inclusion",
  "employee engagement",
  "future of work",
  "leadership",
  "recruitment",
  "talent acquisition",
  "workplace culture",
];

const WorkforceManagement = () => {
  return (
    <div className="w-full">

      {/* HERO */}
      <section className="bg-[#2c6ecb] text-white px-6 md:px-16 py-10 md:py-16">
        <h1 className="text-3xl md:text-4xl font-semibold mb-4">
          workforce management <br /> articles
        </h1>
        <p className="max-w-xl text-sm text-gray-200">
          explore workforce strategies, talent optimization, and insights to
          manage modern organizations effectively.
        </p>
      </section>

      {/* CONTENT */}
      <section className="px-6 md:px-16 py-12 grid md:grid-cols-[300px_1fr] gap-10">

        {/* LEFT FILTER */}
        <div>
          {/* SEARCH */}
          <div className="mb-8">
            <h3 className="font-semibold mb-2">refine your search</h3>
            <input
              type="text"
              placeholder="keyword or title"
              className="w-full border px-3 py-2 text-sm mb-2"
            />
            <button className="w-full border py-2 text-sm hover:bg-black hover:text-white">
              search
            </button>
          </div>

          {/* CATEGORIES */}
          <div className="mb-8">
            <h3 className="font-semibold mb-2">categories</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {categories.map((cat, i) => (
                <li key={i} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    defaultChecked={cat === "workforce management"}
                  />
                  <span>{cat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* TOPICS */}
          <div>
            <h3 className="font-semibold mb-2">topics</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {topics.map((topic, i) => (
                <li key={i}>
                  <button className="hover:text-[#2c6ecb]">{topic}</button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT ARTICLES */}
        <div>

          {/* SORT */}
          <div className="flex justify-between items-center mb-6">
            <span className="text-sm text-gray-500">
              articles 1 to 10 of 42
            </span>

            <select className="border px-3 py-1 text-sm">
              <option>newest first</option>
              <option>oldest first</option>
            </select>
          </div>

          {/* LIST */}
          <div className="space-y-6">
            {articles.map((article, i) => (
              <div
                key={i}
                className="flex gap-4 border-b pb-4 items-center"
              >
                <img
                  src={article.img}
                  className="w-24 h-16 object-cover rounded"
                />

                <div>
                  <p className="text-xs text-gray-500">{article.date}</p>
                  <h3 className="text-sm font-medium hover:text-[#2c6ecb] cursor-pointer">
                    {article.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* PAGINATION */}
          <div className="flex gap-3 mt-8 text-sm">
            <button className="px-3 py-1 border">1</button>
            <button className="px-3 py-1 border">2</button>
            <button className="px-3 py-1 border">3</button>
            <button className="px-3 py-1 border">→</button>
          </div>
        </div>
      </section>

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
              <li>case studies</li>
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
          © 2026 Workforce Management UI
        </div>
      </footer>
    </div>
  );
};

export default WorkforceManagement;