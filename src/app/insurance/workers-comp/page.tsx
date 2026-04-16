import Link from "next/link";
import { Users, Shield, Phone, CheckCircle, Heart, DollarSign, AlertTriangle } from "lucide-react";

export const metadata = {
  title: "Workers Compensation Insurance | Publix Insurance Agency",
  description: "Protect your employees and business with workers compensation insurance. Coverage for medical expenses, lost wages, and more.",
};

export default function WorkersCompPage() {
  const coverageTypes = [
    {
      icon: Heart,
      title: "Medical Expenses",
      description: "Covers doctor visits, hospital stays, surgery, medications, and rehabilitation for work-related injuries.",
    },
    {
      icon: DollarSign,
      title: "Lost Wages",
      description: "Replaces a portion of lost income while an employee recovers from a work-related injury or illness.",
    },
    {
      icon: Users,
      title: "Disability Benefits",
      description: "Provides ongoing benefits for employees who suffer permanent partial or total disability.",
    },
    {
      icon: Shield,
      title: "Death Benefits",
      description: "Pays benefits to the family of an employee who dies from a work-related injury or illness.",
    },
  ];

  const benefits = [
    "Protects employees with medical care and wage replacement",
    "Shields your business from lawsuits by injured workers",
    "Required by law in most states",
    "Covers legal defense costs if you're sued",
    "No-fault coverage - pays regardless of who caused the injury",
    "Covers occupational diseases and illnesses",
  ];

  const industries = [
    "Construction", "Manufacturing", "Healthcare", "Retail",
    "Restaurants", "Transportation", "Warehousing", "Professional Services",
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative text-white py-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/business-hero.jpg')" }}
        />
        <div className="absolute inset-0 bg-orange-900/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-12 h-12" />
                <span className="text-orange-200 font-medium">Commercial Lines</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Workers Compensation Insurance
              </h1>
              <p className="text-xl text-orange-100 mb-8">
                Protect your employees and your business. Workers comp covers medical expenses
                and lost wages when employees are injured on the job.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/quote/commercial"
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
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
                <AlertTriangle className="w-12 h-12 text-yellow-400 mb-4" />
                <h3 className="text-xl font-bold mb-4">Is Workers Comp Required?</h3>
                <p className="text-orange-100 mb-4">
                  In Illinois, workers compensation insurance is required for nearly all employers,
                  even those with just one employee.
                </p>
                <p className="text-orange-200 text-sm">
                  Penalties for non-compliance can include fines up to $500/day and criminal charges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage Types */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Workers Comp Covers</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Workers compensation provides comprehensive protection for work-related injuries and illnesses.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {coverageTypes.map((coverage, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <coverage.icon className="w-10 h-10 text-orange-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{coverage.title}</h3>
                <p className="text-gray-600">{coverage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why You Need Workers Comp
              </h2>
              <ul className="space-y-4">
                {benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">How Premiums Are Calculated</h3>
              <div className="space-y-4">
                <div className="border-b pb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Classification Codes</h4>
                  <p className="text-gray-600 text-sm">
                    Each job type has a class code based on risk level. Higher risk = higher rates.
                  </p>
                </div>
                <div className="border-b pb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Payroll</h4>
                  <p className="text-gray-600 text-sm">
                    Premiums are based on your total payroll. More employees = higher premium.
                  </p>
                </div>
                <div className="border-b pb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Experience Modifier</h4>
                  <p className="text-gray-600 text-sm">
                    Your claims history affects your rate. Fewer claims = lower premiums.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">State Rates</h4>
                  <p className="text-gray-600 text-sm">
                    Each state sets its own workers comp rates and regulations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Industries We Serve</h2>
            <p className="text-gray-600">We provide workers comp for businesses of all types.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {industries.map((industry, i) => (
              <div key={i} className="bg-gray-100 rounded-xl p-4 text-center">
                <span className="text-gray-700 font-medium">{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pay As You Go */}
      <section className="py-20 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-orange-600 font-semibold">FLEXIBLE PAYMENT OPTIONS</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-6">
                Pay-As-You-Go Workers Comp
              </h2>
              <p className="text-gray-600 mb-6">
                Traditional workers comp requires a large upfront deposit based on estimated payroll.
                With pay-as-you-go, you pay based on actual payroll each pay period.
              </p>
              <ul className="space-y-3">
                {[
                  "No large upfront deposit",
                  "Payments based on actual payroll",
                  "Better cash flow management",
                  "No year-end audit surprises",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-orange-500" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-orange-600 rounded-2xl p-8 text-white">
              <DollarSign className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Save on Workers Comp</h3>
              <p className="text-orange-100 mb-6">
                We work with multiple carriers to find competitive rates for your business.
                Ask about discounts for:
              </p>
              <ul className="space-y-2 text-orange-100">
                <li>• Safety programs</li>
                <li>• Drug-free workplace</li>
                <li>• Experience credits</li>
                <li>• Pay-as-you-go billing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Get Your Workers Comp Quote
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Protect your employees and stay compliant with state law.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/quote/commercial"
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
