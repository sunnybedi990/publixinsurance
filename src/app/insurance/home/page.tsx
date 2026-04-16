import Link from "next/link";
import { Home, Shield, CheckCircle, Phone, Umbrella, Flame, Droplets } from "lucide-react";

export const metadata = {
  title: "Home Insurance | Publix Insurance Agency",
  description: "Protect your home with comprehensive homeowners insurance. Coverage for dwelling, personal property, liability and more. Free quotes in IL and 20+ states.",
};

export default function HomeInsurancePage() {
  const coverageTypes = [
    {
      icon: Home,
      title: "Dwelling Coverage",
      description: "Protects the structure of your home from covered perils like fire, wind, and hail.",
    },
    {
      icon: Shield,
      title: "Personal Property",
      description: "Covers your belongings including furniture, electronics, clothing, and more.",
    },
    {
      icon: Umbrella,
      title: "Liability Protection",
      description: "Protects you if someone is injured on your property or you damage someone else's property.",
    },
    {
      icon: Flame,
      title: "Additional Living Expenses",
      description: "Covers temporary housing costs if your home becomes uninhabitable due to a covered loss.",
    },
    {
      icon: Droplets,
      title: "Water Backup Coverage",
      description: "Protects against damage from sewer or drain backups (optional endorsement).",
    },
    {
      icon: Shield,
      title: "Identity Theft Protection",
      description: "Helps cover expenses if you become a victim of identity theft (optional endorsement).",
    },
  ];

  const benefits = [
    "Replacement cost coverage available",
    "Multiple deductible options",
    "Bundle with auto for additional savings",
    "Coverage for detached structures",
    "Personal liability protection",
    "24/7 claims support",
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative text-white py-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/page-home.jpg')" }}
        />
        <div className="absolute inset-0 bg-emerald-900/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Home className="w-12 h-12" />
                <span className="text-emerald-200 font-medium">Personal Lines</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Home Insurance
              </h1>
              <p className="text-xl text-emerald-100 mb-8">
                Your home is your biggest investment. Protect it with comprehensive coverage
                from trusted insurance carriers.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/quote"
                  className="bg-white text-emerald-600 px-8 py-3 rounded-xl font-semibold hover:bg-emerald-50 transition-all"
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
            <div className="hidden md:flex justify-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
                <h3 className="text-xl font-semibold mb-4">What&apos;s Typically Covered</h3>
                <ul className="space-y-3">
                  {["Your home&apos;s structure", "Personal belongings", "Other structures (garage, shed)", "Liability claims", "Medical payments", "Additional living expenses"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-emerald-300" />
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Coverage Options</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive protection for your home and everything in it.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coverageTypes.map((coverage, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow"
              >
                <coverage.icon className="w-10 h-10 text-emerald-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {coverage.title}
                </h3>
                <p className="text-gray-600">{coverage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Policy Types */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Policy Types</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer different policy types to meet your specific needs.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "HO-3 (Special Form)",
                description: "The most common policy type. Covers your dwelling on an open peril basis and personal property on a named peril basis.",
                popular: true,
              },
              {
                title: "HO-5 (Comprehensive)",
                description: "Premium coverage that protects both your dwelling and personal property on an open peril basis.",
                popular: false,
              },
              {
                title: "HO-6 (Condo)",
                description: "Designed specifically for condo owners, covering interior walls, personal property, and liability.",
                popular: false,
              },
            ].map((policy, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl p-8 ${policy.popular ? "ring-2 ring-emerald-500 shadow-lg" : "border border-gray-200"}`}
              >
                {policy.popular && (
                  <span className="bg-emerald-500 text-white text-sm font-medium px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-gray-900 mt-4 mb-3">{policy.title}</h3>
                <p className="text-gray-600">{policy.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why Choose Publix Insurance?
              </h2>
              <p className="text-gray-600 mb-8">
                We work with multiple top-rated insurance carriers to find you the best coverage
                at competitive rates. Our experienced agents understand home insurance inside and out.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-emerald-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Save with Bundling</h3>
              <p className="text-gray-600 mb-6">
                Combine your home and auto insurance with us and save up to 25% on your premiums.
                Plus, enjoy the convenience of managing all your policies in one place.
              </p>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-all"
              >
                Get a Bundled Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-emerald-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Protect Your Home Today
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Get your free home insurance quote and see how much you could save.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/quote"
              className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-semibold hover:bg-emerald-50 transition-all"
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
