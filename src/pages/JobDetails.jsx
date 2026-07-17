import React, { useState } from 'react';
import jobs from '../data/jobs';
import { useParams, Link } from 'react-router-dom';

const JobDetails = () => {
  const [isSaved, setIsSaved] = useState(false);
  const [isSummaryExpanded, setIsSummaryExpanded] = useState(false);
  const { id } = useParams();
  const job = jobs.find((j) => j.id === parseInt(id));

  // Handle job not found
  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50 py-10 md:py-16 px-4 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Job Not Found</h2>
          <p className="text-gray-600 mb-6">The job you're looking for doesn't exist or has been removed.</p>
          <Link 
            to="/jobs" 
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Browse All Jobs
          </Link>
        </div>
      </div>
    );
  }

  // Inline SVG Icons
  const Icons = {
    MapPin: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
    ),
    Briefcase: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
    ),
    Clock: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
    ),
    DollarSign: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
    ),
    Bookmark: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
    ),
    CheckCircle: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
    ),
    AlertTriangle: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>
    ),
    Share: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/></svg>
    )
  };

  const responsibilities =
    Array.isArray(job.responsibilities) && job.responsibilities.length > 0
      ? job.responsibilities
      : [];

  const experienceEducation =
    Array.isArray(job.experienceEducation) && job.experienceEducation.length > 0
      ? job.experienceEducation
      : [];

  const closingInDays =
    typeof job.closingInDays === "number" ? job.closingInDays : null;

  const referenceNumber =
    job.referenceNumber ||
    `JPC-${String(job.id).padStart(6, "0")}`;

  const summaryText = job.summary || job.description || "";
  const summaryShouldClamp = summaryText.length > 320;

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 py-10 md:py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 px-4 md:px-5">
        
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Job Header Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
                <p className="text-gray-500 mt-1">{job.company || "A client of Spineor Canada"}</p>
              </div>
              {/* Save job hidden — auth backend not available
              <button 
                onClick={() => setIsSaved(!isSaved)}
                className={`p-2 rounded-full transition-colors ${isSaved ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:bg-gray-100'}`}
                aria-label="Save job"
              >
                <Icons.Bookmark />
              </button>
              */}
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
              <div className="flex items-center gap-1">
                <Icons.MapPin />
                <span>{job.location}{job.workMode ? ` (${job.workMode})` : " (On Site)"}</span>
              </div>
              <div className="flex items-center gap-1">
                <Icons.Briefcase />
                <span>{job.type}</span>
              </div>
              <div className="flex items-center gap-1">
                <Icons.Clock />
                <span>Posted {job.date}</span>
              </div>
              <div className="flex items-center gap-1">
                <Icons.DollarSign />
                <span>{job.salary}</span>
              </div>
            </div>

            {closingInDays !== null && (
              <div className="bg-blue-50 border border-blue-100 rounded-md p-3 flex items-center gap-2 text-blue-800 text-sm">
                <Icons.AlertTriangle />
                <span className="font-medium">This job offer closes in {closingInDays} days</span>
              </div>
            )}
          </div>

          {/* Job Description */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">job details</h2>
            <div className="text-gray-700 leading-relaxed">
              <p className={summaryShouldClamp && !isSummaryExpanded ? "line-clamp-6" : ""}>
                {summaryText}
              </p>
              {summaryShouldClamp && (
                <button
                  type="button"
                  onClick={() => setIsSummaryExpanded((v) => !v)}
                  className="mt-4 inline-flex items-center px-4 py-2 border border-gray-300 rounded text-sm text-gray-700 hover:bg-gray-50"
                >
                  {isSummaryExpanded ? "show less" : "show more"}
                </button>
              )}
            </div>
          </div>

          {/* Roles & Responsibilities (Dynamic based on job type) */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">roles & responsibilities</h2>
            <ul className="space-y-3">
              {responsibilities.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-blue-600 rounded-full flex-shrink-0"></span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
              {responsibilities.length === 0 && (
                <li className="text-gray-600 text-sm">
                  Roles and responsibilities will be shared by the recruiter during the process.
                </li>
              )}
            </ul>
          </div>

          {/* Requirements */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">the application requirements</h2>
            <ul className="space-y-3">
              {experienceEducation.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Icons.CheckCircle />
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
              {experienceEducation.length === 0 && (
                <li className="text-gray-600 text-sm">
                  Experience and education requirements will be shared by the recruiter during the process.
                </li>
              )}
            </ul>
          </div>

          {/* Additional Info & Security */}
          <div className="bg-gray-100 rounded-lg border border-gray-200 p-6 space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">reference check</h3>
              <p className="text-sm text-gray-600">
                {job.applicationRequirements?.referenceCheck
                  ? "As part of the process of ensuring you're right for the role, we'll make contact with any relevant references you've provided."
                  : "Reference checks may be requested depending on the role and client requirements."}
              </p>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                <Icons.AlertTriangle /> security advice
              </h3>
              <p className="text-sm text-gray-600">
                {job.securityAdvice || "Stay cautious of recruitment scams. Official communication will come through verified channels only."}
              </p>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <h3 className="font-semibold text-gray-800 mb-2">eeo statement</h3>
              <p className="text-sm text-gray-600">
                {job.eeoStatement || "We are an Equal Employment Opportunity Employer."}
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar / Actions Column */}
        <div className="lg:col-span-1">
          <div className="sticky top-6 space-y-6">
            
            {/* Action Card */}
            <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
              <div className="space-y-3">
                <Link to={`/job-apply/${job.id}`} className="block w-full">
                  <button className="w-full bg-[#194a89] hover:bg-[#0f1941] text-white font-semibold py-3 px-4 rounded-md transition-colors cursor-pointer uppercase">
                    Apply Now
                  </button>
                </Link>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-2">Reference Number</p>
                <p className="font-mono text-sm font-semibold text-gray-800">{referenceNumber}</p>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
                <Icons.Share />
                <span className="cursor-pointer hover:text-[#194a89]">Share this job</span>
              </div>
            </div>

            {/* Related Categories */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Explore Related Categories</h3>
              <div className="flex flex-wrap gap-2">
                {['Operations', 'Finance & Accounting', 'Manufacturing', 'Supply Chain', 'Administrative'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs rounded-full cursor-pointer transition-colors">
                    {tag} Jobs
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;