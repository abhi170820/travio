import { Link } from "react-router-dom";
import { FiCompass, FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand + About */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <FiCompass className="h-6 w-6 text-indigo-600" aria-hidden="true" />
              <span className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                TravelMatch
              </span>
            </div>
            <p className="text-sm text-gray-600">
              Connect with fellow travelers, plan amazing adventures, and explore the world together safely.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-gray-900">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-gray-600 transition-colors hover:text-indigo-600">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-600 transition-colors hover:text-indigo-600">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 transition-colors hover:text-indigo-600">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-gray-600 transition-colors hover:text-indigo-600">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-gray-900">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/terms" className="text-gray-600 transition-colors hover:text-indigo-600">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-600 transition-colors hover:text-indigo-600">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/insurance" className="text-gray-600 transition-colors hover:text-indigo-600">
                  Insurance Partners
                </Link>
              </li>
              <li>
                <Link to="/safety" className="text-gray-600 transition-colors hover:text-indigo-600">
                  Safety Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-gray-900">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <FiMail className="h-4 w-4 text-gray-500" aria-hidden="true" />
                <span>support@travelmatch.com</span>
              </li>
              <li className="flex items-center gap-2">
                <FiPhone className="h-4 w-4 text-gray-500" aria-hidden="true" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <FiMapPin className="h-4 w-4 text-gray-500" aria-hidden="true" />
                <span>San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-5 border-t border-gray-200 pt-4 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} TravelMatch. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
