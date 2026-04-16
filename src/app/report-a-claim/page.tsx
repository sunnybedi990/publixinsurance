"use client";

import Image from "next/image";
import { FileWarning } from "lucide-react";
import ServiceHero from "@/components/ServiceHero";
import ServiceForm, { FormField, inputClass } from "@/components/ServiceForm";
import { carriers } from "@/data/carriers";

export default function ReportAClaimPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <ServiceHero
        icon={FileWarning}
        eyebrow="Customer Service"
        title="Report a Claim"
        description="Worker's comp? Accident? Landlords with a bad tenant? Report your claim here and our team will immediately begin getting it processed and getting you compensated."
      />

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceForm title="Enter Your Information Below" formType="Report a Claim">
            <FormField label="Type of Insurance Claim" required>
              <select name="type_of_insurance_claim" required className={inputClass} defaultValue="">
                <option value="" disabled>Select a type...</option>
                {["Auto Insurance", "Home Insurance", "Business Insurance", "Flood Insurance", "Condo Insurance", "Boat Insurance", "Life Insurance", "Umbrella Insurance", "Renters Insurance", "Disability Insurance", "Motorcycle Insurance", "Other"].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </FormField>
            <FormField label="What Happened?" required>
              <textarea name="what_happened" required rows={4} className={`${inputClass} resize-none`} placeholder="Please provide as much detail as possible" />
            </FormField>
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Insurance Carrier" required>
                <input name="insurance_carrier" type="text" required className={inputClass} />
              </FormField>
              <FormField label="Policy Number">
                <input name="policy_number" type="text" className={inputClass} />
              </FormField>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Your Name" required>
                <input name="your_name" type="text" required className={inputClass} placeholder="First and last name" />
              </FormField>
              <FormField label="Your Email Address" required>
                <input name="your_email_address" type="email" required className={inputClass} />
              </FormField>
            </div>
            <FormField label="Your Phone Number" required>
              <input name="your_phone_number" type="tel" required className={inputClass} />
            </FormField>
            <FormField label="Additional Comments/Questions?">
              <textarea name="additional_comments_questions" rows={3} className={`${inputClass} resize-none`} />
            </FormField>
          </ServiceForm>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">File Directly With Your Carrier</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Click your insurance carrier below to file a claim directly on their website.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {carriers.map((c) => (
              <a
                key={c.name}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center aspect-square hover:shadow-md hover:border-blue-300 transition-all"
                title={c.name}
              >
                {c.logo ? (
                  <Image src={c.logo} alt={c.name} width={120} height={80} className="max-h-16 w-auto object-contain" />
                ) : (
                  <span className="text-sm font-semibold text-gray-700 text-center">{c.name}</span>
                )}
                <span className="text-xs text-gray-500 mt-2 text-center">{c.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
