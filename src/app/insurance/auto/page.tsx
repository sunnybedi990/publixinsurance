import Link from "next/link";
import { Car, Shield, Clock, DollarSign, CheckCircle, Phone } from "lucide-react";

export const metadata = {
  title: "Auto Insurance | Publix Insurance Agency",
  description: "Get affordable auto insurance coverage in Illinois and 20+ states. Comprehensive, collision, liability coverage and more. Free quotes available.",
};

export default function AutoInsurancePage() {
  const coverageTypes = [
    {
      title: "Liability Coverage",
      description: "Protects you if you're responsible for injuries or damage to others in an accident.",
    },
    {
      title: "Collision Coverage",
      description: "Covers damage to your vehicle from collisions, regardless of fault.",
    },
    {
      title: "Comprehensive Coverage",
      description: "Protects against theft, vandalism, weather damage, and other non-collision incidents.",
    },
    {
      title: "Uninsured/Underinsured Motorist",
      description: "Covers you when the at-fault driver has insufficient or no insurance.",
    },
    {
      title: "Medical Payments",
      description: "Pays for medical expenses for you and passengers, regardless of fault.",
    },
    {
      title: "Rental Reimbursement",
      description: "Covers rental car costs while your vehicle is being repaired.",
    },
  ];

  const benefits = [
    "Competitive rates from multiple carriers",
    "Discounts for safe drivers, multi-policy, and more",
    "24/7 claims support",
    "Flexible payment options",
    "SR-22 filing available",
    "Coverage for all driver types",
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative text-white py-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/page-auto.jpg')" }}
        />
        <div className="absolute inset-0 bg-blue-900/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Car className="w-12 h-12" />
                <span className="text-blue-200 font-medium">Personal Lines</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Auto Insurance
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Protect yourself and your vehicle with comprehensive auto insurance coverage.
                We offer competitive rates from top-rated carriers.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/quote"
                  className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all"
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
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <div className="text-4xl font-bold">20+</div>
                    <div className="text-blue-200">States Licensed</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold">15+</div>
                    <div className="text-blue-200">Insurance Carriers</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold">24/7</div>
                    <div className="text-blue-200">Claims Support</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold">$0</div>
                    <div className="text-blue-200">Quote Fee</div>
                  </div>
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
              We offer a variety of auto insurance coverage options to fit your needs and budget.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coverageTypes.map((coverage, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow"
              >
                <Shield className="w-10 h-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {coverage.title}
                </h3>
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
                Why Choose Us for Auto Insurance?
              </h2>
              <p className="text-gray-600 mb-8">
                At Publix Insurance, we work with multiple carriers to find you the best coverage
                at the most competitive rates. Our experienced agents are here to help you every step of the way.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Available Discounts</h3>
              <div className="space-y-4">
                {[
                  { icon: DollarSign, title: "Multi-Policy", desc: "Bundle auto with home insurance" },
                  { icon: Shield, title: "Safe Driver", desc: "Clean driving record discount" },
                  { icon: Car, title: "Multi-Vehicle", desc: "Insure multiple cars" },
                  { icon: Clock, title: "Loyalty", desc: "Long-term customer rewards" },
                ].map((discount, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                    <discount.icon className="w-8 h-8 text-blue-600 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{discount.title}</h4>
                      <p className="text-sm text-gray-600">{discount.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Save on Auto Insurance?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Get your free quote today and see how much you could save.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/quote"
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
