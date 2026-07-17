import { z } from "zod";

export const MAX_RESUME_BYTES = 5 * 1024 * 1024;

export const experienceOptions = [
  { value: "Fresher", label: "Fresher" },
  { value: "0-1", label: "0–1 years" },
  { value: "1-3", label: "1–3 years" },
  { value: "3+", label: "3+ years" },
];

export const sourceOptions = ["LinkedIn", "Referral", "Website", "Other"];

export const formSchema = z
  .object({
    firstName: z.string().min(1, "Please enter your first name"),
    lastName: z.string().min(1, "Please enter your last name"),
    email: z.string().min(1, "Please enter your email").email("Enter a valid email address"),
    whatsapp: z.preprocess(
      (v) => String(v ?? "").replace(/\D/g, ""),
      z
        .string()
        .refine((s) => s.length > 0, { message: "Please enter your phone number" })
        .refine((s) => /^[2-9]\d{9}$/.test(s), {
          message: "Enter a valid 10-digit Canadian phone number",
        })
    ),
    gender: z
      .string()
      .min(1, "Please select an option")
      .pipe(z.enum(["Male", "Female", "Other"])),
    industry: z.string().min(1, "Please select an industry"),
    experience: z
      .string()
      .min(1, "Please select your experience")
      .pipe(z.enum(["Fresher", "0-1", "1-3", "3+"])),
    college: z.string().optional(),
    currentCompany: z.string().optional(),
    currentCTC: z.string().optional(),
    skills: z.array(z.string()).min(1, "Add at least one skill"),
    state: z.string().min(1, "Select your province"),
    city: z.string().min(1, "Select your city"),
    resumeFile: z
      .any()
      .refine((v) => v instanceof File, { message: "Please upload your resume" })
      .refine(
        (v) =>
          v instanceof File &&
          (v.type === "application/pdf" || /\.pdf$/i.test(v.name || "")),
        { message: "Only PDF files are accepted" }
      )
      .refine((v) => v instanceof File && v.size <= MAX_RESUME_BYTES, {
        message: "Please use a PDF under 5 MB",
      }),
    source: z
      .string()
      .min(1, "Please tell us how you found us")
      .pipe(z.enum(["LinkedIn", "Referral", "Website", "Other"])),
    consent: z.boolean().refine((v) => v === true, {
      message: "Please agree to continue",
    }),
  })
  .superRefine((data, ctx) => {
    if (data.experience === "Fresher") {
      const c = (data.college || "").trim();
      if (c.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please enter your college or university name",
          path: ["college"],
        });
      }
    }
    if (data.currentCTC && data.currentCTC.trim() !== "") {
      if (!/^\d+(\.\d{1,2})?$/.test(data.currentCTC.trim())) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Use numbers only (e.g. 75000 for annual salary in CAD)",
          path: ["currentCTC"],
        });
      }
    }
  });

export const defaultValues = {
  firstName: "",
  lastName: "",
  email: "",
  whatsapp: "",
  gender: "",
  industry: "",
  experience: "",
  college: "",
  currentCompany: "",
  currentCTC: "",
  skills: [],
  state: "",
  city: "",
  resumeFile: undefined,
  source: "",
  consent: false,
};

export function formatWhatsAppDigits(raw) {
  const d = raw.replace(/\D/g, "").slice(0, 10);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}
