import { Link } from "react-router-dom";
import { useState } from "react";
import {
  FiBell,
  FiMenu,
  FiCompass,
  FiMapPin,
  FiUsers,
  FiUser,
  FiShield
} from "react-icons/fi";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
            <FiCompass className="h-8 w-8 text-blue-600" />
            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              TravelMatch
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link className="text-sm font-medium hover:text-blue-600" to="/">Home</Link>
            <Link className="text-sm font-medium hover:text-blue-600" to="/exploretrip">Explore Trips</Link>
            <Link className="text-sm font-medium hover:text-blue-600" to="/createtrip">Create Trip</Link>
            <Link className="text-sm font-medium hover:text-blue-600" to="/nearby">Nearby</Link>
            <Link className="text-sm font-medium hover:text-blue-600" to="/community">Community</Link>
            <Link className="text-sm font-medium hover:text-blue-600" to="/mytrips">My Trips</Link>
            <Link className="text-sm font-medium hover:text-blue-600" to="/safety">Safety</Link>
          </div>

          {/* Right-side Icons */}
          <div className="flex items-center gap-3">
            {/* Notification Icon */}
            <button className="relative p-2 rounded hover:bg-gray-100">
              <FiBell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
            </button>

            {/* Profile Icon */}
            <Link to="/profile" className="p-2 rounded hover:bg-gray-100">
              <FiUser className="h-5 w-5" />
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="p-2 rounded hover:bg-gray-100 md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <FiMenu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t pt-4 space-y-3">
            <Link onClick={() => setIsMenuOpen(false)} className="block text-sm font-medium hover:text-blue-600" to="/">Home</Link>
            <Link onClick={() => setIsMenuOpen(false)} className="block text-sm font-medium hover:text-blue-600" to="/exploretrip">Explore Trips</Link>
            <Link onClick={() => setIsMenuOpen(false)} className="block text-sm font-medium hover:text-blue-600" to="/createtrip">Create Trip</Link>
            <Link onClick={() => setIsMenuOpen(false)} className="block text-sm font-medium hover:text-blue-600" to="/nearby">Nearby</Link>
            <Link onClick={() => setIsMenuOpen(false)} className="block text-sm font-medium hover:text-blue-600" to="/community">Community</Link>
            <Link onClick={() => setIsMenuOpen(false)} className="block text-sm font-medium hover:text-blue-600" to="/mytrips">My Trips</Link>
            <Link onClick={() => setIsMenuOpen(false)} className="block text-sm font-medium hover:text-blue-600" to="/safety">Safety</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
