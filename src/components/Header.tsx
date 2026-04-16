"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Phone, Menu, X, ChevronDown, Car, Home, Building2, Heart, Key, Droplets, Bike, Umbrella, FileWarning, FilePen, ClipboardCheck, IdCard, UserPen, LifeBuoy, Handshake, Users, Shield } from "lucide-react";

const personalLines = [
  { name: "Auto Insurance", href: "/insurance/auto", icon: Car },
  { name: "Home Insurance", href: "/insurance/home", icon: Home },
  { name: "Renters Insurance", href: "/insurance/renters", icon: Key },
  { name: "Life Insurance", href: "/insurance/life", icon: Heart },
  { name: "Flood Insurance", href: "/insurance/flood", icon: Droplets },
  { name: "Motorcycle Insurance", href: "/insurance/motorcycle", icon: Bike },
  { name: "Umbrella Insurance", href: "/insurance/umbrella", icon: Umbrella },
];

const commercialLines = [
  { name: "General Liability", href: "/insurance/general-liability" },
  { name: "Business Owners Policy", href: "/insurance/bop" },
  { name: "Commercial Property", href: "/insurance/commercial-property" },
  { name: "Workers Compensation", href: "/insurance/workers-comp" },
];

const customerService = [
  { name: "Report a Claim", href: "/report-a-claim", icon: FileWarning },
  { name: "Policy Changes", href: "/policy-changes", icon: FilePen },
  { name: "Policy Review", href: "/policy-review", icon: ClipboardCheck },
  { name: "Proof of Insurance", href: "/proof-of-insurance", icon: IdCard },
  { name: "Update Contact Info", href: "/update-contact-info", icon: UserPen },
  { name: "Roadside Assistance", href: "/roadside-assistance", icon: LifeBuoy },
  { name: "Contact My Carrier", href: "/contact-my-carrier", icon: Building2 },
  { name: "Free Consultation", href: "/free-consultation", icon: Handshake },
  { name: "Refer a Friend", href: "/refer-a-friend", icon: Users },
  { name: "Insurance Carriers", href: "/insurance-carriers", icon: Shield },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [personalDropdownOpen, setPersonalDropdownOpen] = useState(false);
  const [commercialDropdownOpen, setCommercialDropdownOpen] = useState(false);
  const [serviceDropdownOpen, setServiceDropdownOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="Publix Insurance"
              width={180}
              height={50}
              className="h-12 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden xl:flex items-center gap-5">
            {/* Personal Insurance Dropdown */}
            <li className="relative group">
              <button
                className="flex items-center gap-1 text-gray-600 hover:text-blue-600 font-medium transition-colors py-2"
                onMouseEnter={() => setPersonalDropdownOpen(true)}
                onMouseLeave={() => setPersonalDropdownOpen(false)}
              >
                Personal
                <ChevronDown size={16} />
              </button>
              <div
                className={`absolute top-full left-0 w-64 bg-white rounded-xl shadow-lg border border-gray-100 py-2 transition-all ${
                  personalDropdownOpen ? "opacity-100 visible" : "opacity-0 invisible"
                }`}
                onMouseEnter={() => setPersonalDropdownOpen(true)}
                onMouseLeave={() => setPersonalDropdownOpen(false)}
              >
                {personalLines.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    <item.icon size={18} />
                    {item.name}
                  </Link>
                ))}
              </div>
            </li>

            {/* Commercial Insurance Dropdown */}
            <li className="relative group">
              <button
                className="flex items-center gap-1 text-gray-600 hover:text-blue-600 font-medium transition-colors py-2"
                onMouseEnter={() => setCommercialDropdownOpen(true)}
                onMouseLeave={() => setCommercialDropdownOpen(false)}
              >
                Commercial
                <ChevronDown size={16} />
              </button>
              <div
                className={`absolute top-full left-0 w-64 bg-white rounded-xl shadow-lg border border-gray-100 py-2 transition-all ${
                  commercialDropdownOpen ? "opacity-100 visible" : "opacity-0 invisible"
                }`}
                onMouseEnter={() => setCommercialDropdownOpen(true)}
                onMouseLeave={() => setCommercialDropdownOpen(false)}
              >
                {commercialLines.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block px-4 py-2.5 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </li>

            {/* Customer Service Dropdown */}
            <li className="relative group">
              <button
                className="flex items-center gap-1 text-gray-600 hover:text-blue-600 font-medium transition-colors py-2"
                onMouseEnter={() => setServiceDropdownOpen(true)}
                onMouseLeave={() => setServiceDropdownOpen(false)}
              >
                Service
                <ChevronDown size={16} />
              </button>
              <div
                className={`absolute top-full left-0 w-72 bg-white rounded-xl shadow-lg border border-gray-100 py-2 transition-all ${
                  serviceDropdownOpen ? "opacity-100 visible" : "opacity-0 invisible"
                }`}
                onMouseEnter={() => setServiceDropdownOpen(true)}
                onMouseLeave={() => setServiceDropdownOpen(false)}
              >
                {customerService.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    <item.icon size={18} />
                    {item.name}
                  </Link>
                ))}
              </div>
            </li>

            <li>
              <Link href="/partners/exotic-snack-guys" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                Partners
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                Contact
              </Link>
            </li>
          </ul>

          {/* Desktop Actions */}
          <div className="hidden xl:flex items-center gap-4">
            <a href="tel:6305500150" className="hidden 2xl:flex items-center gap-2 text-gray-900 font-semibold hover:text-blue-600 transition-colors">
              <Phone size={18} />
              (630) 550-0150
            </a>
            <Link
              href="/quote"
              className="bg-amber-500 text-gray-900 px-5 py-2.5 rounded-xl font-semibold hover:bg-amber-400 transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="xl:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden py-4 border-t border-gray-100 max-h-[80vh] overflow-y-auto">
            <div className="space-y-4">
              {/* Personal Insurance */}
              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider px-2 mb-2">
                  Personal Insurance
                </h3>
                <ul className="space-y-1">
                  {personalLines.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="flex items-center gap-3 py-2 px-2 text-gray-600 hover:text-blue-600"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <item.icon size={18} />
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Commercial Insurance */}
              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider px-2 mb-2">
                  Commercial Insurance
                </h3>
                <ul className="space-y-1">
                  {commercialLines.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="block py-2 px-2 text-gray-600 hover:text-blue-600"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Customer Service */}
              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider px-2 mb-2">
                  Customer Service
                </h3>
                <ul className="space-y-1">
                  {customerService.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="flex items-center gap-3 py-2 px-2 text-gray-600 hover:text-blue-600"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <item.icon size={18} />
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Other Links */}
              <div className="border-t border-gray-100 pt-4">
                <ul className="space-y-1">
                  <li>
                    <Link
                      href="/partners/exotic-snack-guys"
                      className="block py-2 px-2 text-gray-600 font-medium"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Partners
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about"
                      className="block py-2 px-2 text-gray-600 font-medium"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="block py-2 px-2 text-gray-600 font-medium"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Actions */}
              <div className="border-t border-gray-100 pt-4 space-y-3">
                <a href="tel:6305500150" className="flex items-center gap-2 py-2 px-2 text-gray-900 font-semibold">
                  <Phone size={18} />
                  (630) 550-0150
                </a>
                <Link
                  href="/quote"
                  className="block bg-amber-500 text-gray-900 text-center py-3 rounded-xl font-semibold"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
