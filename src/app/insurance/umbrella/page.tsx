import Link from "next/link";
import { Umbrella, Shield, DollarSign, Phone, CheckCircle } from "lucide-react";

export const metadata = {
  title: "Umbrella Insurance | Publix Insurance Agency",
  description: "Extra liability protection beyond your auto and home insurance. Protect your assets with affordable umbrella insurance coverage.",
};

export default function UmbrellaInsurancePage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative text-white py-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/page-umbrella.jpg')" }}
        />
        <div className="absolute inset-0 bg-indigo-900/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Umbrella className="w-12 h-12" />
                <span className="text-indigo-200 font-medium">Personal Lines</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Umbrella Insurance
              </h1>
              <p className="text-xl text-indigo-100 mb-8">
                Extra liability protection that kicks in when your auto or home insurance limits
                are exhausted. Protect your assets and future earnings.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#contact"
                  className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition-all"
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
                  <span className="text-4xl font-bold text-indigo-600">$1 Million</span>
                  <p className="text-gray-600 mt-2">in extra coverage for as little as</p>
                  <span className="text-3xl font-bold text-gray-900">$150-300/year</span>
                </div>
                <p className="text-gray-600 text-sm text-center">
                  That&apos;s less than $1 per day for significant protection!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Umbrella */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Umbrella Insurance?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Your standard auto and home policies have liability limits. If you&apos;re sued for
              more than those limits, you could be personally responsible.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Extra Liability Protection",
                description: "Provides an additional $1-5 million in liability coverage beyond your underlying policies.",
              },
              {
                icon: DollarSign,
                title: "Protect Your Assets",
                description: "Shields your savings, investments, home equity, and future wages from lawsuits.",
              },
              {
                icon: Umbrella,
                title: "Broader Coverage",
                description: "Covers claims that may not be covered by underlying policies, like libel and slander.",
              },
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-8 text-center">
                <item.icon className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Example */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">How It Works</h2>
              <p className="text-gray-600 mb-6">
                Imagine you&apos;re in a serious car accident and the other driver sues you for
                $750,000. Your auto insurance has a $300,000 liability limit.
              </p>
              <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
                <h4 className="font-semibold text-gray-900 mb-4">Without Umbrella Insurance:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lawsuit Amount</span>
                    <span className="font-semibold text-red-600">$750,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Auto Insurance Pays</span>
                    <span className="font-semibold">-$300,000</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="font-semibold text-gray-900">You Pay Out of Pocket</span>
                    <span className="font-bold text-red-600">$450,000</span>
                  </div>
                </div>
              </div>
              <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-200">
                <h4 className="font-semibold text-gray-900 mb-4">With Umbrella Insurance:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lawsuit Amount</span>
                    <span className="font-semibold">$750,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Auto Insurance Pays</span>
                    <span className="font-semibold">-$300,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Umbrella Insurance Pays</span>
                    <span className="font-semibold">-$450,000</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="font-semibold text-gray-900">You Pay Out of Pocket</span>
                    <span className="font-bold text-green-600">$0</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Who Needs Umbrella Insurance?</h3>
              <p className="text-gray-600 mb-6">
                Consider umbrella insurance if any of these apply to you:
              </p>
              <ul className="space-y-4">
                {[
                  "You own a home or have significant assets",
                  "You have a pool, trampoline, or dog",
                  "You coach youth sports or volunteer",
                  "You entertain frequently or host events",
                  "You have teen drivers in your household",
                  "You own rental property",
                  "You serve on a board or committee",
                  "You have a high income or net worth",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-indigo-500" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-indigo-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Protect What You&apos;ve Built
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Get a free umbrella insurance quote and protect your assets for less than $1/day.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="#contact"
              className="bg-white text-indigo-700 px-8 py-4 rounded-xl font-semibold hover:bg-indigo-50 transition-all"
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
