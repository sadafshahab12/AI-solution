"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Bot, Menu, X, Globe } from 'lucide-react';


const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo */}
          <Link href="/" className="flex items-center cursor-pointer group">
            <div className="bg-linear-to-br from-blue-600 to-cyan-500 p-2 rounded-xl group-hover:shadow-lg group-hover:shadow-blue-500/30 transition-all duration-300">
              <Bot className="h-6 w-6 text-white" />
            </div>
            <span className="ml-3 text-2xl font-bold text-slate-900 tracking-tight">
              NovaBot<span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500">.AI</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}

            <div className="h-4 w-px bg-slate-300 mx-2"></div>

            <button className="text-slate-500 hover:text-slate-900 transition-colors" aria-label="Language">
              <Globe className="h-5 w-5" />
            </button>

            <Link
              href="/contact"
              className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl animate-in slide-in-from-top-5 fade-in duration-200">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className="block w-full text-left px-4 py-3 rounded-lg text-base font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 mt-2 border-t border-slate-100">
              <Link
                href="/contact"
                className="w-full block bg-blue-600 text-white px-4 py-3 rounded-lg font-medium text-center shadow-md active:bg-blue-700"
                onClick={() => setIsOpen(false)}
              >
                Start Your Project
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
