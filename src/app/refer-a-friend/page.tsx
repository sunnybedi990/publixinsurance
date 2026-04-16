"use client";

import { Users } from "lucide-react";
import ServiceHero from "@/components/ServiceHero";
import ServiceForm, { FormField, inputClass } from "@/components/ServiceForm";

export default function ReferAFriendPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <ServiceHero
        icon={Users}
        eyebrow="Customer Service"
        title="Refer a Friend"
        description="Over 90% of consumers trust word-of-mouth over regular advertising. If Publix Insurance has earned your trust, we'd love the chance to earn your friend's too."
      />

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-gray-600 leading-relaxed">
            <p>
              Have you received exceptional customer service, reasonable rates, and a personalized
              experience from Publix Insurance? Please complete the form below, or refer your
              friends via email or social media. All information — both yours and your friend's —
              will be kept confidential.
            </p>
          </div>

          <ServiceForm title="Refer a Friend to Our Agency" submitLabel="Refer Us!" formType="Refer a Friend">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">About You</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <FormField label="Your Name" required>
                  <input name="your_name" type="text" required className={inputClass} placeholder="First and last name" />
                </FormField>
                <FormField label="Your Email" required>
                  <input name="your_email" type="email" required className={inputClass} />
                </FormField>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">About Your Friend</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <FormField label="Your Friend's Name" required>
                  <input name="your_friends_name" type="text" required className={inputClass} placeholder="First and last name" />
                </FormField>
                <FormField label="Your Friend's Email" required>
                  <input name="your_friends_email" type="email" required className={inputClass} />
                </FormField>
              </div>
            </div>
          </ServiceForm>
        </div>
      </section>
    </div>
  );
}
