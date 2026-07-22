import React, { useCallback, useEffect, useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { ChevronDown, FileText, X, CheckCircle2, Loader2, Upload } from "lucide-react";
import {
  STATE_CITY_MAP,
  STATE_OPTIONS,
  STORAGE_KEY,
} from "../data/candidateIntake";
import {
  formSchema,
  defaultValues,
  experienceOptions,
  sourceOptions,
  formatWhatsAppDigits,
} from "./submit_resume/candidateSchema";
import { submitResumeFallback } from "../utils/formSubmit";
import {
  SearchableIndustry,
  ResumeUploadModal,
  cn,
  fieldControlClass,
} from "../components/candidateIntake/CandidateFormPieces";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "";

console.log(import.meta.env.VITE_API_BASE_URL);


function formatApiError(err) {
  const d = err?.response?.data?.detail;
  if (typeof d === "string") return d;
  if (Array.isArray(d)) {
    const msg = d.map((x) => x?.msg || x?.message || JSON.stringify(x)).join(" ");
    if (msg) return msg;
  }
  if (err?.message) return err.message;
  return "Something went wrong. Please try again.";
}

function Label({ htmlFor, children, required }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-500"
    >
      {children}
      {required ? <span className="ml-0.5 text-red-500">*</span> : null}
    </label>
  );
}

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 text-sm text-red-600" role="alert">
      {message}
    </p>
  );
}

function Hint({ children }) {
  if (!children) return null;
  return <p className="mt-1 text-xs text-zinc-500">{children}</p>;
}

function FormSection({ step, title, subtitle, children }) {
  return (
    <div className="border-t border-zinc-100 pt-10 first:border-0 first:pt-0">
      <div className="mb-6 flex gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#194a89]  text-sm font-bold text-white shadow-md ">
          {step}
        </span>
        <div>
          <h2 className="text-lg font-semibold text-zinc-900">{title}</h2>
          {subtitle ? <p className="mt-0.5 text-sm text-zinc-500">{subtitle}</p> : null}
        </div>
      </div>
      <div className="space-y-5">{children}</div>
    </div>
  );
}

