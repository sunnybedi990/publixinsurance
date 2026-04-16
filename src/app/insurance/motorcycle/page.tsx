import Link from "next/link";
import { Bike, Shield, Wrench, Phone, CheckCircle } from "lucide-react";

export const metadata = {
  title: "Motorcycle Insurance | Publix Insurance Agency",
  description: "Affordable motorcycle insurance for all types of bikes. Liability, collision, comprehensive coverage and more. Free quotes available.",
};

export default function MotorcycleInsurancePage() {
  const coverageTypes = [
    { title: "Liability Coverage", description: "Covers injuries and property damage you cause to others." },
    { title: "Collision Coverage", description: "Pays for damage to your motorcycle from accidents." },
    { title: "Comprehensive Coverage", description: "Covers theft, vandalism, weather, and other non-collision damage." },
    { title: "Uninsured Motorist", description: "Protects you when the at-fault driver has no insurance." },
    { title: "Medical Payments", description: "Covers medical expenses for you and passengers." },
    { title: "Accessories Coverage", description: "Covers custom parts and accessories you've added." },
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative text-white py-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/page-motorcycle.jpg')" }}
        />
        <div className="absolute inset-0 bg-red-900/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Bike className="w-12 h-12" />
                <span className="text-red-200 font-medium">Personal Lines</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Motorcycle Insurance
              </h1>
              <p className="text-xl text-red-100 mb-8">
                Hit the road with confidence. Comprehensive coverage for cruisers,
                sport bikes, touring bikes, and more.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#contact"
                  className="bg-white text-red-600 px-8 py-3 rounded-xl font-semibold hover:bg-red-50 transition-all"
                >
                  Get a Free Quote
                </Link>
                <a
                  href="tel:6305500150"
                  className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition-all flex items-center gap-2"
                >
                  <Phone size={20} />
                  (630) 550-0150
                </a>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
                <h3 className="text-xl font-semibold mb-4">We Insure All Types</h3>
                <div className="grid grid-cols-2 gap-3">
                  {["Cruisers", "Sport Bikes", "Touring Bikes", "Dirt Bikes", "Scooters", "Vintage Bikes", "Custom Bikes", "Trikes"].map((type, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-red-300" />
                      <span className="text-red-100">{type}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage Types */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Coverage Options</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coverageTypes.map((coverage, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <Shield className="w-10 h-10 text-red-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{coverage.title}</h3>
                <p className="text-gray-600">{coverage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discounts */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Available Discounts</h2>
              <ul className="space-y-4">
                {[
                  "Multi-policy discount (bundle with auto or home)",
                  "Safety course completion discount",
                  "Multi-bike discount",
                  "Experienced rider discount",
                  "Anti-theft device discount",
                  "Paid-in-full discount",
                  "Loyalty discount",
                ].map((discount, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                    <span className="text-gray-700">{discount}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-red-600 rounded-2xl p-8 text-white">
              <Wrench className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Custom Parts Coverage</h3>
              <p className="text-red-100 mb-6">
                Added chrome, custom paint, or performance parts? We can cover your
                aftermarket accessories so your investment is protected.
              </p>
              <Link
                href="#contact"
                className="inline-flex bg-white text-red-600 px-6 py-3 rounded-xl font-semibold hover:bg-red-50 transition-all"
              >
                Get Custom Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-red-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Ride Protected?
          </h2>
          <p className="text-xl text-red-100 mb-8">
            Get your free motorcycle insurance quote today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="#contact"
              className="bg-white text-red-700 px-8 py-4 rounded-xl font-semibold hover:bg-red-50 transition-all"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:6305500150"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all"
            >
              Call (630) 550-0150
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
