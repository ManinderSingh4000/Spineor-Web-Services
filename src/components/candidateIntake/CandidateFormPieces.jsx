import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, FileText, Search, Check, Upload, X } from "lucide-react";
import { INDUSTRIES } from "../../data/candidateIntake";
import { MAX_RESUME_BYTES } from "../../pages/submit_resume/candidateSchema";

export function cn(...parts) {
  return parts.filter(Boolean).join(" ");
}

/** Single source of truth: inputs, selects, and custom triggers share this shell */
export function fieldControlClass(error, extra) {
  return cn(
    "h-12 w-full rounded-md border bg-white px-3.5 text-sm text-zinc-900 transition",
    "placeholder:text-[zinc-400]",
    error
      ? "border-red-400/80 "
      : "border-zinc-200 hover:border-zinc-300 focus:outline-none focus:border-[#194a89]",
    extra
  );
}

export function SearchableIndustry({ value, onChange, error, id }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const ref = useRef(null);
  const listId = `${id}-listbox`;

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return INDUSTRIES;
    return INDUSTRIES.filter((i) => i.toLowerCase().includes(s));
  }, [q]);

  useEffect(() => {
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={Boolean(error)}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          fieldControlClass(error, "flex cursor-pointer items-center justify-between gap-2 text-left"),
          open && !error && "border-teal-500 ring-2 ring-teal-500/20"
        )}
      >
        <span className="min-w-0 flex-1 truncate">
          {value ? (
            <span className="text-zinc-900">{value}</span>
          ) : (
            <span className="text-zinc-400">Choose…</span>
          )}
        </span>
        <ChevronDown
          className={cn("h-4 w-4 shrink-0 text-zinc-400 transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>

      {open && (
        <div
          id={listId}
          className="absolute z-40 mt-2 w-full overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl shadow-zinc-900/10"
          role="listbox"
        >
          <div className="border-b border-zinc-100 bg-zinc-50 p-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Type to filter…"
                className="h-11 w-full rounded-xl border border-zinc-200 bg-white pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                autoFocus
                aria-label="Search industries"
              />
            </div>
          </div>
          <ul className="max-h-52 overflow-y-auto overscroll-contain py-1">
            {filtered.length === 0 ? (
              <li className="px-4 py-8 text-center text-sm text-zinc-500">No matches.</li>
            ) : (
              filtered.map((ind) => (
                <li key={ind} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={value === ind}
                    className={cn(
                      "flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors",
                      value === ind
                        ? "bg-teal-50 text-teal-950 font-medium"
                        : "text-zinc-700 hover:bg-zinc-50"
                    )}
                    onClick={() => {
                      onChange(ind);
                      setOpen(false);
                      setQ("");
                    }}
                  >
                    <span
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border",
                        value === ind
                          ? "border-teal-600 bg-teal-600 text-white"
                          : "border-zinc-200 bg-white"
                      )}
                    >
                      {value === ind && <Check className="h-3 w-3" strokeWidth={3} aria-hidden />}
                    </span>
                    <span className="min-w-0 flex-1">{ind}</span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export function ResumeUploadModal({ open, onClose, fileName, fileInputRef }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-zinc-950/60 backdrop-blur-[3px]"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div
        className="relative z-10 w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
              <Upload className="h-5 w-5" aria-hidden />
            </div>
            <div>
              <h3 id="resume-modal-title" className="text-lg font-semibold text-zinc-900">
                Upload resume
              </h3>
              <p className="mt-1 text-sm text-zinc-500">
                PDF only · max {Math.round(MAX_RESUME_BYTES / (1024 * 1024))} MB
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 rounded-xl border-2 border-dashed border-zinc-200 bg-zinc-50 px-4 py-8 text-center">
          <FileText className="mx-auto h-10 w-10 text-zinc-400" aria-hidden />
          <p className="mt-3 text-sm font-medium text-zinc-800">Choose a PDF</p>
          <p className="mt-1 text-xs text-zinc-500">Your system file picker will open</p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-5 inline-flex h-11 items-center justify-center rounded-xl bg-teal-600 px-6 text-sm font-semibold text-white shadow-lg shadow-teal-600/25 hover:bg-teal-700 transition"
          >
            Browse files
          </button>
          {fileName ? (
            <p className="mt-4 truncate text-sm font-medium text-teal-700" title={fileName}>
              {fileName}
            </p>
          ) : null}
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            {fileName ? "Done" : "Cancel"}
          </button>
        </div>
      </div>
    </div>
  );
}
