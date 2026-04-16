import Link from "next/link";
import { Briefcase, Shield, Building2, Phone, CheckCircle, DollarSign } from "lucide-react";

export const metadata = {
  title: "Business Owners Policy (BOP) | Publix Insurance Agency",
  description: "Bundle general liability and commercial property coverage with a Business Owners Policy. Save money with comprehensive business protection.",
};

export default function BOPPage() {
  const included = [
    {
      title: "General Liability",
      description: "Protection against third-party claims of bodily injury and property damage.",
    },
    {
      title: "Commercial Property",
      description: "Coverage for your building, equipment, inventory, and business personal property.",
    },
    {
      title: "Business Interruption",
      description: "Replaces lost income if your business is forced to close due to a covered loss.",
    },
    {
      title: "Equipment Breakdown",
      description: "Covers repair or replacement of equipment that breaks down.",
    },
  ];

  const optionalCoverages = [
    "Hired & Non-Owned Auto",
    "Employee Dishonesty",
    "Cyber Liability",
    "Professional Liability",
    "Employment Practices Liability",
    "Accounts Receivable",
  ];

  const idealFor = [
    "Retail stores and shops",
    "Restaurants and cafes",
    "Office-based businesses",
    "Small manufacturers",
    "Service providers",
    "Professional offices",
    "Contractors",
    "Wholesalers",
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative text-white py-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/page-bop.jpg')" }}
        />
        <div className="absolute inset-0 bg-blue-900/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="w-12 h-12" />
                <span className="text-blue-200 font-medium">Commercial Lines</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Business Owners Policy (BOP)
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                The smart way to insure your business. A BOP bundles essential coverages into one
                convenient policy, often at a lower cost than buying each separately.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/quote/commercial"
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
            <div className="hidden md:block">
              <div className="bg-white rounded-2xl p-8 text-gray-900">
                <DollarSign className="w-12 h-12 text-green-600 mb-4" />
                <h3 className="text-xl font-bold mb-4">Save with Bundling</h3>
                <p className="text-gray-600 mb-4">
                  A BOP typically costs 15-20% less than purchasing general liability and
                  property coverage separately.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>One policy, one premium</span>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>Simplified management</span>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>Comprehensive protection</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What&apos;s Included in a BOP?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A Business Owners Policy combines essential coverages that most businesses need.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {included.map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <Shield className="w-10 h-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Coverages */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Customize Your Coverage
              </h2>
              <p className="text-gray-600 mb-8">
                Add optional coverages to your BOP to create a tailored insurance solution
                for your specific business needs.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {optionalCoverages.map((coverage, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-blue-500" />
                    <span className="text-gray-700">{coverage}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-blue-600 rounded-2xl p-8 text-white">
              <Building2 className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Is BOP Right for Your Business?</h3>
              <p className="text-blue-100 mb-6">
                BOP is ideal for small to medium-sized businesses with:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-200 mt-0.5 flex-shrink-0" />
                  <span>Less than 100 employees</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-200 mt-0.5 flex-shrink-0" />
                  <span>Annual revenue under $5 million</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-200 mt-0.5 flex-shrink-0" />
                  <span>Physical business location</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-200 mt-0.5 flex-shrink-0" />
                  <span>Standard business operations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Ideal For */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">BOP is Perfect For</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {idealFor.map((business, i) => (
              <div key={i} className="bg-gray-100 rounded-xl p-4 text-center">
                <span className="text-gray-700 font-medium">{business}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Get Your BOP Quote Today
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            See how much you can save by bundling your business insurance.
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
