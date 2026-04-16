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

          {/* Insurance */}
          <div>
            <h4 className="font-semibold mb-4">Insurance</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/insurance/auto" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Auto Insurance
                </Link>
              </li>
              <li>
                <Link href="/insurance/home" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Home Insurance
                </Link>
              </li>
              <li>
                <Link href="/insurance/life" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Life Insurance
                </Link>
              </li>
              <li>
                <Link href="/insurance/commercial" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Commercial Insurance
                </Link>
              </li>
              <li>
                <Link href="/insurance-carriers" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Insurance Carriers
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/report-a-claim" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Report a Claim
                </Link>
              </li>
              <li>
                <Link href="/policy-changes" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Policy Changes
                </Link>
              </li>
              <li>
                <Link href="/proof-of-insurance" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Proof of Insurance
                </Link>
              </li>
              <li>
                <Link href="/contact-my-carrier" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Contact My Carrier
                </Link>
              </li>
              <li>
                <Link href="/free-consultation" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Free Consultation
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
