import Link from "next/link";
import Image from "next/image";
import { Users, Award, Clock, Shield, Phone, MapPin, CheckCircle } from "lucide-react";

export const metadata = {
  title: "About Us | Publix Insurance Agency",
  description: "Learn about Publix Insurance Agency - your trusted independent insurance agency in Bloomingdale, IL. Licensed in 20+ states.",
};

export default function AboutPage() {
  const stats = [
    { value: "20+", label: "States Licensed" },
    { value: "15+", label: "Insurance Carriers" },
    { value: "1000s", label: "Happy Customers" },
    { value: "24/7", label: "Claims Support" },
  ];

  const values = [
    {
      icon: Users,
      title: "Customer First",
      description: "We put our clients' needs first, always working to find the best coverage at the best price.",
    },
    {
      icon: Shield,
      title: "Trust & Integrity",
      description: "We operate with complete transparency and always do what's right for our customers.",
    },
    {
      icon: Award,
      title: "Expertise",
      description: "Our experienced agents stay up-to-date with the latest insurance products and regulations.",
    },
    {
      icon: Clock,
      title: "Responsive Service",
      description: "We're here when you need us - whether it's a question, quote, or claim.",
    },
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative text-white py-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-about.jpg')" }}
        />
        <div className="absolute inset-0 bg-gray-900/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About Publix Insurance Agency
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              We&apos;re an independent insurance agency dedicated to finding you the best coverage
              at competitive rates. With access to multiple top-rated carriers, we shop for you.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/quote"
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
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-white">
                <div className="text-4xl md:text-5xl font-bold">{stat.value}</div>
                <div className="text-blue-100 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Agent */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <div className="text-center">
                <Image
                  src="/images/page-about.jpg"
                  alt="Insurance Agent"
                  width={300}
                  height={300}
                  className="rounded-2xl shadow-lg mx-auto"
                />
                <h3 className="text-xl font-bold text-gray-900 mt-6">Your Local Agent</h3>
                <p className="text-gray-600">Publix Insurance Agency</p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Publix Insurance Agency was founded with a simple mission: to help families and
                businesses find the right insurance coverage at affordable rates. As an independent
                agency, we&apos;re not tied to any single insurance company.
              </p>
              <p className="text-gray-600 mb-4">
                This means we can shop multiple carriers on your behalf, comparing coverage and
                prices to find the best fit for your specific needs. Whether you need auto, home,
                life, or commercial insurance, we have access to top-rated carriers who can
                provide the protection you deserve.
              </p>
              <p className="text-gray-600">
                Based in Bloomingdale, Illinois, we serve clients throughout the Chicagoland area
                and are licensed in over 20 states across the country.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Why Choose an Independent Agent?</h2>
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <ul className="space-y-4">
                {[
                  "We work for YOU, not the insurance company",
                  "Access to multiple carriers means more options",
                  "We can switch carriers easily if your needs change",
                  "Local, personalized service",
                  "Help with claims and policy questions",
                  "One agent for all your insurance needs",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do at Publix Insurance.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 text-center shadow-sm">
                <value.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Visit Our Office</h2>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Address</h4>
                    <p className="text-gray-600">
                      201 E Army Trail Rd STE 210<br />
                      Bloomingdale, IL 60108
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Phone</h4>
                    <a href="tel:6305500150" className="text-blue-600 hover:text-blue-700">
                      (630) 550-0150
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Hours</h4>
                    <p className="text-gray-600">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: By Appointment<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Licensed States</h3>
              <p className="text-gray-600">
                IL, AL, AZ, CA, FL, GA, IA, IN, KS, KY, MD, MI, MN, MO, NE, NJ, NY, OH, PA, TX, UT, VA, WA, WI
              </p>
            </div>
            <div className="bg-gray-200 rounded-2xl h-96 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MapPin className="w-16 h-16 mx-auto mb-4" />
                <p>201 E Army Trail Rd STE 210, Bloomingdale, IL 60108</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Contact us today for a free, no-obligation insurance quote.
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
