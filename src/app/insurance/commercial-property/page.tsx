import Link from "next/link";
import { Building2, Shield, Phone, CheckCircle, Package, Flame, Droplets } from "lucide-react";

export const metadata = {
  title: "Commercial Property Insurance | Publix Insurance Agency",
  description: "Protect your business property, equipment, and inventory with commercial property insurance. Coverage for buildings, contents, and more.",
};

export default function CommercialPropertyPage() {
  const coverageTypes = [
    {
      icon: Building2,
      title: "Building Coverage",
      description: "Covers the physical structure of your building including walls, roof, floors, and permanently attached fixtures.",
    },
    {
      icon: Package,
      title: "Business Personal Property",
      description: "Protects equipment, furniture, inventory, supplies, and other business contents.",
    },
    {
      icon: Shield,
      title: "Business Interruption",
      description: "Replaces lost income and pays ongoing expenses if your business must close due to covered damage.",
    },
    {
      icon: Flame,
      title: "Equipment Breakdown",
      description: "Covers repair or replacement costs when equipment mechanically or electrically breaks down.",
    },
  ];

  const coveredPerils = [
    "Fire and smoke damage",
    "Wind and hail",
    "Lightning strikes",
    "Theft and vandalism",
    "Explosion",
    "Falling objects",
    "Water damage (non-flood)",
    "Vehicle or aircraft damage",
  ];

  const propertyTypes = [
    "Office buildings",
    "Retail stores",
    "Warehouses",
    "Restaurants",
    "Manufacturing facilities",
    "Medical offices",
    "Auto shops",
    "And more...",
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative text-white py-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-commercial-auto.jpg')" }}
        />
        <div className="absolute inset-0 bg-gray-900/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Building2 className="w-12 h-12" />
                <span className="text-gray-300 font-medium">Commercial Lines</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Commercial Property Insurance
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                Protect your business property from fire, theft, vandalism, and other covered perils.
                Coverage for your building, equipment, inventory, and more.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/quote/commercial"
                  className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all"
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
                <h3 className="text-xl font-bold mb-4">Property Types We Cover</h3>
                <div className="grid grid-cols-2 gap-3">
                  {propertyTypes.map((type, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-gray-200">{type}</span>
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
            <p className="text-gray-600 max-w-2xl mx-auto">
              Commercial property insurance protects the physical assets your business depends on.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {coverageTypes.map((coverage, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <coverage.icon className="w-10 h-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{coverage.title}</h3>
                <p className="text-gray-600">{coverage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Covered Perils */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                What&apos;s Covered?
              </h2>
              <p className="text-gray-600 mb-8">
                Commercial property insurance typically covers damage from these common perils:
              </p>
              <div className="grid grid-cols-2 gap-4">
                {coveredPerils.map((peril, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">{peril}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                <p className="text-sm text-yellow-800">
                  <strong>Note:</strong> Flood and earthquake damage typically require separate policies.
                  Ask us about adding this coverage.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Valuation Options</h3>
              <div className="space-y-6">
                <div className="border-b pb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Replacement Cost</h4>
                  <p className="text-gray-600 text-sm">
                    Pays to replace damaged property with new property of similar kind and quality,
                    without deducting for depreciation.
                  </p>
                </div>
                <div className="border-b pb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Actual Cash Value</h4>
                  <p className="text-gray-600 text-sm">
                    Pays the replacement cost minus depreciation. Lower premiums but less coverage.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Agreed Value</h4>
                  <p className="text-gray-600 text-sm">
                    You and the insurer agree on the property&apos;s value upfront. No coinsurance penalty.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Protect Your Business Property
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Get a free commercial property insurance quote today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/quote/commercial"
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all"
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
