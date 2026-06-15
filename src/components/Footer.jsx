import React from 'react';
// Humne Link nikaal diya hai taake error na aaye
import { FiMail, FiMapPin, FiLinkedin } from 'react-icons/fi';
import { GrDocument } from 'react-icons/gr';
import logo from '../assets/logo.png';

export default function Footer() {
  return (
    <footer className="bg-white text-gray-800 w-full border-t border-gray-100">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

          {/* Column 1: Logo & About */}
          <div className="flex flex-col space-y-5">
            <div className="inline-block">
              <img
                src={logo}
                className="w-auto h-20 object-contain"
                alt="Logo"
              />
            </div>
            <p className="text-sm text-gray-600 leading-relaxed max-w-sm">
              Peachtree Therapy is a welcoming space where you can slow down, feel heard, and begin to reconnect with yourself — gently, honestly, and at your own pace.
            </p>
            <div className="flex space-x-5 mt-2">
              <a
                href="https://www.psychologytoday.com/ca/therapists/manhal-khan-cambridge-on/1400668" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-five font-black text-xl hover:text-seven transition-all"
              >
                PT
              </a>
              <a 
                href="https://www.linkedin.com/in/manhal-khan-086615236" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-five hover:text-seven transition-all"
              >
                <FiLinkedin size={24} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:pl-12">
            <h3 className="text-third font-bold text-lg mb-6 border-b-2 border-seven w-fit pb-1">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-five hover:text-seven transition-colors font-medium">Home</a></li>
              <li><a href="#manhal" className="text-five hover:text-seven transition-colors font-medium">Meet Manhal</a></li>
              <li><a href="#support" className="text-five hover:text-seven transition-colors font-medium">Services</a></li>
              <li><a href="#values" className="text-five hover:text-seven transition-colors font-medium">Core Values</a></li>
              <li>
                {/* Humne Link ki jagah simple <a> tag use kiya hai */}
                <a href="/privacy" className="text-five hover:text-seven transition-colors font-medium">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-third font-bold text-lg mb-6 border-b-2 border-seven w-fit pb-1">Contact Us</h3>
            <div className="space-y-5">
              <div className="flex items-start space-x-4">
                <FiMapPin size={22} className="text-five mt-1 flex-shrink-0" />
                <p className="text-sm text-five leading-snug">Cambridge, Ontario, Canada.</p>
              </div>
              <div className="flex items-center space-x-4">
                <FiMail size={22} className="text-five flex-shrink-0" />
                <p className="text-sm text-five">therapypeachtree@gmail.com</p>
              </div>
              <div className="flex items-center space-x-4">
                <GrDocument size={22} className="text-five flex-shrink-0" />
                <p className="text-sm text-five">Registration No: 18073</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="bg-seven py-5">
        <div className="container mx-auto px-4 text-white flex flex-col md:flex-row justify-center items-center text-sm font-semibold tracking-wide">
          <p>© {new Date().getFullYear()} Peachtree Therapy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}