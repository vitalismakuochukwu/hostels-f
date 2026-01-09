import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-purple-900 text-white pt-12 pb-8 border-t-4 border-purple-500">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4">FUTO <span className="text-purple-300">Hostels</span></h3>
            <p className="text-purple-100 leading-relaxed">
              Providing safe, comfortable, and conducive accommodation for the students of the Federal University of Technology Owerri.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-4 text-purple-300">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/#home" className="hover:text-purple-200 transition">Home</a></li>
              <li><Link to="/rooms" className="hover:text-purple-200 transition">Book a Room</Link></li>
              <li><a href="/#about" className="hover:text-purple-200 transition">About Us</a></li>
              <li><a href="/#services" className="hover:text-purple-200 transition">Services</a></li>
              <li><a href="/#contact" className="hover:text-purple-200 transition">Contact Support</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-4 text-purple-300">Contact Us</h4>
            <ul className="space-y-2 text-purple-100">
              <li>PMB 1526, Owerri, Imo State</li>
              <li>support@futohostels.com</li>
              <li>+234 800 000 0000</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-purple-800 pt-8 text-center text-purple-200 text-sm">
          <p>&copy; {new Date().getFullYear()} Federal University of Technology Owerri. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;