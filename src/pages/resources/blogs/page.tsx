import React from "react";
import { Link } from "react-router-dom";

const blogPosts = [
  {
    title: "Building a high-performance hiring strategy in 2026",
    excerpt:
      "A practical framework to align hiring goals with business growth and reduce time-to-fill.",
    tags: ["#Hiring", "#HRStrategy", "#Leadership"],
    path: "/resources/blogs/high-performance-hiring-strategy-2026",
  },
  {
    title: "How skills-first recruitment improves quality of hire",
    excerpt:
      "Why companies are moving beyond degrees and using skills-based assessments for better outcomes.",
    tags: ["#Recruitment", "#SkillsFirst", "#Talent"],
    path: "/resources/blogs/skills-first-recruitment-quality-of-hire",
  },
  {
    title: "Employer branding that actually attracts top talent",
    excerpt:
      "Simple actions that make your employer brand visible, trusted, and conversion-friendly.",
    tags: ["#EmployerBranding", "#CandidateExperience"],
    path: "/resources/blogs/employer-branding-attracts-top-talent",
  },
];

const BlogsPage = () => {
  return (
    <main className="bg-[#f5f5f5] min-h-screen">
      <section className="bg-[#1f67c1] text-white">
        <div className="max-w-6xl mx-auto px-6 py-10 md:py-16">
          <p className="uppercase tracking-wide text-sm text-blue-100 mb-2">
            workforce insights
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold mb-3">All Articles</h1>
          <p className="max-w-2xl text-blue-100">
            Explore practical insights on hiring, talent, and workplace trends.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="bg-white rounded-md border border-gray-200">
          {blogPosts.map((post, index) => (
            <article
              key={post.title}
              className={`p-6 ${index !== blogPosts.length - 1 ? "border-b border-gray-200" : ""}`}
            >
              <h2 className="text-xl font-semibold text-[#184a88]">
                <Link to={post.path} className="hover:underline">
                  {post.title}
                </Link>
              </h2>
              <p className="text-gray-600 mt-2">{post.excerpt}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                to={post.path}
                className="inline-block mt-4 text-sm text-[#1f67c1] hover:underline"
              >
                Read more
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default BlogsPage;
