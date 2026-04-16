import Link from "next/link";
import { Building2, Shield, Briefcase, FileText, Users, Phone, CheckCircle } from "lucide-react";

export const metadata = {
  title: "Commercial Insurance | Publix Insurance Agency",
  description: "Protect your business with comprehensive commercial insurance. General liability, BOP, property coverage and more. Free business insurance quotes.",
};

export default function CommercialInsurancePage() {
  const coverageTypes = [
    {
      icon: Shield,
      title: "General Liability",
      description: "Protects your business from third-party claims of bodily injury, property damage, and advertising injury.",
    },
    {
      icon: Building2,
      title: "Commercial Property",
      description: "Covers your business property including buildings, equipment, inventory, and furniture.",
    },
    {
      icon: Briefcase,
      title: "Business Owners Policy (BOP)",
      description: "Combines general liability and commercial property coverage at a bundled rate.",
    },
    {
      icon: Users,
      title: "Workers Compensation",
      description: "Covers medical expenses and lost wages for employees injured on the job.",
    },
    {
      icon: FileText,
      title: "Professional Liability",
      description: "Protects against claims of negligence, errors, or omissions in professional services.",
    },
    {
      icon: Building2,
      title: "Commercial Auto",
      description: "Covers vehicles used for business purposes including liability and physical damage.",
    },
  ];

  const industries = [
    "Retail Stores",
    "Restaurants",
    "Contractors",
    "Real Estate",
    "Professional Services",
    "Manufacturing",
    "Wholesale",
    "Technology",
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative text-white py-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-trucking.jpg')" }}
        />
        <div className="absolute inset-0 bg-slate-900/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Building2 className="w-12 h-12" />
                <span className="text-slate-300 font-medium">Commercial Lines</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Commercial Insurance
              </h1>
              <p className="text-xl text-slate-300 mb-8">
                Protect your business with comprehensive coverage tailored to your industry.
                We work with top carriers to find the right protection at competitive rates.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/quote/commercial"
                  className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all"
                >
                  Get a Business Quote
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
              <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8">
                <h3 className="text-xl font-semibold mb-6">Industries We Serve</h3>
                <div className="grid grid-cols-2 gap-3">
                  {industries.map((industry, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-300">
                      <CheckCircle className="w-4 h-4 text-blue-400" />
                      <span>{industry}</span>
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
              We offer a full range of commercial insurance products to protect your business.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coverageTypes.map((coverage, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow"
              >
                <coverage.icon className="w-10 h-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {coverage.title}
                </h3>
                <p className="text-gray-600">{coverage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOP Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-blue-600 font-semibold">MOST POPULAR</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-6">
                Business Owners Policy (BOP)
              </h2>
              <p className="text-gray-600 mb-6">
                A Business Owners Policy (BOP) combines essential coverages into one convenient
                package, often at a lower cost than purchasing each coverage separately.
              </p>
              <div className="space-y-4 mb-8">
                <h4 className="font-semibold text-gray-900">BOP Typically Includes:</h4>
                {[
                  "General Liability Coverage",
                  "Commercial Property Coverage",
                  "Business Interruption Insurance",
                  "Equipment Breakdown Coverage",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/quote/commercial"
                className="inline-flex bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all"
              >
                Get a BOP Quote
              </Link>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Is BOP Right for You?</h3>
              <p className="text-gray-600 mb-6">
                BOP is ideal for small to medium-sized businesses, including:
              </p>
              <ul className="space-y-3">
                {[
                  "Office-based businesses",
                  "Retail stores",
                  "Restaurants and cafes",
                  "Service providers",
                  "Small manufacturers",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <span className="w-2 h-2 bg-blue-600 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* General Liability */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 bg-slate-900 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">What GL Covers</h3>
              <div className="space-y-4">
                {[
                  { title: "Bodily Injury", desc: "Customer slips and falls in your store" },
                  { title: "Property Damage", desc: "Your employee damages a client's property" },
                  { title: "Personal Injury", desc: "Libel, slander, or defamation claims" },
                  { title: "Advertising Injury", desc: "Copyright infringement in your ads" },
                  { title: "Legal Defense", desc: "Attorney fees and court costs" },
                ].map((item, i) => (
                  <div key={i} className="border-b border-slate-700 pb-3">
                    <h4 className="font-semibold text-blue-400">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                General Liability Insurance
              </h2>
              <p className="text-gray-600 mb-6">
                General Liability (GL) insurance is the foundation of business protection.
                It covers claims made against your business for bodily injury, property damage,
                and personal injury caused by your operations, products, or on your premises.
              </p>
              <p className="text-gray-600 mb-6">
                Most businesses need GL coverage, and many clients and landlords require
                proof of coverage before doing business with you.
              </p>
              <div className="flex items-center gap-4">
                <Link
                  href="/quote/commercial"
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all"
                >
                  Get GL Quote
                </Link>
                <a
                  href="tel:6305500150"
                  className="text-blue-600 font-semibold hover:text-blue-700"
                >
                  Call for Details
                </a>
              </div>
            </div>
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
            Get a free commercial insurance quote and let us help you find the right coverage.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/quote/commercial"
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all"
            >
              Request a Quote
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
