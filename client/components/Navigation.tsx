import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Heart, Users, Phone, Mail, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/volunteer", label: "Volunteer" },
  ];

  return (
    <nav className="bg-white shadow-lg border-b border-orange-100 sticky top-0 z-50 backdrop-blur-md bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            to="/"
            className="flex items-center space-x-3 group transition-transform hover:scale-105"
          >
            <div className="w-10 h-10 rounded-lg overflow-hidden shadow-md">
              <img 
                src="/logo.png" 
                alt="Basti Ki Pathshala Foundation Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">
              Basti Ki Pathshala Foundation
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`relative px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  isActive(link.href)
                    ? "text-orange-600 bg-orange-50"
                    : "text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full transform origin-left transition-transform duration-300" />
                )}
              </Link>
            ))}
            <Button
              asChild
              className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white transition-all duration-300 transform hover:scale-105"
            >
              <Link to="/volunteer">Donate Now</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-orange-600 p-2 rounded-md transition-colors duration-300"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen 
            ? "max-h-64 opacity-100 pb-4" 
            : "max-h-0 opacity-0 overflow-hidden"
        }`}>
          <div className="space-y-2 pt-4 border-t border-orange-100">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-all duration-300 ${
                  isActive(link.href)
                    ? "text-orange-600 bg-orange-50"
                    : "text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button 
              asChild 
              className="w-full mt-4 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white transition-all duration-300"
            >
              <Link to="/volunteer" onClick={() => setIsMenuOpen(false)}>
                Donate Now
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-orange-800 to-yellow-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-lg overflow-hidden bg-white shadow-md">
                <img 
                  src="/logo.png" 
                  alt="Basti Ki Pathshala Foundation Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-lg font-bold">Basti Ki Pathshala Foundation</span>
            </div>
            <p className="text-orange-100 mb-4 max-w-md">
              Empowering communities through compassionate action. Together, we create lasting change 
              and build a brighter future for those in need.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-orange-200 hover:text-white transition-colors duration-300">
                <Users className="h-5 w-5" />
              </a>
              <a href="#" className="text-orange-200 hover:text-white transition-colors duration-300">
                <Mail className="h-5 w-5" />
              </a>
              <a href="#" className="text-orange-200 hover:text-white transition-colors duration-300">
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-orange-200 hover:text-white transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-orange-200 hover:text-white transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/volunteer" className="text-orange-200 hover:text-white transition-colors duration-300">
                  Volunteer
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-orange-200">
              <p className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                info@hoperech.org
              </p>
              <p className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                +1 (555) 123-4567
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-orange-700 mt-8 pt-8 text-center">
          <p className="text-orange-200">
            © 2024 Basti Ki Pathshala Foundation. All rights reserved. Empowering education, transforming lives.
          </p>
        </div>
      </div>
    </footer>
  );
}
