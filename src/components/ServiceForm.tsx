"use client";

import Link from "next/link";
import { FormEvent, ReactNode, useRef, useState } from "react";
import { CheckCircle, Lock, Send, Loader2, AlertCircle } from "lucide-react";

type Props = {
  title: string;
  formType: string;
  submitLabel?: string;
  successMessage?: string;
  hasFiles?: boolean;
  children: ReactNode;
};

export default function ServiceForm({
  title,
  formType,
  submitLabel = "Submit Request",
  successMessage = "We've received your request and will get back to you within one business day.",
  hasFiles = false,
  children,
}: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const form = formRef.current!;
      let res: Response;

      if (hasFiles) {
        const fd = new FormData(form);
        fd.append("_formType", formType);
        res = await fetch("/api/submit", { method: "POST", body: fd });
      } else {
        const fd = new FormData(form);
        const data: Record<string, string> = { _formType: formType };
        fd.forEach((v, k) => {
          if (typeof v === "string") data[k] = v;
        });
        res = await fetch("/api/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
      }

      if (!res.ok) throw new Error("Server error");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{title}</h2>
      {status === "success" ? (
        <div className="text-center py-12">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
          <p className="text-gray-600">{successMessage}</p>
        </div>
      ) : (
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
          {children}

          {status === "error" && (
            <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              <AlertCircle size={18} />
              Something went wrong. Please try again or call us at (630) 550-0150.
            </div>
          )}

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Lock size={14} />
            <span>Your information is secure.</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={status === "sending"}
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "sending" ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  <Send size={18} />
                  {submitLabel}
                </>
              )}
            </button>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}

export function FormField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

export const inputClass =
  "w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent";
