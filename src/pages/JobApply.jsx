import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import jobs from "../data/jobs";
import { submitJobApplication } from "../utils/formSubmit";

const JobApply = () => {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === parseInt(id));
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone1: "",
    phone2: "",
    email: "",
    confirmEmail: "",
    skills: "",
    experience: "",
    acceptTerms: false,
  });

  // Resume Upload State
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadError, setUploadError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  // Allowed file types and max size (3MB)
  const ALLOWED_TYPES = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "text/plain",
    "image/jpeg",
    "image/jpg",
    "image/png",
  ];
  const MAX_SIZE = 3 * 1024 * 1024; // 3MB in bytes

  if (!job) {
    return <div className="p-10 text-center text-gray-500">Job not found</div>;
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Validate file before upload
  const validateFile = (file) => {
    if (!file) return "Please select a file";
    if (!ALLOWED_TYPES.includes(file.type)) {
      return "Invalid file type. Allowed: .pdf, .doc, .docx, .txt, .jpg, .jpeg, .png";
    }
    if (file.size > MAX_SIZE) {
      return "File size exceeds 3MB limit";
    }
    return null;
  };

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    processFile(file);
  };

  // Process and validate file
  const processFile = (file) => {
    const error = validateFile(file);
    if (error) {
      setUploadError(error);
      setSelectedFile(null);
      return;
    }
    setUploadError("");
    setSelectedFile(file);
  };

  // Drag & Drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    processFile(file);
  };

  // Remove selected file
  const handleRemoveFile = () => {
    setSelectedFile(null);
    setUploadError("");
    // Reset file input
    const fileInput = document.getElementById("resume-upload");
    if (fileInput) fileInput.value = "";
  };

  // Format file size for display
  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setSubmitError("Please enter your first and last name.");
      return;
    }

    if (!formData.email.trim()) {
      setSubmitError("Please enter your email address.");
      return;
    }

    if (formData.email.trim().toLowerCase() !== formData.confirmEmail.trim().toLowerCase()) {
      setSubmitError("Email addresses do not match.");
      return;
    }

    if (!formData.phone1.trim()) {
      setSubmitError("Please enter your phone number.");
      return;
    }

    if (!selectedFile) {
      setUploadError("Please upload your resume to continue");
      return;
    }

    if (!formData.acceptTerms) {
      setSubmitError("Please accept the Terms and Conditions to proceed.");
      return;
    }

    submitJobApplication({
      jobId: job.id,
      jobTitle: job.title,
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      phone1: formData.phone1.trim(),
      experience: formData.experience,
      skills: formData.skills,
      resumeName: selectedFile.name,
    });

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-lg w-full bg-white rounded-xl shadow-md p-8 text-center">
          <h1 className="text-2xl font-semibold text-[#194a89] mb-3">Application submitted</h1>
          <p className="text-gray-600 mb-6">
            Thank you for applying to <strong>{job.title}</strong>. Our team will review your application and contact you soon.
          </p>
          <Link to={`/job-details/${job.id}`} className="text-[#194a89] underline">
            Back to job details
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      {/* Header / Breadcrumbs */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-5 py-4">
          <nav className="text-sm text-gray-500 mb-2" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2">
              <li>
                <Link to="/" className="hover:text-[#194a89] hover:underline">
                  home
                </Link>
              </li>
              <li className="text-gray-400">/</li>
              <li>
                <Link to="/jobs" className="hover:text-[#194a89] hover:underline">
                  jobs
                </Link>
              </li>
              <li className="text-gray-400">/</li>
              <li>
                <Link to={`/job-details/${job.id}`} className="hover:text-[#194a89] hover:underline">
                  job Description
                </Link>
              </li>
              <li className="text-gray-400">/</li>

              <li>
                <span className="text-gray-900 font-semibold">job apply</span>
              </li>
            </ol>
          </nav>

          <div className="flex justify-between items-center flex-wrap gap-4">
            <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-5 py-10 md:py-16 flex flex-col lg:flex-row items-start gap-8">
        <div className="flex-1 bg-white shadow-lg rounded-lg p-6 md:p-8">
          <div className="border-b border-gray-200 pb-6 mb-6">
            <h2 className="text-xl font-bold mb-4">apply for this job</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="block text-gray-500">Client</span>
                <span className="font-medium">A client of Spineor Canada</span>
              </div>
              <div>
                <span className="block text-gray-500">Type</span>
                <span className="font-medium">{job.type}</span>
              </div>
              <div>
                <span className="block text-gray-500">Posted</span>
                <span className="font-medium">{job.date}</span>
              </div>
            </div>
          </div>

          {/* Form Start */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {submitError && (
              <p className="rounded-md bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm" role="alert">
                {submitError}
              </p>
            )}
            {/* Resume Section */}
            <section>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">resume</h3>
              
              {/* File Upload Area */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-8 text-center transition cursor-pointer ${
                  isDragging
                    ? "border-[#c10007] bg-red-50"
                    : "border-gray-300 bg-gray-50 hover:bg-gray-100"
                }`}
              >
                <input
                  type="file"
                  id="resume-upload"
                  name="resume"
                  accept=".pdf,.doc,.docx,.txt,.jpeg,.jpg,.png"
                  onChange={handleFileChange}
                  className="hidden"
                />
                
                {!selectedFile ? (
                  <>
                    <label htmlFor="resume-upload" className="cursor-pointer">
                      <p className="text-gray-600 mb-2">
                        <span className="font-bold text-[#194a89]">add files</span> or drop files here
                      </p>
                      <p className="text-xs text-gray-500 mb-4">
                        .pdf, .doc, .docx, .txt, .jpeg, .jpg, .png | max 3 mb
                      </p>
                      <button
                        type="button"
                        className="text-[#194a89] text-sm font-semibold hover:underline"
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById("resume-upload")?.click();
                        }}
                      >
                        browse from computer
                      </button>
                    </label>
                    {/* Optional Dropbox/Google Drive integration placeholder */}
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-xs text-gray-400 mb-2">or import from</p>
                      <div className="flex justify-center gap-4">
                        <button
                          type="button"
                          className="text-xs text-gray-500 hover:text-[#c10007] transition"
                          onClick={(e) => e.preventDefault()}
                        >
                          Dropbox
                        </button>
                        <button
                          type="button"
                          className="text-xs text-gray-500 hover:text-[#c10007] transition"
                          onClick={(e) => e.preventDefault()}
                        >
                          Google Drive
                        </button>
                        <button
                          type="button"
                          className="text-xs text-gray-500 hover:text-[#c10007] transition"
                          onClick={(e) => e.preventDefault()}
                        >
                          LinkedIn
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  // Selected File Preview
                  <div className="flex items-center justify-center gap-3">
                    <div className="flex-1 text-left">
                      <p className="font-medium text-gray-800 truncate">{selectedFile.name}</p>
                      <p className="text-xs text-gray-500">{formatFileSize(selectedFile.size)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      className="text-red-500 hover:text-red-700 text-sm font-medium"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Upload Error Message */}
              {uploadError && (
                <p className="mt-2 text-sm text-red-600 font-medium">{uploadError}</p>
              )}
            </section>

            {/* Personal Details */}
            <section>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">personal details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full border-gray-300 rounded-md shadow-sm focus:border-[#c10007] focus:ring-[#c10007] sm:text-sm p-2 border"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Family Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="w-full border-gray-300 rounded-md shadow-sm focus:border-[#c10007] focus:ring-[#c10007] sm:text-sm p-2 border"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Numbers <span className="text-gray-400 font-normal">(You can add up to two)</span>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    name="phone1"
                    placeholder="Phone Number 1"
                    value={formData.phone1}
                    onChange={handleInputChange}
                    className="w-full border-gray-300 rounded-md shadow-sm focus:border-[#c10007] focus:ring-[#c10007] sm:text-sm p-2 border"
                  />
                  <input
                    type="tel"
                    name="phone2"
                    placeholder="Phone Number 2"
                    value={formData.phone2}
                    onChange={handleInputChange}
                    className="w-full border-gray-300 rounded-md shadow-sm focus:border-[#c10007] focus:ring-[#c10007] sm:text-sm p-2 border"
                  />
                </div>
              </div>
            </section>

            {/* Skills */}
            <section>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">skills</h3>
              <p className="text-sm text-gray-500 mb-3">
                Add your skills and capabilities. What can you do and how well can you do it.
              </p>
              <textarea
                name="skills"
                rows="3"
                value={formData.skills}
                onChange={handleInputChange}
                className="w-full border-gray-300 rounded-md shadow-sm focus:border-[#c10007] focus:ring-[#c10007] sm:text-sm p-2 border"
                placeholder="e.g. Project Management, React JS, Coordination..."
              ></textarea>
            </section>

            {/* Work Experience */}
            <section>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">work experience</h3>
              <p className="text-sm text-gray-500 mb-3">
                Add your previous work experience (jobs, internships, volunteering, etc.)
              </p>
              <textarea
                name="experience"
                rows="4"
                value={formData.experience}
                onChange={handleInputChange}
                className="w-full border-gray-300 rounded-md shadow-sm focus:border-[#c10007] focus:ring-[#c10007] sm:text-sm p-2 border"
              ></textarea>
            </section>

            {/* Contact Details */}
            <section className="bg-gray-50 p-4 rounded-md border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">contact details</h3>
              <p className="text-sm text-gray-500 mb-4">
                We will use this email to confirm your application and contact you about next steps.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full border-gray-300 rounded-md shadow-sm focus:border-[#c10007] focus:ring-[#c10007] sm:text-sm p-2 border"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Email Address *</label>
                  <input
                    type="email"
                    name="confirmEmail"
                    value={formData.confirmEmail}
                    onChange={handleInputChange}
                    required
                    className="w-full border-gray-300 rounded-md shadow-sm focus:border-[#c10007] focus:ring-[#c10007] sm:text-sm p-2 border"
                  />
                </div>
              </div>
            </section>

            {/* Terms & Submit */}
            <section className="pt-4">
              <div className="flex items-start gap-2 mb-4">
                <input
                  type="checkbox"
                  name="acceptTerms"
                  id="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleInputChange}
                  required
                  className="mt-1 h-4 w-4 text-[#c10007] border-gray-300 rounded focus:ring-[#c10007]"
                />
                <label htmlFor="acceptTerms" className="text-sm text-gray-600">
                  I accept the <Link to="/terms" className="text-[#194a89] underline hover:no-underline">Terms and conditions</Link> and <Link to="/privacy" className="text-[#194a89] underline hover:no-underline">Privacy policy</Link> *
                </label>
              </div>

              {/* Fake reCAPTCHA */}
              <div className="border border-gray-300 bg-gray-50 p-4 rounded w-fit mb-6 flex items-center gap-3">
                <div className="h-6 w-6 border border-gray-400 rounded bg-white flex items-center justify-center">
                  <input type="checkbox" className="h-4 w-4" />
                </div>
                <span className="text-gray-700">I'm not a robot</span>
                <img src="https://www.gstatic.com/recaptcha/api2/logo_48.png" alt="recaptcha" className="h-6 opacity-50" />
              </div>

              <button
                type="submit"
                className=" bg-[#194a89] text-lg  w-full md:w-auto  inline-block rounded-[4px] min-h-[50px] md:min-h-[60px] px-[30px] bg-[#0f1941] hover:bg-[#3c4464] text-white transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!selectedFile || !formData.acceptTerms}
              >
                submit application
              </button>
            </section>
          </form>
        </div>

        {/* Summary Card - Right Sidebar */}
        <div className="w-full lg:w-80 bg-[#f5f5f0] p-8 rounded-2xl font-sans text-slate-800 shadow-sm border border-transparent">
          <h2 className="text-2xl font-medium mb-8 text-slate-900 lowercase tracking-wide">
            summary
          </h2>

          <div className="space-y-5">
            {/* Location */}
            <div className="flex items-center gap-4">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-6 w-6 text-slate-500 flex-shrink-0" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth={1.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-lg font-normal">{job.location}</span>
            </div>

            {/* Company */}
            <div className="flex items-center gap-4">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-6 w-6 text-slate-500 flex-shrink-0" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth={1.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <span className="text-lg font-normal">{job.company || "A client of Spineor India"}</span>
            </div>

            {/* Type */}
            <div className="flex items-center gap-4">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-6 w-6 text-slate-500 flex-shrink-0" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth={1.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-lg font-normal">{job.type}</span>
            </div>
          </div>

          {/* Posted Date */}
          <div className="mt-10 text-slate-500 text-lg font-light">
            posted {job.date}
          </div>
        </div>
      </main>
    </div>
  );
};

export default JobApply;