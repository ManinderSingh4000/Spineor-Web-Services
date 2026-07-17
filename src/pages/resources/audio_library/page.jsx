import React, { useState } from "react";

const accordionItems = [
  "The spineor india podcast",
  "Employer branding",
  "Diversity & inclusion",
  "Workplace trends",
  "Leadership insights",
  "Employee experience",
];

const diversitySeries = [
  {
    episode: "episode 1",
    title: "The art of effective communication",
    speaker: "Sneha Kapoor — HR Director, Spineor India",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80",
  },
  {
    episode: "episode 2",
    title: "Empathy in leadership",
    speaker: "Rajiv Mehta — Leadership Coach",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
  },
  {
    episode: "episode 3",
    title: "How to identify workplace bias",
    speaker: "Priya Sharma — Inclusion Specialist",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
];

const mindMattersSeries = [
  {
    episode: "episode 1",
    title: "Winning the recruitment race",
    speaker: "Anand Verma — Talent Acquisition Head",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    episode: "episode 2",
    title: "Insights from interview",
    speaker: "Kavita Nair — People & Culture Lead",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
  },
];

const PodcastCard = ({ episode, title, speaker, img }) => (
  <div className="grid md:grid-cols-[160px_1fr] gap-6 items-center">
    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{episode}</p>
    <div className="border bg-white p-4 flex justify-between items-center shadow-sm hover:shadow-md transition-shadow">
      <div>
        <h3 className="font-semibold text-gray-800 text-sm mb-1">{title}</h3>
        <p className="text-xs text-gray-500 mb-3">{speaker}</p>
        <button className="text-blue-600 text-xs flex items-center gap-1 hover:underline">
          <svg className="w-3 h-3 fill-blue-600" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
          listen now
        </button>
      </div>
      <img
        src={img}
        alt={title}
        className="w-14 h-14 rounded-full object-cover flex-shrink-0 ml-4"
      />
    </div>
  </div>
);

const AudioLibrary = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full">

      {/* HERO */}
      <section className="bg-[#0d1b3f] text-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 md:px-16 flex justify-between items-center gap-8">

          <div>
            <p className="text-xs opacity-60 mb-5 tracking-wide">
              home &rsaquo; resources &rsaquo; audio library
            </p>

            <h1 className="text-3xl md:text-4xl font-semibold mb-4 leading-snug">
              the spineor india <br />talent pod
            </h1>

            <p className="text-gray-300 text-sm mb-7 max-w-md leading-relaxed">
              listen to insights, ideas, and experiences from leaders and experts
              across industries — on hiring, culture, diversity and the future of work.
            </p>

            <button className="border border-white text-white text-sm px-6 py-2 hover:bg-white hover:text-[#0d1b3f] transition-colors">
              listen now
            </button>
          </div>

          {/* Headphone / audio icon */}
          <div className="hidden md:flex items-center justify-center flex-shrink-0">
            <svg viewBox="0 0 100 100" className="w-28 h-28 opacity-80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 55 A30 30 0 0 1 80 55" stroke="#60a5fa" strokeWidth="5" strokeLinecap="round" />
              <rect x="10" y="52" width="14" height="26" rx="7" fill="#60a5fa" />
              <rect x="76" y="52" width="14" height="26" rx="7" fill="#60a5fa" />
              <line x1="24" y1="65" x2="24" y2="78" stroke="#60a5fa" strokeWidth="3" />
              <line x1="76" y1="65" x2="76" y2="78" stroke="#60a5fa" strokeWidth="3" />
              <line x1="24" y1="78" x2="36" y2="85" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
              <line x1="76" y1="78" x2="64" y2="85" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>

        </div>
      </section>



      {/* OBJECTIVE */}
      <section className="bg-[#f5f0e8] py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 md:px-16 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-800">objective.</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              The Spineor India Talent Pod is a platform where we bring conversations
              around leadership, diversity, hiring trends and workplace innovation —
              featuring candid discussions with senior leaders and domain experts.
            </p>
            <button className="border border-gray-700 text-gray-700 text-sm px-6 py-2 hover:bg-gray-700 hover:text-white transition-colors">
              get started
            </button>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=800&q=80"
              alt="podcast"
              className="w-full h-[260px] object-cover rounded-lg"
            />
          </div>

        </div>
      </section>



      {/* ACCORDION */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 md:px-16 py-14 grid md:grid-cols-2 gap-12">

        <h3 className="text-base font-semibold text-gray-800">
          browse by topic.
        </h3>

        <div>
          {accordionItems.map((item, index) => (
            <div
              key={index}
              className="border-b cursor-pointer"
              onClick={() => toggle(index)}
            >
              <div className="flex justify-between items-center py-4 gap-4">
                <span className="text-gray-700 text-sm">{item}</span>
                <span className="text-blue-500 flex-shrink-0">
                  {activeIndex === index ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </span>
              </div>

              {activeIndex === index && (
                <div className="pb-4">
                  <p className="text-gray-500 text-sm mb-3 leading-relaxed">
                    Explore all episodes related to {item.toLowerCase()}.
                  </p>
                  <button className="border border-blue-600 text-blue-600 text-xs px-4 py-1.5 hover:bg-blue-600 hover:text-white transition-colors">
                    browse episodes
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

      </section>



     


      {/* FEATURED EPISODE BANNER */}
      <section className="max-w-7xl mx-auto px-4 lg:px-5 md:px-16 py-10">
        <div className="relative rounded-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1400&q=80"
            alt="featured episode"
            className="w-full h-[280px] md:h-[340px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d1b3f]/80 to-transparent flex flex-col justify-center px-8 md:px-14">
            <p className="text-blue-300 text-xs uppercase tracking-widest mb-2">featured episode</p>
            <h2 className="text-white text-xl md:text-2xl font-semibold max-w-sm leading-snug mb-4">
              the future of work in india — a leadership perspective
            </h2>
            <button className="self-start flex items-center gap-2 border border-white text-white text-xs px-5 py-2 hover:bg-white hover:text-[#0d1b3f] transition-colors">
              <svg className="w-3 h-3 fill-white" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              listen now
            </button>
          </div>
        </div>
      </section>

      {/* DIVERSITY SERIES */}
      <section id="diversity" className="max-w-7xl mx-auto px-4 lg:px-5 md:px-16 py-14 space-y-8">
        <h2 className="text-lg font-semibold text-gray-800">diversity series</h2>
        {diversitySeries.map((pod, index) => (
          <PodcastCard key={index} {...pod} />
        ))}
      </section>



      {/* MIND MATTERS SERIES */}
      <section id="mind-matters" className="bg-gray-50 py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 md:px-16 space-y-8">
          <h2 className="text-lg font-semibold text-gray-800">mind matters series</h2>
          {mindMattersSeries.map((pod, index) => (
            <PodcastCard key={index} {...pod} />
          ))}
        </div>
      </section>



      {/* CTA BLUE BANNER */}
      <section className="bg-[#2c6ecb] text-white py-10 md:py-16 text-center px-6">
        <h2 className="text-xl md:text-2xl font-semibold max-w-xl mx-auto leading-relaxed">
          dive into our comprehensive collection of articles, podcasts and resources.
        </h2>
      </section>



      {/* SECOND CTA */}
      <section className="bg-[#f5f0e8] py-14 text-center px-6">
        <p className="text-gray-700 text-sm mb-6 max-w-lg mx-auto leading-relaxed">
          Get inspiration for your career and the best tips for the application process.
          Explore the full Spineor India audio library today.
        </p>
        <button className="border border-gray-700 text-gray-700 text-sm px-8 py-2 hover:bg-gray-700 hover:text-white transition-colors">
          explore more
        </button>
      </section>

    </div>
  );
};

export default AudioLibrary;
