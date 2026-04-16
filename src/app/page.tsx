import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Shield, Users, Award, CheckCircle, Car, Home, Building2, Heart, Umbrella, Key } from "lucide-react";

export default function HomePage() {
  const services = [
    {
      icon: Car,
      title: "Auto Insurance",
      description: "Liability, collision, comprehensive coverage for cars, trucks, and SUVs.",
      href: "/insurance/auto",
    },
    {
      icon: Home,
      title: "Home Insurance",
      description: "Protect your home and belongings with comprehensive homeowners coverage.",
      href: "/insurance/home",
    },
    {
      icon: Building2,
      title: "Commercial Insurance",
      description: "General liability, BOP, workers comp for businesses of all sizes.",
      href: "/insurance/commercial",
    },
    {
      icon: Heart,
      title: "Life Insurance",
      description: "Term, whole life, and universal life policies to protect your family.",
      href: "/insurance/life",
    },
    {
      icon: Key,
      title: "Renters Insurance",
      description: "Affordable coverage for your belongings and liability protection.",
      href: "/insurance/renters",
    },
    {
      icon: Umbrella,
      title: "Umbrella Insurance",
      description: "Extra liability protection beyond your auto and home policies.",
      href: "/insurance/umbrella",
    },
  ];

  const carriers = [
    "Progressive", "Travelers", "Safeco", "National General", "Foremost",
    "Bristol West", "Dairyland", "Kemper", "Mercury", "MetLife",
    "Nationwide", "The Hartford", "Liberty Mutual", "Allstate"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Traditional Insurance Look */}
      <section className="relative text-white pt-28 pb-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-background.jpg')" }}
        />
        <div className="absolute inset-0 bg-blue-900/50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Your Local Independent Insurance Agency
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Serving Bloomingdale, IL and surrounding areas. We shop multiple insurance
              companies to find you the best coverage at the lowest rates.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <Link
                href="/quote"
                className="bg-amber-500 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-400 transition-colors shadow-lg"
              >
                Get Your Free Quote
              </Link>
              <a
                href="tel:6305500150"
                className="bg-white text-blue-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg flex items-center gap-2"
              >
                <Phone size={20} />
                (630) 550-0150
              </a>
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="text-amber-400" size={20} />
                <span>Free Quotes</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-amber-400" size={20} />
                <span>Licensed in 20+ States</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-amber-400" size={20} />
                <span>15+ Insurance Carriers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-gray-100 py-4 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Shield className="text-blue-600" size={18} />
              <span>Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="text-blue-600" size={18} />
              <span>A+ Rated Carriers</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="text-blue-600" size={18} />
              <span>Family Owned</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="text-blue-600" size={18} />
              <span>Same Day Quotes</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Insurance Products We Offer</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              As an independent agency, we represent multiple insurance companies to find you
              the right coverage at competitive rates.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Link
                key={index}
                href={service.href}
                className="block bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-blue-500 hover:shadow-md transition-all group"
              >
                <service.icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4">
              We also offer: Flood Insurance, Motorcycle Insurance, Boat Insurance, RV Insurance,
              Landlord Insurance, and more.
            </p>
            <Link href="/contact" className="text-blue-600 font-semibold hover:underline">
              Contact us for specialty coverage →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-blue-50" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why Choose Publix Insurance Agency?
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Unlike captive agents who only sell one company&apos;s products, we&apos;re an
                <strong> independent insurance agency</strong>. This means we work for YOU,
                not the insurance company. We shop your coverage with multiple carriers to
                find the best protection at the lowest price.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "We compare rates from 15+ insurance companies",
                  "Local office in Bloomingdale, IL - we know your area",
                  "Personalized service - talk to a real person, not a robot",
                  "We handle claims assistance and policy questions",
                  "Licensed in over 20 states across the country",
                  "Bundle discounts when you combine policies",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Learn More About Us
              </Link>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Get a Free Quote Today
              </h3>
              <p className="text-gray-600 text-center mb-6">
                Fill out our simple form or give us a call. We&apos;ll compare rates
                and get back to you the same day.
              </p>
              <div className="space-y-4">
                <Link
                  href="/quote"
                  className="block w-full bg-amber-500 text-gray-900 text-center px-6 py-4 rounded-lg font-bold text-lg hover:bg-amber-400 transition-colors"
                >
                  Start Your Free Quote
                </Link>
                <a
                  href="tel:6305500150"
                  className="block w-full border-2 border-blue-600 text-blue-600 text-center px-6 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors"
                >
                  Call (630) 550-0150
                </a>
              </div>
              <p className="text-sm text-gray-500 text-center mt-4">
                No obligation. No pressure. Just honest advice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance Carriers */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Insurance Partners</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We represent top-rated insurance companies to bring you the best coverage options.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {carriers.map((carrier, index) => (
              <div
                key={index}
                className="bg-gray-100 px-6 py-3 rounded-lg text-gray-700 font-medium border border-gray-200"
              >
                {carrier}
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-sm mt-6">
            And many more carriers for specialized coverage needs.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-amber-400 mb-2">20+</div>
              <div className="text-gray-300">States Licensed</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-amber-400 mb-2">15+</div>
              <div className="text-gray-300">Insurance Carriers</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-amber-400 mb-2">1000s</div>
              <div className="text-gray-300">Satisfied Customers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Us</h2>
              <p className="text-gray-600 mb-8">
                Have questions? Need a quote? We&apos;re here to help. Contact us today
                and speak with a licensed insurance professional.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Office Address</h3>
                    <p className="text-gray-600">
                      201 E Army Trail Rd STE 210<br />
                      Bloomingdale, IL 60108
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Phone</h3>
                    <a href="tel:6305500150" className="text-blue-600 text-lg font-semibold hover:underline">
                      (630) 550-0150
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Email</h3>
                    <a href="mailto:info@publixinsurance.com" className="text-blue-600 hover:underline">
                      info@publixinsurance.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Business Hours</h3>
                    <p className="text-gray-600">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: By Appointment<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="bg-gray-100 rounded-lg p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Send Us a Message</h3>
                <form className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Your phone"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your email"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">How can we help?</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      placeholder="Tell us about your insurance needs..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg font-bold hover:bg-blue-700 transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Licensed States */}
      <section className="py-8 bg-gray-100 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="font-bold text-gray-900 mb-2">Licensed States</h3>
          <p className="text-gray-600 text-sm">
            IL, AL, AZ, CA, FL, GA, IA, IN, KS, KY, MD, MI, MN, MO, NE, NJ, NY, OH, PA, TX, UT, VA, WA, WI
          </p>
        </div>
      </section>
    </div>
  );
}
