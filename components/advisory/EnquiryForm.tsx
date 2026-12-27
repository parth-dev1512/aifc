"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ADVISORY_EMAIL } from "@/app/advisory_projects/data";

type Choice = { title: string; line: string };

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "url" | "select" | "textarea" | "choice" | "checkbox";
  placeholder?: string;
  required?: boolean;
  options?: string[];
  /** Option cards for type "choice"; the first one is selected by default. */
  choices?: Choice[];
  wide?: boolean;
};

type Step = { title: string; heading: string; intro?: string; fields: Field[] };


const steps: Step[] = [
  {
    title: "Organisation",
    heading: "Your organisation",
    intro:
      "AIFC Advisory works with organisations and firms. If you represent an investment fund, please get in touch with RISE Capital, the club's impact investment fund.",
    fields: [
      { name: "organisation", label: "Organisation name", required: true },
      { name: "website", label: "Website", type: "url", placeholder: "https://" },
      {
        name: "orgType",
        label: "Organisation type",
        type: "select",
        required: true,
        options: [
          "Social enterprise",
          "For-profit enterprise or firm",
          "Foundation or trust",
          "NGO or non-profit",
          "Health or social programme",
          "Civic or membership body",
          "Corporate CSR or ESG team",
          "Other",
        ],
      },
      {
        name: "sector",
        label: "Sector",
        type: "select",
        required: true,
        options: [
          "Climate and energy",
          "Circular economy and waste",
          "Agriculture and food",
          "Health",
          "Education",
          "Livelihoods and financial inclusion",
          "Tourism and heritage",
          "Technology",
          "Other",
        ],
      },
      {
        name: "revenue",
        label: "Annual revenue or budget",
        type: "select",
        options: [
          "Pre-revenue",
          "Below ₹1 crore",
          "₹1 crore to ₹10 crore",
          "Above ₹10 crore",
          "Prefer not to say",
        ],
      },
      { name: "location", label: "Where you operate", placeholder: "City, state or region" },
    ],
  },
  {
    title: "Question",
    heading: "Your question",
    intro:
      "Choose the option that best describes what you need. We will refine the scope with you during the scoping conversation.",
    fields: [
      {
        name: "need",
        label: "What you need",
        type: "choice",
        choices: [
          { title: "Raise capital", line: "Become ready for impact investors or lenders." },
          { title: "Structure funding", line: "Combine grant, debt and equity for one asset." },
          { title: "Decide what to fund", line: "Choose which of your own programmes to back." },
          { title: "Measure impact", line: "Build the evidence funders ask for." },
          { title: "Implement and scale", line: "Take a proven model to new sites." },
          { title: "Not sure yet", line: "Describe the problem and we will place it." },
        ],
      },
      {
        name: "problem",
        label: "Describe the problem",
        type: "textarea",
        required: true,
        placeholder: "What decision does this work need to inform, and who will make it?",
      },
      {
        name: "timing",
        label: "When do you need it?",
        type: "select",
        options: ["Within a month", "One to three months", "Three to six months", "Flexible"],
      },
      {
        name: "funderAsked",
        label: "Has a funder or investor asked for this?",
        type: "select",
        options: ["Yes", "Not yet, but we expect it", "No"],
      },
    ],
  },
  {
    title: "Details",
    heading: "Your details",
    intro: "The person we should speak to about this mandate.",
    fields: [
      { name: "name", label: "Full name", required: true },
      { name: "role", label: "Role", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone", type: "tel" },
      {
        name: "source",
        label: "How did you hear about AIFC Advisory?",
        type: "select",
        wide: true,
        options: [
          "Referral from a past client",
          "Ashoka University faculty or staff",
          "An AIFC member",
          "An event",
          "LinkedIn or the web",
          "Other",
        ],
      },
      {
        name: "consent",
        label:
          "I agree that AIFC may contact me about this enquiry. Information shared here is used only to assess it.",
        type: "checkbox",
        required: true,
      },
    ],
  },
];

const inputClass =
  "w-full border border-outline-variant bg-white px-3 py-2.5 text-sm focus:border-navy-brand focus:ring-0";

const fullWidth = new Set(["textarea", "choice", "checkbox"]);

// Answers are emailed to the Advisory inbox through FormSubmit
// (formsubmit.co). The very first submission makes FormSubmit send an
// activation email to that inbox; nothing arrives until someone clicks it.
const ENDPOINT = `https://formsubmit.co/ajax/${ADVISORY_EMAIL}`;

// Labels for the email, in the order the questions are asked.
const LABELS: Record<string, string> = Object.fromEntries(
  steps.flatMap((s) => s.fields.map((f) => [f.name, f.type === "checkbox" ? "Consent" : f.label])),
);

export default function EnquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  // Steps that are not on screen are disabled, so their fields drop out of
  // the form data: keep each step's answers as the visitor moves on.
  const answers = useRef<Record<string, string>>({});
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const last = step === steps.length - 1;

  async function next(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    new FormData(e.currentTarget).forEach((v, k) => {
      answers.current[k] = String(v);
    });
    if (!last) {
      setStep(step + 1);
      return;
    }
    setSending(true);
    setError(false);
    const body: Record<string, string> = {
      _subject: `Advisory enquiry: ${answers.current.organisation ?? ""}`,
      _template: "table",
      _replyto: answers.current.email ?? "",
      _honey: answers.current._honey ?? "",
    };
    for (const [k, label] of Object.entries(LABELS)) {
      const v = answers.current[k];
      if (v) body[label] = k === "consent" ? "Yes" : v;
    }
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false || json.success === "false") throw new Error();
      setDone(true);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div className="bg-white border border-outline-variant p-8 md:p-12">
        <span className="material-symbols-outlined text-4xl text-forest-brand mb-4 block">
          check_circle
        </span>
        <h2 className="font-display text-3xl text-ink mb-4">
          Thank you for your enquiry.
        </h2>
        <p className="text-on-surface-variant leading-relaxed max-w-xl mb-8">
          Thank you. The Advisory directors will review it and write to you at
          the address you gave, either with an invitation to a scoping call or
          with a referral.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/advisory_projects"
            className="bg-navy-brand text-white px-6 py-3 text-sm font-semibold hover:bg-ink transition-colors"
          >
            Back to Advisory
          </Link>
          <Link
            href="/advisory_projects#how-we-work"
            className="border border-navy-brand text-navy-brand px-6 py-3 text-sm font-semibold"
          >
            How we work
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={next}
      className="bg-white border border-outline-variant"
    >
      <ol className="grid grid-cols-3 gap-3 px-6 md:px-8 pt-6">
        {steps.map((s, i) => (
          <li
            key={s.title}
            className={`border-t-4 pt-2 text-xs ${
              i <= step
                ? "border-navy-brand text-ink font-semibold"
                : "border-outline-variant text-on-surface-variant"
            }`}
          >
            {String(i + 1).padStart(2, "0")} {s.title}
          </li>
        ))}
      </ol>

      {steps.map((s, i) => (
        // Every step stays mounted so earlier answers are kept; only the
        // current one is shown and validated.
        <fieldset
          key={s.title}
          hidden={i !== step}
          disabled={i !== step}
          className="px-6 md:px-8 py-6"
        >
          <legend className="font-display text-3xl text-ink mb-3 float-left w-full">
            {s.heading}
          </legend>
          {s.intro && (
            <p className="clear-both text-xs text-on-surface-variant leading-relaxed mb-6">
              {s.intro}
            </p>
          )}
          {i > 0 && (
            <p className="clear-both text-xs text-on-surface-variant mb-4">
              Fields marked * are required.
            </p>
          )}
          <div className="clear-both grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-5">
            {s.fields.map((f) => (
              <div
                key={f.name}
                className={f.wide || fullWidth.has(f.type ?? "") ? "md:col-span-3" : ""}
              >
                {f.type === "choice" ? (
                  <div
                    role="radiogroup"
                    aria-label={f.label}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
                  >
                    {f.choices?.map((c, k) => (
                      <label
                        key={c.title}
                        className="relative block cursor-pointer border border-outline-variant p-4 hover:border-navy-brand has-[:checked]:border-navy-brand has-[:checked]:bg-cream has-[:checked]:ring-1 has-[:checked]:ring-navy-brand"
                      >
                        <input
                          type="radio"
                          name={f.name}
                          value={c.title}
                          defaultChecked={k === 0}
                          className="sr-only"
                        />
                        <span className="block text-sm font-semibold text-ink mb-1">
                          {c.title}
                        </span>
                        <span className="block text-xs text-on-surface-variant leading-relaxed">
                          {c.line}
                        </span>
                      </label>
                    ))}
                  </div>
                ) : f.type === "checkbox" ? (
                  <label className="flex items-start gap-3 text-sm text-ink cursor-pointer">
                    <input
                      type="checkbox"
                      name={f.name}
                      required={f.required}
                      className="mt-0.5 border-outline-variant text-navy-brand focus:ring-navy-brand"
                    />
                    <span>
                      {f.label}
                      {f.required && " *"}
                    </span>
                  </label>
                ) : (
                  <>
                    <label htmlFor={f.name} className="block text-sm font-semibold text-ink mb-1.5">
                      {f.label}
                      {f.required && " *"}
                    </label>
                    {f.type === "select" ? (
                      <select
                        id={f.name}
                        name={f.name}
                        required={f.required}
                        defaultValue=""
                        className={inputClass}
                      >
                        <option value="" disabled>
                          Select
                        </option>
                        {f.options?.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    ) : f.type === "textarea" ? (
                      <textarea
                        id={f.name}
                        name={f.name}
                        required={f.required}
                        placeholder={f.placeholder}
                        rows={4}
                        className={inputClass}
                      />
                    ) : (
                      <input
                        id={f.name}
                        name={f.name}
                        type={f.type ?? "text"}
                        required={f.required}
                        placeholder={f.placeholder}
                        className={inputClass}
                      />
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </fieldset>
      ))}

      {/* Spam trap: hidden from people, filled in by bots. */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {error && (
        <p role="alert" className="mx-6 md:mx-8 mb-4 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
          Sorry, your enquiry could not be sent. Please try again, or email us at{" "}
          <a href={`mailto:${ADVISORY_EMAIL}`} className="underline">
            {ADVISORY_EMAIL}
          </a>
          .
        </p>
      )}

      <div className="border-t border-outline-variant px-6 md:px-8 py-5 flex items-center justify-between gap-4">
        <span className="text-xs text-on-surface-variant">
          Step {step + 1} of {steps.length}
        </span>
        <div className="flex gap-3">
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="border border-navy-brand text-navy-brand px-5 py-3 text-sm font-semibold"
            >
              Back
            </button>
          )}
          <button
            type="submit"
            disabled={sending}
            className="disabled:opacity-60 bg-navy-brand text-white px-6 py-3 text-sm font-semibold hover:bg-ink transition-colors"
          >
            {last ? (sending ? "Sending…" : "Submit enquiry") : "Continue →"}
          </button>
        </div>
      </div>
    </form>
  );
}
