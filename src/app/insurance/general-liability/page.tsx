import Link from "next/link";
import { Shield, Phone, CheckCircle, AlertTriangle, Building2, Users } from "lucide-react";

export const metadata = {
  title: "General Liability Insurance | Publix Insurance Agency",
  description: "Protect your business from third-party claims with general liability insurance. Coverage for bodily injury, property damage, and more.",
};

export default function GeneralLiabilityPage() {
  const coverageTypes = [
    {
      title: "Bodily Injury",
      description: "Covers medical expenses and legal fees if someone is injured on your premises or by your operations.",
    },
    {
      title: "Property Damage",
      description: "Pays for damage your business causes to someone else's property.",
    },
    {
      title: "Personal & Advertising Injury",
      description: "Covers claims of libel, slander, copyright infringement, and false advertising.",
    },
    {
      title: "Medical Payments",
      description: "Pays for minor medical expenses for injuries on your premises, regardless of fault.",
    },
    {
      title: "Products & Completed Operations",
      description: "Covers claims arising from products you sell or work you've completed.",
    },
    {
      title: "Legal Defense Costs",
      description: "Pays for attorney fees, court costs, and settlements or judgments.",
    },
  ];

  const examples = [
    "A customer slips and falls in your store",
    "Your employee accidentally damages a client's property",
    "A product you sell injures someone",
    "You're sued for copyright infringement in your advertising",
    "A visitor is injured at your office",
    "Work you completed causes damage to a client's property",
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative text-white py-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-business.jpg')" }}
        />
        <div className="absolute inset-0 bg-slate-900/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-12 h-12" />
                <span className="text-slate-300 font-medium">Commercial Lines</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                General Liability Insurance
              </h1>
              <p className="text-xl text-slate-200 mb-8">
                The foundation of business protection. General liability insurance protects your
                business from third-party claims of bodily injury, property damage, and more.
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
                <AlertTriangle className="w-12 h-12 text-yellow-400 mb-4" />
                <h3 className="text-xl font-bold mb-4">Why You Need GL Insurance</h3>
                <ul className="space-y-3 text-slate-200">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span>Required by most landlords and contracts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span>One lawsuit can bankrupt a business</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span>Covers legal defense costs</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Covered */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Does GL Insurance Cover?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              General liability insurance protects your business from common risks that every business faces.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coverageTypes.map((coverage, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <Shield className="w-10 h-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{coverage.title}</h3>
                <p className="text-gray-600">{coverage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Examples */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Real-World Examples
              </h2>
              <p className="text-gray-600 mb-8">
                General liability insurance can protect you in situations like these:
              </p>
              <ul className="space-y-4">
                {examples.map((example, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{example}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Typical Coverage Limits</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b pb-3">
                  <span className="text-gray-600">Per Occurrence</span>
                  <span className="font-bold text-gray-900">$1,000,000</span>
                </div>
                <div className="flex justify-between items-center border-b pb-3">
                  <span className="text-gray-600">General Aggregate</span>
                  <span className="font-bold text-gray-900">$2,000,000</span>
                </div>
                <div className="flex justify-between items-center border-b pb-3">
                  <span className="text-gray-600">Products/Completed Ops</span>
                  <span className="font-bold text-gray-900">$2,000,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Medical Payments</span>
                  <span className="font-bold text-gray-900">$5,000</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                Higher limits available. Contact us for a custom quote.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Industries We Serve</h2>
            <p className="text-gray-600">Every business needs general liability insurance.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "Retail Stores", "Restaurants", "Contractors", "Consultants",
              "Real Estate", "Healthcare", "Technology", "Manufacturing",
              "Wholesale", "Professional Services", "Nonprofits", "And More..."
            ].map((industry, i) => (
              <div key={i} className="bg-gray-100 rounded-xl p-4 text-center">
                <span className="text-gray-700 font-medium">{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Protect Your Business Today
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Get a free general liability insurance quote. Most businesses can be covered same-day.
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
