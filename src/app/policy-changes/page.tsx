"use client";

import { FilePen } from "lucide-react";
import ServiceHero from "@/components/ServiceHero";
import ServiceForm, { FormField, inputClass } from "@/components/ServiceForm";

export default function PolicyChangesPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <ServiceHero
        icon={FilePen}
        eyebrow="Customer Service"
        title="Policy Changes"
        description="New house? New child? We can make any change, no matter how wild. Life happens, and your insurance should reflect that. Complete the form below to request a policy change."
      />

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceForm title="Policy Change Request" formType="Policy Change Request">
            <FormField label="Your Name" required>
              <input name="your_name" type="text" required className={inputClass} placeholder="First and last name" />
            </FormField>
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Insurance Carrier" required>
                <input name="insurance_carrier" type="text" required className={inputClass} />
              </FormField>
              <FormField label="Policy Number" required>
                <input name="policy_number" type="text" required className={inputClass} />
              </FormField>
            </div>
            <FormField label="What would you like to change?" required>
              <textarea name="what_would_you_like_to_change" required rows={4} className={`${inputClass} resize-none`} />
            </FormField>
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Contact Email Address" required>
                <input name="contact_email_address" type="email" required className={inputClass} />
              </FormField>
              <FormField label="Contact Phone Number" required>
                <input name="contact_phone_number" type="tel" required className={inputClass} />
              </FormField>
            </div>
          </ServiceForm>
        </div>
      </section>
    </div>
  );
}
