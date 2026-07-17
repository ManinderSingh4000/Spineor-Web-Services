import React from "react";
import { Link, useParams } from "react-router-dom";

const POSTS = {
  "high-performance-hiring-strategy-2026": {
    title: "Building a high-performance hiring strategy in 2026",
    date: "16 April 2026",
    readTime: "6 min read",
    categoryPath: "/resources/blogs/workforce-management",
    categoryLabel: "Workforce management",
    hero: "A practical framework to align hiring goals with business growth and reduce time-to-fill.",
    sections: [
      {
        heading: "1) Start with roles that move the business",
        body:
          "List the 5–10 roles that directly impact revenue, delivery, or customer satisfaction. Treat these as priority roles and measure your hiring cycle separately for them.",
      },
      {
        heading: "2) Define a scorecard (not a wishlist)",
        body:
          "For each role, define 3–5 outcomes a candidate must deliver in the first 90 days. Use those outcomes to structure interviews and avoid hiring against long “nice-to-have” lists.",
      },
      {
        heading: "3) Make speed a product feature",
        body:
          "Agree a simple SLA: time-to-first-interview, feedback within 24 hours, and offer within 48 hours after the final round. Fast feedback improves candidate experience and reduces drop-off.",
      },
    ],
  },
  "skills-first-recruitment-quality-of-hire": {
    title: "How skills-first recruitment improves quality of hire",
    date: "16 April 2026",
    readTime: "5 min read",
    categoryPath: "/resources/blogs/hr-trends",
    categoryLabel: "HR trends",
    hero: "Why companies are moving beyond degrees and using skills-based assessments for better outcomes.",
    sections: [
      {
        heading: "What “skills-first” really means",
        body:
          "Skills-first hiring evaluates what a candidate can do (skills, evidence, work samples) instead of proxies like brand-name employers or degrees.",
      },
      {
        heading: "The simplest assessment is the best assessment",
        body:
          "Use a short, job-relevant task that mirrors real work: a role-play, a small analysis, or a written brief. Keep it under 60 minutes and standardize scoring.",
      },
      {
        heading: "Quality improves when interviews become structured",
        body:
          "With clear skills and scoring rubrics, interviewers align faster and bias reduces. Over time, this typically improves offer-to-accept and early performance.",
      },
    ],
  },
  "employer-branding-attracts-top-talent": {
    title: "Employer branding that actually attracts top talent",
    date: "16 April 2026",
    readTime: "7 min read",
    categoryPath: "/resources/blogs/employer-branding",
    categoryLabel: "Employer branding",
    hero: "Simple actions that make your employer brand visible, trusted, and conversion-friendly.",
    sections: [
      {
        heading: "Lead with proof, not promises",
        body:
          "Replace vague claims (“great culture”) with proof: real team stories, measurable growth, and transparent benefits. Candidates trust specifics.",
      },
      {
        heading: "Make your job pages answer questions",
        body:
          "Add salary ranges where possible, interview steps, and what success looks like. Clarity reduces anxiety and increases completed applications.",
      },
      {
        heading: "Consistency beats campaigns",
        body:
          "A light but consistent cadence (weekly employee posts, monthly deep dives, quarterly metrics) beats one-off brand campaigns.",
      },
    ],
  },
};

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = slug ? POSTS[slug] : undefined;

  if (!post) {
    return (
      <main className="bg-[#f5f5f5] min-h-screen">
        <section className="max-w-4xl mx-auto px-6 py-14">
          <h1 className="text-2xl md:text-3xl font-semibold text-[#184a88]">
            Blog post not found
          </h1>
          <p className="text-gray-600 mt-3">
            The article you’re looking for doesn’t exist (yet).
          </p>
          <Link
            to="/resources/blogs"
            className="inline-block mt-6 text-sm text-[#1f67c1] hover:underline"
          >
            Back to all articles
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="bg-[#f5f5f5] min-h-screen">
      <section className="bg-[#1f67c1] text-white">
        <div className="max-w-4xl mx-auto px-6 py-10 md:py-14">
          <Link to="/resources/blogs" className="text-sm text-blue-100 hover:underline">
            ← Back to all articles
          </Link>
          <h1 className="text-3xl md:text-4xl font-semibold mt-4">{post.title}</h1>
          <div className="flex flex-wrap gap-3 mt-3 text-sm text-blue-100">
            <span>{post.date}</span>
            <span aria-hidden="true">•</span>
            <span>{post.readTime}</span>
            <span aria-hidden="true">•</span>
            <Link to={post.categoryPath} className="hover:underline">
              {post.categoryLabel}
            </Link>
          </div>
          <p className="mt-6 text-blue-100">{post.hero}</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-10">
        <article className="bg-white border border-gray-200 rounded-md p-6 md:p-8">
          <div className="space-y-7">
            {post.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="text-lg md:text-xl font-semibold text-[#184a88]">
                  {s.heading}
                </h2>
                <p className="text-gray-700 mt-2 leading-relaxed">{s.body}</p>
              </section>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-gray-200 flex flex-wrap gap-3">
            <Link
              to="/resources/blogs"
              className="text-sm text-[#1f67c1] hover:underline"
            >
              All articles
            </Link>
            <span className="text-gray-300" aria-hidden="true">
              |
            </span>
            <Link to={post.categoryPath} className="text-sm text-[#1f67c1] hover:underline">
              More in {post.categoryLabel}
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}

