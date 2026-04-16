import Link from "next/link";
import { LifeBuoy, Wrench, Battery, Fuel, KeyRound, CircleDot, Phone } from "lucide-react";
import ServiceHero from "@/components/ServiceHero";

export const metadata = {
  title: "Roadside Assistance | Publix Insurance Agency",
  description: "Affordable roadside assistance coverage for mechanical breakdowns, flat tires, jump starts, and more.",
};

export default function RoadsideAssistancePage() {
  const services = [
    { icon: Wrench, label: "Mechanical Breakdown" },
    { icon: CircleDot, label: "Flat Tire Change" },
    { icon: Battery, label: "Battery Jump Start" },
    { icon: Fuel, label: "Emergency Fuel & Fluid Delivery" },
    { icon: KeyRound, label: "Locksmith Service" },
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      <ServiceHero
        icon={LifeBuoy}
        eyebrow="Personal Lines"
        title="Roadside Assistance"
        description="On the roadside, in the car, wherever you are — we care about the safety and security of your family. You'd be surprised how affordable our coverage is."
      />

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What is Roadside Assistance?</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-12">
            Roadside assistance and breakdown coverage are services that help motorists or
            bicyclists in times of mechanical failure that leave the operator stranded. Add
            it to any auto policy for peace of mind every mile you drive.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mb-6">Types of Assistance Typically Covered</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {services.map((s) => (
              <div key={s.label} className="flex items-center gap-4 bg-gray-50 rounded-2xl p-5">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <s.icon className="w-6 h-6 text-blue-600" />
                </div>
                <span className="font-medium text-gray-800">{s.label}</span>
              </div>
            ))}
          </div>

          <p className="text-gray-600 text-lg">
            Contact us to learn more about protecting yourself and your family when you encounter
            a problem on the road.
          </p>
        </div>
      </section>

      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Get Roadside Coverage Today</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/quote" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all">
              Get a Quote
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
