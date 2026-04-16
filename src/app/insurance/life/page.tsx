import Link from "next/link";
import { Heart, Shield, Users, Clock, Phone, CheckCircle, DollarSign } from "lucide-react";

export const metadata = {
  title: "Life Insurance | Publix Insurance Agency",
  description: "Protect your family's future with life insurance. Term life, whole life, and universal life options. Free quotes available.",
};

export default function LifeInsurancePage() {
  const policyTypes = [
    {
      title: "Term Life Insurance",
      description: "Affordable coverage for a specific period (10, 20, or 30 years). Ideal for covering mortgages, education costs, or income replacement.",
      features: ["Lower premiums", "Fixed death benefit", "Convertible to permanent", "Level premiums available"],
    },
    {
      title: "Whole Life Insurance",
      description: "Permanent coverage with a guaranteed death benefit and cash value accumulation. Premiums stay the same for life.",
      features: ["Lifetime coverage", "Cash value growth", "Fixed premiums", "Dividend potential"],
    },
    {
      title: "Universal Life Insurance",
      description: "Flexible permanent coverage that allows you to adjust premiums and death benefits as your needs change.",
      features: ["Flexible premiums", "Adjustable death benefit", "Cash value growth", "Tax advantages"],
    },
  ];

  const reasons = [
    {
      icon: Users,
      title: "Income Replacement",
      description: "Replace lost income to ensure your family maintains their standard of living.",
    },
    {
      icon: Shield,
      title: "Debt Protection",
      description: "Pay off mortgages, car loans, and other debts so your family isn't burdened.",
    },
    {
      icon: Heart,
      title: "Education Funding",
      description: "Ensure your children can still afford college and achieve their dreams.",
    },
    {
      icon: DollarSign,
      title: "Final Expenses",
      description: "Cover funeral costs and medical bills so your family doesn't have to.",
    },
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative text-white py-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/page-life.jpg')" }}
        />
        <div className="absolute inset-0 bg-purple-900/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Heart className="w-12 h-12" />
                <span className="text-purple-200 font-medium">Personal Lines</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Life Insurance
              </h1>
              <p className="text-xl text-purple-100 mb-8">
                Protect the ones you love most. Life insurance provides financial security
                for your family when they need it most.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#contact"
                  className="bg-white text-purple-700 px-8 py-3 rounded-xl font-semibold hover:bg-purple-50 transition-all"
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
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center">
                <Clock className="w-16 h-16 mx-auto mb-4 text-purple-200" />
                <h3 className="text-2xl font-bold mb-2">Don&apos;t Wait</h3>
                <p className="text-purple-200">
                  The younger and healthier you are, the more affordable life insurance is.
                  Lock in low rates today.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Life Insurance */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Life Insurance?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Life insurance isn&apos;t just about death - it&apos;s about protecting your family&apos;s future.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((reason, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <reason.icon className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {reason.title}
                </h3>
                <p className="text-gray-600 text-sm">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Policy Types */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Types of Life Insurance</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose the right coverage for your needs and budget.
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {policyTypes.map((policy, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">{policy.title}</h3>
                <p className="text-gray-600 mb-6">{policy.description}</p>
                <ul className="space-y-3">
                  {policy.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-purple-500" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Much */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                How Much Life Insurance Do You Need?
              </h2>
              <p className="text-gray-600 mb-6">
                A common rule of thumb is 10-12 times your annual income, but your actual
                needs depend on several factors:
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Your current income and future earning potential",
                  "Outstanding debts (mortgage, loans, credit cards)",
                  "Number of dependents and their ages",
                  "Future expenses (college, weddings)",
                  "Your spouse's income and benefits",
                  "Existing savings and investments",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="#contact"
                className="inline-flex bg-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-700 transition-all"
              >
                Get a Personalized Quote
              </Link>
            </div>
            <div className="bg-purple-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Estimate</h3>
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-4">
                  <div className="text-sm text-gray-500 mb-1">If you earn</div>
                  <div className="text-2xl font-bold text-gray-900">$50,000/year</div>
                  <div className="text-sm text-gray-500 mt-2">You may need</div>
                  <div className="text-3xl font-bold text-purple-600">$500,000 - $600,000</div>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <div className="text-sm text-gray-500 mb-1">If you earn</div>
                  <div className="text-2xl font-bold text-gray-900">$100,000/year</div>
                  <div className="text-sm text-gray-500 mt-2">You may need</div>
                  <div className="text-3xl font-bold text-purple-600">$1,000,000 - $1,200,000</div>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                * These are estimates only. Contact us for a personalized assessment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-purple-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Protect Your Family&apos;s Future
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Get your free life insurance quote today. It only takes a few minutes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="#contact"
              className="bg-white text-purple-700 px-8 py-4 rounded-xl font-semibold hover:bg-purple-50 transition-all"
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
