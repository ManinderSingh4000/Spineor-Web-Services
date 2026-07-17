const APPLICATIONS_KEY = "spineor_job_applications";
const CALLBACKS_KEY = "spineor_callback_requests";
const RESUMES_KEY = "spineor_resume_submissions";

export function storeLocalSubmission(key, payload) {
  try {
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    existing.push({ ...payload, submittedAt: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(existing));
    return true;
  } catch {
    return false;
  }
}

export function submitViaEmail({ to, subject, body }) {
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function submitJobApplication(data) {
  storeLocalSubmission(APPLICATIONS_KEY, data);
  submitViaEmail({
    to: "hrd@spineor.com",
    subject: `Job Application: ${data.jobTitle || "Position"}`,
    body: [
      `Job: ${data.jobTitle || ""} (ID: ${data.jobId || ""})`,
      `Name: ${data.firstName || ""} ${data.lastName || ""}`,
      `Email: ${data.email || ""}`,
      `Phone: ${data.phone1 || ""}`,
      `Experience: ${data.experience || ""}`,
      `Skills: ${data.skills || ""}`,
      `Resume: ${data.resumeName || "attached separately"}`,
    ].join("\n"),
  });
}

export function submitCallbackRequest(data) {
  storeLocalSubmission(CALLBACKS_KEY, data);
  submitViaEmail({
    to: "hrd@spineor.com",
    subject: "Employer Callback Request",
    body: Object.entries(data)
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n"),
  });
}

export function submitResumeFallback(data) {
  storeLocalSubmission(RESUMES_KEY, {
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    whatsapp: data.whatsapp,
    industry: data.industry,
    experience: data.experience,
    state: data.state,
    city: data.city,
    resumeName: data.resumeFile?.name,
  });
  submitViaEmail({
    to: "hrd@spineor.com",
    subject: "Resume Submission",
    body: [
      `Name: ${data.firstName} ${data.lastName}`,
      `Email: ${data.email}`,
      `WhatsApp: ${data.whatsapp}`,
      `Industry: ${data.industry}`,
      `Experience: ${data.experience}`,
      `Location: ${data.city}, ${data.state}`,
      `Resume: ${data.resumeFile?.name || "Please attach your resume manually"}`,
    ].join("\n"),
  });
}