const SubmitResumePage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [skillInput, setSkillInput] = useState("");
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const resumeFileInputRef = useRef(null);

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues,
  });

  const experience = watch("experience");
  const stateVal = watch("state");
  const skillsList = watch("skills") || [];
  const resumeFileVal = watch("resumeFile");

  const cities = stateVal ? STATE_CITY_MAP[stateVal] || [] : [];

  const prevStateRef = useRef(undefined);
  useEffect(() => {
    if (prevStateRef.current !== undefined && prevStateRef.current !== stateVal) {
      setValue("city", "", { shouldValidate: true });
    }
    prevStateRef.current = stateVal;
  }, [stateVal, setValue]);

  const loadDraft = useCallback(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        const { resumeFile: _rf, consent: _c, ...rest } = parsed;
        reset({ ...defaultValues, ...rest, consent: false });
      }
    } catch {
      /* ignore */
    }
  }, [reset]);

  useEffect(() => {
    loadDraft();
  }, [loadDraft]);

  useEffect(() => {
    const sub = watch((data) => {
      try {
        const { consent: _c, resumeFile: _rf, ...rest } = data;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(rest));
      } catch {
        /* ignore */
      }
    });
    return () => sub.unsubscribe();
  }, [watch]);

  const onSubmit = async (data) => {
    setSubmitError(null);
    if (!(data.resumeFile instanceof File)) {
      setSubmitError("Please upload your resume.");
      return;
    }
    const fd = new FormData();
    fd.append("firstName", data.firstName);
    fd.append("lastName", data.lastName);
    fd.append("email", data.email);
    fd.append("whatsapp", data.whatsapp.replace(/\D/g, ""));
    fd.append("gender", data.gender);
    fd.append("industry", data.industry);
    fd.append("experience", data.experience);
    if (data.college?.trim()) fd.append("college", data.college.trim());
    if (data.currentCompany?.trim()) fd.append("currentCompany", data.currentCompany.trim());
    if (data.currentCTC?.trim()) fd.append("currentCTC", data.currentCTC.trim());
    const skillsArr = Array.isArray(data.skills) ? data.skills : [];
    fd.append("skills", JSON.stringify(skillsArr));
    fd.append("state", data.state);
    fd.append("city", data.city);
    fd.append("source", data.source);
    fd.append("consent", data.consent ? "true" : "false");
    fd.append("resumeFile", data.resumeFile, data.resumeFile.name);

    try {
      await axios.post(`${API_BASE}/api/candidates`, fd);
    } catch (err) {
      if (!API_BASE) {
        submitResumeFallback(data);
        localStorage.removeItem(STORAGE_KEY);
        setSubmitted(true);
        reset(defaultValues);
        if (resumeFileInputRef.current) resumeFileInputRef.current.value = "";
        return;
      }
      setSubmitError(formatApiError(err));
      return;
    }

    localStorage.removeItem(STORAGE_KEY);
    setSubmitted(true);
    reset(defaultValues);
    if (resumeFileInputRef.current) resumeFileInputRef.current.value = "";
  };

  const addSkill = () => {
    const t = skillInput.trim();
    if (!t) return;
    const lower = t.toLowerCase();
    if (skillsList.some((s) => s.toLowerCase() === lower)) {
      setSkillInput("");
      return;
    }
    setValue("skills", [...skillsList, t], { shouldValidate: true, shouldDirty: true });
    setSkillInput("");
  };

  const removeSkillAt = (index) => {
    setValue(
      "skills",
      skillsList.filter((_, i) => i !== index),
      { shouldValidate: true, shouldDirty: true }
    );
  };

  if (submitted) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-zinc-50 px-4 py-10 md:py-16">
        <div className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-10 text-center shadow-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
            <CheckCircle2 className="h-9 w-9" aria-hidden />
          </div>
          <h1 className="mt-5 text-xl font-semibold text-zinc-900">You&apos;re all set</h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            We received your application. If there&apos;s a fit, our team will contact you.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-8 w-full rounded-xl bg-[#194a89]  py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-600/25 hover:bg-teal-700 transition"
          >
            Submit another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 md:py-16">
      <div className="mx-auto max-w-5xl px-4">
        <header className="mb-8 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#194a89]">Careers</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
            Apply in one flow
          </h1>
          <p className="mx-auto mt-2 text-sm text-zinc-600">
            One page, clear sections. Your draft saves automatically (except the PDF).
          </p>
        </header>

        <div className="overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-xl shadow-zinc-900/5 ring-1 ring-black/[0.03]">
          <form onSubmit={handleSubmit(onSubmit)} className="px-6 py-8 md:px-10 md:py-10" noValidate>
            {submitError ? (
              <div
                className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                role="alert"
              >
                {submitError}
              </div>
            ) : null}
            <FormSection step={1} title="Personal" subtitle="How we reach you">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="sm:col-span-1">
                  <Label htmlFor="firstName" required>
                    First name
                  </Label>
                  <input
                    id="firstName"
                    autoComplete="given-name"
                    aria-invalid={!!errors.firstName}
                    className={fieldControlClass(!!errors.firstName)}
                    placeholder="Jane"
                    {...register("firstName")}
                  />
                  <FieldError message={errors.firstName?.message} />
                </div>
                <div>
                  <Label htmlFor="lastName" required>
                    Last name
                  </Label>
                  <input
                    id="lastName"
                    autoComplete="family-name"
                    aria-invalid={!!errors.lastName}
                    className={fieldControlClass(!!errors.lastName)}
                    placeholder="Doe"
                    {...register("lastName")}
                  />
                  <FieldError message={errors.lastName?.message} />
                </div>
              </div>
               <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <Label htmlFor="email" required>
                    Email
                  </Label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    className={fieldControlClass(!!errors.email)}
                    placeholder="you@email.com"
                    {...register("email")}
                  />
                  <Hint>Application updates go here.</Hint>
                  <FieldError message={errors.email?.message} />
                </div>
                <div>
                  <Label htmlFor="whatsapp" required>
                    Phone
                  </Label>
                  <input
                    id="whatsapp"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    aria-invalid={!!errors.whatsapp}
                    className={fieldControlClass(!!errors.whatsapp)}
                    placeholder="98765 43210"
                    {...register("whatsapp", {
                      onChange: (e) => {
                        const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                        e.target.value = formatWhatsAppDigits(digits);
                      },
                    })}
                  />
                  <Hint>10 digits, starts with 6–9.</Hint>
                  <FieldError message={errors.whatsapp?.message} />
                </div>
              </div>
              <fieldset>
                <legend className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  Gender <span className="text-red-500">*</span>
                </legend>
                <div className="flex flex-wrap gap-2" role="radiogroup">
                  {["Male", "Female", "Other"].map((g) => (
                    <label
                      key={g}
                      className="inline-flex cursor-pointer items-center gap-2 text-sm text-zinc-800 has-[:checked]:border-[#194a89] has-[:checked]:text-[#194a89]"
                    >
                      <input
                        type="radio"
                        value={g}
                        className="h-4 w-4 border-zinc-300 text-teal-600 focus:ring-[#194a89] "
                        {...register("gender")}
                      />
                      {g}
                    </label>
                  ))}
                </div>
                <FieldError message={errors.gender?.message} />
              </fieldset>
            </FormSection>

            <FormSection step={2} title="Professional" subtitle="Role and background">
               <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <Label htmlFor="industry" required>
                    Industry
                  </Label>
                  <Controller
                    name="industry"
                    control={control}
                    render={({ field }) => (
                      <SearchableIndustry
                        id="industry"
                        value={field.value}
                        onChange={field.onChange}
                        error={errors.industry}
                      />
                    )}
                  />
                  <FieldError message={errors.industry?.message} />
                </div>
                <div>
                  <Label htmlFor="experience" required>
                    Experience
                  </Label>
                  <div className="relative">
                    <select
                      id="experience"
                      aria-invalid={!!errors.experience}
                      className={cn(fieldControlClass(!!errors.experience), "cursor-pointer appearance-none pr-10")}
                      {...register("experience")}
                    >
                      <option value="">Choose…</option>
                      {experienceOptions.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  </div>
                  <FieldError message={errors.experience?.message} />
                </div>
              </div>
               <div className="grid gap-5 md:grid-cols-2">  
                {experience === "Fresher" ? (
                  
                  <div>
                    <Label htmlFor="college" required>
                      College / university
                    </Label>
                    <input
                      id="college"
                      aria-invalid={!!errors.college}
                      className={fieldControlClass(!!errors.college)}
                      placeholder="Institution name"
                      {...register("college")}
                    />
                    <FieldError message={errors.college?.message} />
                  </div>
                ) : null}
                <div>
                  <Label htmlFor="currentCompany">Current company</Label>
                  <input
                    id="currentCompany"
                    autoComplete="organization"
                    className={fieldControlClass(false)}
                    placeholder="Optional"
                    {...register("currentCompany")}
                  />
                </div>
                <div>
                  <Label htmlFor="currentCTC">Current CTC (INR lakhs)</Label>
                  <input
                    id="currentCTC"
                    inputMode="decimal"
                    aria-invalid={!!errors.currentCTC}
                    className={fieldControlClass(!!errors.currentCTC)}
                    placeholder="e.g. 12.5"
                    {...register("currentCTC")}
                  />
                  <Hint>Optional.</Hint>
                  <FieldError message={errors.currentCTC?.message} />
                </div>
              </div>  
            </FormSection>

            <FormSection step={3} title="Skills & place" subtitle="What you do and where you are">
              <div>
                <Label htmlFor="skill-input" required>
                  Skills
                </Label>
                <div className="mb-2 flex min-h-[2rem] flex-wrap gap-2">
                  {skillsList.map((skill, i) => (
                    <span
                      key={`${skill}-${i}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-teal-50 pl-2.5 pr-1 py-1 text-xs font-medium text-teal-900 ring-1 ring-teal-200/80"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkillAt(i)}
                        className="rounded p-0.5 hover:bg-teal-100"
                        aria-label={`Remove ${skill}`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    id="skill-input"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkill();
                      }
                    }}
                    className={cn(fieldControlClass(false), "min-w-0 flex-1 !w-auto")}
                    placeholder="Add a skill, press Enter"
                  />
                  <button
                    type="button"
                    onClick={addSkill}
                    className={fieldControlClass(false, "!w-auto shrink-0 cursor-pointer px-5 font-medium")}
                  >
                    Add
                  </button>
                </div>
                <FieldError message={errors.skills?.message} />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="state" required>
                    Province
                  </Label>
                  <div className="relative">
                    <select
                      id="state"
                      aria-invalid={!!errors.state}
                      className={cn(fieldControlClass(!!errors.state), "cursor-pointer appearance-none pr-10")}
                      {...register("state")}
                    >
                      <option value="">Choose…</option>
                      {STATE_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  </div>
                  <FieldError message={errors.state?.message} />
                </div>
                <div>
                  <Label htmlFor="city" required>
                    City
                  </Label>
                  <div className="relative">
                    <select
                      id="city"
                      disabled={!stateVal}
                      aria-invalid={!!errors.city}
                      className={cn(
                        fieldControlClass(!!errors.city),
                        "cursor-pointer appearance-none pr-10 disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-400"
                      )}
                      {...register("city")}
                    >
                      <option value="">{stateVal ? "Choose…" : "Pick province first"}</option>
                      {cities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  </div>
                  <FieldError message={errors.city?.message} />
                </div>
              </div>
            </FormSection>

            <FormSection step={4} title="Finish up" subtitle="Resume and consent">
              <div>
                <Label htmlFor="resume-upload-btn" required>
                  Resume (PDF)
                </Label>
                <Controller
                  name="resumeFile"
                  control={control}
                  render={({ field: { onChange, onBlur, name, ref } }) => (
                    <>
                      <input
                        ref={(el) => {
                          ref(el);
                          resumeFileInputRef.current = el;
                        }}
                        name={name}
                        onBlur={onBlur}
                        type="file"
                        accept=".pdf,application/pdf"
                        className="hidden"
                        tabIndex={-1}
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          onChange(f || undefined);
                          if (f) setResumeModalOpen(false);
                        }}
                      />
                      {resumeFileVal instanceof File ? (
                        <div
                          className={cn(
                            "flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between",
                            errors.resumeFile ? "border-red-400/80 bg-red-50/30" : "border-zinc-200 bg-zinc-50/50"
                          )}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm ring-1 ring-zinc-200/80">
                              <FileText className="h-5 w-5" aria-hidden />
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-zinc-900" title={resumeFileVal.name}>
                                {resumeFileVal.name}
                              </p>
                              <p className="text-xs text-zinc-500">
                                {(resumeFileVal.size / 1024).toFixed(1)} KB · PDF
                              </p>
                            </div>
                          </div>
                          <div className="flex shrink-0 gap-2">
                            <button
                              type="button"
                              onClick={() => setResumeModalOpen(true)}
                              className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
                            >
                              Replace
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onChange(undefined);
                                if (resumeFileInputRef.current) resumeFileInputRef.current.value = "";
                              }}
                              className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          id="resume-upload-btn"
                          onClick={() => setResumeModalOpen(true)}
                          className={cn(
                            "flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-10 text-sm font-semibold transition",
                            errors.resumeFile
                              ? "border-red-300 bg-red-50/40 text-red-900"
                              : "border-zinc-300 bg-zinc-50/80 text-zinc-700 hover:border-teal-400 hover:bg-teal-50/50 hover:text-teal-900"
                          )}
                        >
                          <Upload className="h-5 w-5" aria-hidden />
                          Upload PDF resume
                        </button>
                      )}
                      <ResumeUploadModal
                        open={resumeModalOpen}
                        onClose={() => setResumeModalOpen(false)}
                        fileName={resumeFileVal instanceof File ? resumeFileVal.name : ""}
                        fileInputRef={resumeFileInputRef}
                      />
                    </>
                  )}
                />
                <Hint>Opens your device file picker. PDF only.</Hint>
                <FieldError message={errors.resumeFile?.message} />
              </div>
              <div>
                <Label htmlFor="source" required>
                  How did you find us?
                </Label>
                <div className="relative">
                  <select
                    id="source"
                    aria-invalid={!!errors.source}
                    className={cn(fieldControlClass(!!errors.source), "cursor-pointer appearance-none pr-10")}
                    {...register("source")}
                  >
                    <option value="">Choose…</option>
                    {sourceOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                </div>
                <FieldError message={errors.source?.message} />
              </div>
              <label className="flex cursor-pointer gap-3 rounded-md border border-zinc-200 bg-zinc-50/50 p-4 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-teal-500/30">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 rounded border-zinc-300 text-teal-600 focus:ring-teal-500"
                  {...register("consent", { setValueAs: (v) => Boolean(v) })}
                />
                <span className="text-sm text-zinc-700">
                  I agree to share my information for recruitment purposes.{" "}
                  <span className="text-red-500">*</span>
                </span>
              </label>
              <FieldError message={errors.consent?.message} />
            </FormSection>

            <div className="mt-10 flex flex-col gap-4 border-t border-zinc-100 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-zinc-500">* Required. Draft autosaves in this browser.</p>
              <button
                type="submit"
                disabled={!isValid || isSubmitting}
                className="inline-flex h-12 min-w-[180px] items-center justify-center gap-2 rounded-md bg-[#194a89] hover:bg-[#0f1941] text-white font-semibold py-3 px-4 disabled:cursor-not-allowed disabled:opacity-65 disabled:shadow-none"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                    Sending…
                  </>
                ) : (
                  "Submit application"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubmitResumePage;
