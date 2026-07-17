import React from "react";
import HeartSVGComponent from "../../Logo"
import PencilSVGComponent from "../saved_jobs/Pencil_Logo"
import Heart_Orange_Logo from "./Heart_Orange_Logo";

const SavedJobs = () => {
  return (
    <div className="w-full font-['Times_New_Roman'] bg-[#f5f6f7]">

      {/* HEADER */}
      <div className="bg-[#2f6db5] text-white py-10 px-6 md:px-16 flex items-center justify-between">
        <h1 className="text-3xl md:text-4xl font-medium">
          My Saved Jobs
        </h1>

        {/* Heart Icon */}
        <div className="relative">
          <div className="w-24 h-24  flex items-center justify-center">
            <Heart_Orange_Logo/>
          </div>
        </div>
      </div>

      {/* MAIN SECTION */}
      <div className="bg-white py-10 md:py-16 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-10">

        {/* LEFT CONTENT */}
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-4xl text-[#1a2b49] font-semibold mb-6">
            You have not <br /> saved any jobs yet.
          </h2>

          <p className="text-[#5c6b80] text-lg leading-relaxed mb-6">
            This is how you remember suitable jobs for later application.
            Simply click on the heart symbol in the respective job to save
            the job and you can find it again at any time under saved jobs.
            You can store as many jobs as you like.
          </p>

          <button className="border border-[#2f6db5] text-[#2f6db5] px-6 py-2 rounded hover:bg-[#2f6db5] hover:text-white transition">
            find new jobs
          </button>
        </div>

        {/* RIGHT ILLUSTRATION */}
        <div className="flex justify-center items-center">
          <HeartSVGComponent/>        
        </div>
      </div>

      {/* BENEFITS SECTION */}
      <div className="bg-[#f1f1f1] py-10 md:py-16 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-10">

        {/* LEFT GRAPHIC */}
        <div className="flex justify-center items-center">
          <PencilSVGComponent/>
        </div>

        {/* RIGHT CONTENT */}
        <div className="max-w-xl">
          <h2 className="text-3xl md:text-4xl text-[#1a2b49] font-semibold mb-6">
            The benefits of a <br /> my Spineor account
          </h2>

          <p className="text-[#5c6b80] text-lg leading-relaxed mb-6">
            Applying to a job is quick and easy. Your data will be automatically
            loaded from your my Spineor account. All your active and old
            applications at a glance and in one place. Save as many jobs as you
            want on your watchlist. You can find them in your account and submit
            your application when you're ready.
          </p>

          <button className="border border-[#1a2b49] text-[#1a2b49] px-6 py-2 rounded hover:bg-[#1a2b49] hover:text-white transition">
            create account
          </button>
        </div>
      </div>

     
    </div>
  );
};

export default SavedJobs;