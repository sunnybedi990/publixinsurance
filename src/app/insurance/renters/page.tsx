import Link from "next/link";
import { Key, Shield, Package, Umbrella, Phone, CheckCircle } from "lucide-react";

export const metadata = {
  title: "Renters Insurance | Publix Insurance Agency",
  description: "Affordable renters insurance to protect your belongings. Coverage for personal property, liability, and more. Free quotes available.",
};

export default function RentersInsurancePage() {
  const coverageTypes = [
    {
      icon: Package,
      title: "Personal Property",
      description: "Covers your belongings like furniture, electronics, clothing, and more against theft, fire, and other covered perils.",
    },
    {
      icon: Umbrella,
      title: "Liability Protection",
      description: "Protects you if someone is injured in your rental or if you accidentally damage someone else's property.",
    },
    {
      icon: Key,
      title: "Additional Living Expenses",
      description: "Pays for temporary housing and extra costs if your rental becomes uninhabitable due to a covered loss.",
    },
    {
      icon: Shield,
      title: "Medical Payments",
      description: "Covers medical expenses for guests injured at your rental, regardless of fault.",
    },
  ];

  const coveredItems = [
    "Furniture & appliances",
    "Electronics & computers",
    "Clothing & jewelry",
    "Kitchen items & cookware",
    "Sports equipment",
    "Books & artwork",
    "Musical instruments",
    "Personal documents",
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative text-white py-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/page-renters.jpg')" }}
        />
        <div className="absolute inset-0 bg-orange-700/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Key className="w-12 h-12" />
                <span className="text-orange-200 font-medium">Personal Lines</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Renters Insurance
              </h1>
              <p className="text-xl text-orange-100 mb-8">
                Your landlord&apos;s insurance doesn&apos;t cover your stuff. Protect your belongings
                with affordable renters insurance starting at just $15/month.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/quote"
                  className="bg-white text-orange-600 px-8 py-3 rounded-xl font-semibold hover:bg-orange-50 transition-all"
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
              <div className="bg-white rounded-2xl p-8 text-gray-900">
                <div className="text-center mb-6">
                  <span className="text-5xl font-bold text-orange-600">$15</span>
                  <span className="text-gray-500">/month</span>
                  <p className="text-gray-600 mt-2">Starting as low as</p>
                </div>
                <ul className="space-y-3">
                  {["Personal property coverage", "Liability protection", "Additional living expenses", "24/7 claims support"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-orange-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage Types */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What&apos;s Covered?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Renters insurance provides comprehensive protection for renters and their belongings.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coverageTypes.map((coverage, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <coverage.icon className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {coverage.title}
                </h3>
                <p className="text-gray-600 text-sm">{coverage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Covered */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Your Belongings Are Worth More Than You Think
              </h2>
              <p className="text-gray-600 mb-6">
                Add up the value of everything you own - your clothes, electronics, furniture,
                and personal items. Most people are surprised to find it&apos;s worth $20,000 or more.
              </p>
              <p className="text-gray-600 mb-8">
                Without renters insurance, you&apos;d have to pay out of pocket to replace
                everything if disaster strikes.
              </p>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Covered Items Include:</h3>
              <div className="grid grid-cols-2 gap-3">
                {coveredItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-orange-500" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-orange-100 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Coverage Example</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Electronics</span>
                    <span className="font-semibold">$3,000</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Furniture</span>
                    <span className="font-semibold">$5,000</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Clothing</span>
                    <span className="font-semibold">$4,000</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Kitchen Items</span>
                    <span className="font-semibold">$2,000</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Other Items</span>
                    <span className="font-semibold">$6,000</span>
                  </div>
                  <div className="border-t pt-2 mt-2 flex justify-between">
                    <span className="font-semibold text-gray-900">Total</span>
                    <span className="font-bold text-orange-600">$20,000</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  Protect all of this for just $15-30/month!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Renters Insurance */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Renters Insurance?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Your Landlord's Policy Doesn't Cover You",
                description: "Your landlord's insurance only covers the building, not your personal belongings or liability.",
              },
              {
                title: "It's Surprisingly Affordable",
                description: "Coverage starts at around $15/month - less than a streaming subscription.",
              },
              {
                title: "Many Landlords Require It",
                description: "More and more landlords are requiring tenants to have renters insurance as part of their lease.",
              },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-orange-600">{i + 1}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Protect Your Belongings Today
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Get your free renters insurance quote in minutes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/quote"
              className="bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold hover:bg-orange-50 transition-all"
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
