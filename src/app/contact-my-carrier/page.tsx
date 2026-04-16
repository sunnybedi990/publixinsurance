import Link from "next/link";
import Image from "next/image";
import { Building2 } from "lucide-react";
import ServiceHero from "@/components/ServiceHero";
import { carriers } from "@/data/carriers";

export const metadata = {
  title: "Contact My Carrier | Publix Insurance Agency",
  description: "Find and contact your insurance carrier directly from our list of trusted partners.",
};

export default function ContactMyCarrierPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <ServiceHero
        icon={Building2}
        eyebrow="Customer Service"
        title="Contact My Carrier"
        description="Select your insurance carrier. Locate them on the tiles below and click to go directly to their website. Don't see yours? Contact us directly for help."
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Contact Your Insurance Carrier</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Click on the insurance carrier below to go directly to their website. If you don't
              see your carrier listed,{" "}
              <Link href="/contact" className="text-blue-600 font-semibold hover:underline">
                click here
              </Link>{" "}
              to contact us directly.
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
                  <Image
                    src={c.logo}
                    alt={c.name}
                    width={120}
                    height={80}
                    className="max-h-16 w-auto object-contain"
                  />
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
