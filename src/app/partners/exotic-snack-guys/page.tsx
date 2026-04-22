"use client";

import Image from "next/image";
import { Paperclip, Building2, User, MapPin } from "lucide-react";
import ServiceForm, { FormField, inputClass } from "@/components/ServiceForm";
import TbdFormField from "@/components/TbdFormField";

export default function ExoticSnackGuysPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-4">
          <Image
            src="/images/partners/exotic-snack-guys-logo.png"
            alt="Exotic Snack Guys"
            width={260}
            height={142}
            className="h-24 w-auto object-contain"
            priority
          />
          <p className="text-gray-600 text-center max-w-2xl">
            An exclusive insurance partnership between{" "}
            <a
              href="https://exoticsnackguys.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:underline"
            >
              Exotic Snack Guys
            </a>{" "}
            and Publix Insurance Agency.
          </p>
        </div>
      </section>

      <section className="py-12 bg-blue-50 border-b border-blue-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <Building2 className="w-8 h-8 text-blue-600" />
              <h3 className="font-semibold text-gray-900">Exclusive Partnership</h3>
              <p className="text-sm text-gray-600">All Exotic Snack Guys stores insured through Publix Insurance</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Paperclip className="w-8 h-8 text-blue-600" />
              <h3 className="font-semibold text-gray-900">Upload Docs in One Step</h3>
              <p className="text-sm text-gray-600">Attach your lease, insurance requirements, and sample COI</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <User className="w-8 h-8 text-blue-600" />
              <h3 className="font-semibold text-gray-900">One Dedicated Agent</h3>
              <p className="text-sm text-gray-600">Same team, same process, every opening</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceForm
            title="New Store Intake Form"
            submitLabel="Submit Store Details"
            successMessage="Thanks! We've received your new-store intake. Your Publix Insurance agent will reach out within one business day to finalize coverage."
            formType="Exotic Snack Guys — New Store Intake"
            hasFiles={true}
          >
            {/* Business */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Building2 size={20} className="text-blue-600" />
                Business Information
              </h3>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <TbdFormField label="Name of Business" required>
                    <input name="name_of_business" type="text" required className={inputClass} placeholder="Exotic Snack Guys — [Store Name]" />
                  </TbdFormField>
                  <TbdFormField label="FEIN (Federal EIN)" required>
                    <input
                      name="fein_federal_ein"
                      type="text"
                      required
                      inputMode="numeric"
                      pattern="[0-9-]*"
                      maxLength={10}
                      className={inputClass}
                      placeholder="XX-XXXXXXX"
                    />
                  </TbdFormField>
                </div>
                <TbdFormField label="Square Footage" required>
                  <input name="square_footage" type="text" required className={inputClass} placeholder="e.g. 2400" />
                </TbdFormField>
              </div>
            </div>

            {/* Addresses */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <MapPin size={20} className="text-blue-600" />
                Addresses
              </h3>
              <div className="space-y-6">
                <TbdFormField label="Location Address (with Unit #)" required>
                  <input name="location_address" type="text" required className={inputClass} placeholder="123 Main St, Unit 4B, City, State ZIP" />
                </TbdFormField>
                <TbdFormField label="Mailing Address" required>
                  <input name="mailing_address" type="text" required className={inputClass} placeholder="If same as above, write 'Same'" />
                </TbdFormField>
              </div>
            </div>

            {/* Owner */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User size={20} className="text-blue-600" />
                Owner Information
              </h3>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <TbdFormField label="Owner Name" required>
                    <input name="owner_name" type="text" required className={inputClass} placeholder="First and last name" />
                  </TbdFormField>
                  <TbdFormField label="Owner Date of Birth" required>
                    <input name="owner_date_of_birth" type="text" required className={inputClass} placeholder="MM/DD/YYYY" />
                  </TbdFormField>
                </div>
                <TbdFormField label="Owner Home Address" required>
                  <input name="owner_home_address" type="text" required className={inputClass} placeholder="Street, City, State ZIP" />
                </TbdFormField>
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField label="Email" required>
                    <input name="email" type="email" required className={inputClass} placeholder="owner@example.com" />
                  </FormField>
                  <FormField label="Phone Number" required>
                    <input name="phone_number" type="tel" required className={inputClass} placeholder="(555) 555-5555" />
                  </FormField>
                </div>
              </div>
            </div>

            {/* Attachments */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Paperclip size={20} className="text-blue-600" />
                Attachments
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                Upload a PDF or image of each document. You can attach more than one file per field.
              </p>
              <div className="space-y-6">
                <FormField label="Lease Agreement">
                  <input
                    name="lease_agreement"
                    type="file"
                    multiple
                    accept=".pdf,.png,.jpg,.jpeg"
                    className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white file:font-semibold hover:file:bg-blue-700 file:cursor-pointer"
                  />
                </FormField>
                <FormField label="Insurance Requirements (from landlord/franchisor)">
                  <input
                    name="insurance_requirements"
                    type="file"
                    multiple
                    accept=".pdf,.png,.jpg,.jpeg"
                    className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white file:font-semibold hover:file:bg-blue-700 file:cursor-pointer"
                  />
                </FormField>
                <FormField label="Sample Certificate of Insurance (COI)">
                  <input
                    name="sample_certificate_of_insurance_coi"
                    type="file"
                    multiple
                    accept=".pdf,.png,.jpg,.jpeg"
                    className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white file:font-semibold hover:file:bg-blue-700 file:cursor-pointer"
                  />
                </FormField>
              </div>
            </div>

            <FormField label="Additional Notes">
              <textarea
                name="additional_notes"
                rows={4}
                className={`${inputClass} resize-none`}
                placeholder="Target opening date, special coverage requests, anything else we should know…"
              />
            </FormField>
          </ServiceForm>
        </div>
      </section>
    </div>
  );
}
