"use client";

import { Handshake } from "lucide-react";
import ServiceHero from "@/components/ServiceHero";
import ServiceForm, { FormField, inputClass } from "@/components/ServiceForm";

export default function FreeConsultationPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <ServiceHero
        icon={Handshake}
        eyebrow="Customer Service"
        title="Free Consultation"
        description="Home, business, truck, or car — we'll tell you what your options are. Contact us for a free, no-obligation consultation and choose the meeting style that fits your life."
      />

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceForm title="Request a Free Consultation" formType="Free Consultation Request">
            <FormField label="What type of consultation would you like?" required>
              <select name="what_type_of_consultation_would_you_like" required className={inputClass} defaultValue="">
                <option value="" disabled>Select a format...</option>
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
