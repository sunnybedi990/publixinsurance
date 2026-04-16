import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/images/logo.png"
                alt="Publix Insurance"
                width={160}
                height={45}
                className="h-10 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted insurance partner for home, auto, and business coverage in Bloomingdale, IL and beyond.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/quote" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Auto Insurance
                </Link>
              </li>
              <li>
                <Link href="/quote" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Home Insurance
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Commercial Insurance
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Life Insurance
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#about" className="text-gray-400 hover:text-white text-sm transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/quote" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Get a Quote
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Our Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Licensed States */}
          <div>
            <h4 className="font-semibold mb-4">Licensed States</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              IL, AL, AZ, CA, FL, GA, IA, IN, KS, KY, MD, MI, MN, MO, NE, NJ, NY, OH, PA, TX, UT, VA, WA, WI
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} Publix Insurance Agency. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
