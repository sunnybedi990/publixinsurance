import Link from "next/link";
import { Droplets, Shield, AlertTriangle, Phone, CheckCircle, Home } from "lucide-react";

export const metadata = {
  title: "Flood Insurance | Publix Insurance Agency",
  description: "Protect your home and belongings from flood damage. NFIP and private flood insurance options available. Free flood insurance quotes.",
};

export default function FloodInsurancePage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative text-white py-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/page-flood.png')" }}
        />
        <div className="absolute inset-0 bg-cyan-800/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Droplets className="w-12 h-12" />
                <span className="text-cyan-200 font-medium">Personal Lines</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Flood Insurance
              </h1>
              <p className="text-xl text-cyan-100 mb-8">
                Standard homeowners insurance doesn&apos;t cover flood damage. Protect your property
                with dedicated flood coverage.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#contact"
                  className="bg-white text-cyan-700 px-8 py-3 rounded-xl font-semibold hover:bg-cyan-50 transition-all"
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
                <AlertTriangle className="w-16 h-16 text-yellow-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-center mb-4">Did You Know?</h3>
                <ul className="space-y-3 text-cyan-100">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-cyan-300 mt-0.5 flex-shrink-0" />
                    <span>Floods are the #1 natural disaster in the U.S.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-cyan-300 mt-0.5 flex-shrink-0" />
                    <span>Just 1 inch of water can cause $25,000+ in damage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-cyan-300 mt-0.5 flex-shrink-0" />
                    <span>25% of flood claims come from low-risk areas</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Flood Insurance */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Flood Insurance?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Homeowners insurance does NOT cover flood damage. You need a separate flood insurance policy.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Home,
                title: "Protect Your Investment",
                description: "Your home is likely your biggest asset. Don't leave it vulnerable to flood damage.",
              },
              {
                icon: Shield,
                title: "Required by Lenders",
                description: "If your home is in a high-risk flood zone, your mortgage lender requires flood insurance.",
              },
              {
                icon: Droplets,
                title: "Everyone Is at Risk",
                description: "Floods can happen anywhere. Over 25% of claims come from outside high-risk areas.",
              },
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-8 text-center">
                <item.icon className="w-12 h-12 text-cyan-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Options */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Coverage Options
              </h2>
              <p className="text-gray-600 mb-8">
                We offer flood insurance through the National Flood Insurance Program (NFIP)
                and private carriers, giving you options to find the best coverage and rates.
              </p>
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Building Coverage</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Covers the structure of your home including walls, floors, electrical/plumbing systems,
                    HVAC, appliances, and permanently installed carpeting.
                  </p>
                  <span className="text-cyan-600 font-semibold">Up to $250,000 (NFIP)</span>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Contents Coverage</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Covers your personal belongings including furniture, electronics, clothing,
                    and other valuables.
                  </p>
                  <span className="text-cyan-600 font-semibold">Up to $100,000 (NFIP)</span>
                </div>
              </div>
            </div>
            <div className="bg-cyan-900 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">NFIP vs Private Flood Insurance</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-cyan-300 mb-2">NFIP (Federal Program)</h4>
                  <ul className="space-y-2 text-cyan-100 text-sm">
                    <li>• Backed by the federal government</li>
                    <li>• Standardized coverage limits</li>
                    <li>• Available in most communities</li>
                    <li>• 30-day waiting period</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-cyan-300 mb-2">Private Flood Insurance</h4>
                  <ul className="space-y-2 text-cyan-100 text-sm">
                    <li>• Higher coverage limits available</li>
                    <li>• May include replacement cost</li>
                    <li>• Additional living expenses coverage</li>
                    <li>• Often shorter waiting periods</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flood Zones */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Understanding Flood Zones</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              FEMA designates flood zones based on flood risk. Your zone affects your requirements and rates.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                zone: "High-Risk Zones (A & V)",
                risk: "1% annual chance of flooding",
                requirement: "Flood insurance is REQUIRED if you have a federally-backed mortgage",
                color: "bg-red-50 border-red-200",
              },
              {
                zone: "Moderate-Risk Zones (B & X-shaded)",
                risk: "0.2-1% annual chance of flooding",
                requirement: "Flood insurance is recommended but not required",
                color: "bg-yellow-50 border-yellow-200",
              },
              {
                zone: "Low-Risk Zones (C & X)",
                risk: "Less than 0.2% annual chance",
                requirement: "Flood insurance is optional but still smart to have",
                color: "bg-green-50 border-green-200",
              },
            ].map((item, i) => (
              <div key={i} className={`rounded-2xl p-6 border-2 ${item.color}`}>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.zone}</h3>
                <p className="text-gray-600 text-sm mb-3">{item.risk}</p>
                <p className="text-gray-700 font-medium">{item.requirement}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4">Not sure what flood zone you&apos;re in?</p>
            <Link
              href="#contact"
              className="inline-flex bg-cyan-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-cyan-700 transition-all"
            >
              Contact Us to Find Out
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-cyan-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Don&apos;t Wait for the Next Flood
          </h2>
          <p className="text-xl text-cyan-100 mb-8">
            Flood insurance typically has a 30-day waiting period. Get covered now before it&apos;s too late.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="#contact"
              className="bg-white text-cyan-700 px-8 py-4 rounded-xl font-semibold hover:bg-cyan-50 transition-all"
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
