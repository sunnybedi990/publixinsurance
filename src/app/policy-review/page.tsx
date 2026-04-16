"use client";

import { ClipboardCheck } from "lucide-react";
import ServiceHero from "@/components/ServiceHero";
import ServiceForm, { FormField, inputClass } from "@/components/ServiceForm";

export default function PolicyReviewPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <ServiceHero
        icon={ClipboardCheck}
        eyebrow="Customer Service"
        title="Policy Review"
        description="Whether it's old or whether it's new, it's smart to do a quick review. Complete the form below and select your preferred way to meet."
      />

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceForm title="Request a Free Policy Review" formType="Policy Review Request">
            <FormField label="How would you like to review your insurance?" required>
              <select name="how_would_you_like_to_review_your_insurance" required className={inputClass} defaultValue="">
                <option value="" disabled>Select an option...</option>
                <option>Telephone</option>
                <option>Face-to-face</option>
                <option>Other</option>
              </select>
            </FormField>
            <FormField label="Name" required>
              <input name="name" type="text" required className={inputClass} placeholder="First and last name" />
            </FormField>
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Email" required>
                <input name="email" type="email" required className={inputClass} />
              </FormField>
              <FormField label="Phone Number" required>
                <input name="phone_number" type="tel" required className={inputClass} />
              </FormField>
            </div>
            <FormField label="What would you like to discuss?" required>
              <textarea name="what_would_you_like_to_discuss" required rows={4} className={`${inputClass} resize-none`} />
            </FormField>
          </ServiceForm>
        </div>
      </section>
    </div>
  );
}
