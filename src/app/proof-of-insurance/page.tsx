"use client";

import { IdCard } from "lucide-react";
import ServiceHero from "@/components/ServiceHero";
import ServiceForm, { FormField, inputClass } from "@/components/ServiceForm";

export default function ProofOfInsurancePage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <ServiceHero
        icon={IdCard}
        eyebrow="Customer Service"
        title="Proof of Insurance"
        description="Certificates, declarations, or ID cards — we've got you covered. Complete the form below and tell us how you'd like your proof delivered."
      />

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceForm title="Request Proof of Insurance" formType="Proof of Insurance Request">
            <FormField label="Type of Proof Required" required>
              <select name="type_of_proof_required" required className={inputClass} defaultValue="">
                <option value="" disabled>Select a type...</option>
                <option>ID Card</option>
                <option>Certificate of Insurance</option>
                <option>Declaration Pages</option>
                <option>Other</option>
              </select>
            </FormField>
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
            <FormField label="Please describe what you need from us" required>
              <textarea name="please_describe_what_you_need_from_us" required rows={4} className={`${inputClass} resize-none`} />
            </FormField>
            <FormField label="How do you want it delivered?" required>
              <select name="how_do_you_want_it_delivered" required className={inputClass} defaultValue="">
                <option value="" disabled>Select delivery method...</option>
                <option>Email</option>
                <option>Fax</option>
                <option>Mail</option>
                <option>Pickup In Agency</option>
                <option>Other</option>
              </select>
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
