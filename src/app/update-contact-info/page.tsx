"use client";

import { UserPen } from "lucide-react";
import ServiceHero from "@/components/ServiceHero";
import ServiceForm, { FormField, inputClass } from "@/components/ServiceForm";

export default function UpdateContactInfoPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <ServiceHero
        icon={UserPen}
        eyebrow="Customer Service"
        title="Update Contact Info"
        description="Change to name, phone, or the address of your home? No problem. Update your contact information on the form below and hit submit."
      />

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceForm title="Request to Update Contact Information" formType="Update Contact Info">
            <FormField label="Your Name" required>
              <input name="your_name" type="text" required className={inputClass} placeholder="First and last name" />
            </FormField>
            <FormField label="What Changed?" required>
              <div className="grid grid-cols-2 gap-3 mt-2">
                {["Name", "Address", "Phone", "Email Address"].map((opt) => (
                  <label key={opt} className="flex items-center gap-2 p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="what_changed" value={opt} required />
                    <span className="text-gray-700">{opt}</span>
                  </label>
                ))}
              </div>
            </FormField>
            <FormField label="Please Explain" required>
              <textarea name="please_explain" required rows={4} className={`${inputClass} resize-none`} />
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
