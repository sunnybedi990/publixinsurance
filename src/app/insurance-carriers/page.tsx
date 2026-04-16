import Link from "next/link";
import Image from "next/image";
import { Shield, Phone } from "lucide-react";
import ServiceHero from "@/components/ServiceHero";
import { carriers } from "@/data/carriers";

export const metadata = {
  title: "Insurance Carriers | Publix Insurance Agency",
  description: "We partner with over 25 top-rated insurance carriers to bring you the best coverage at competitive rates.",
};

export default function InsuranceCarriersPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <ServiceHero
        icon={Shield}
        eyebrow="Our Partners"
        title="Insurance Carriers"
        description={`We partner with ${carriers.length}+ top-rated insurance carriers so you get the best coverage at the most competitive rates. One call — many options.`}
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Not Sure Which Carrier Is Right for You?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let our independent agents shop the market and find the best match for your needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/quote" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all">
              Get a Free Quote
            </Link>
            <a href="tel:6305500150" className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all flex items-center gap-2">
              <Phone size={20} /> (630) 550-0150
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
