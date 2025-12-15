"use client";
import React from "react";
import Link from "next/link";
import { Bot, Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { BsFacebook, BsLinkedin, BsTwitter } from "react-icons/bs";

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-white">
              <div className="bg-linear-to-br from-blue-600 to-cyan-500 p-1.5 rounded-lg">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">NovaBot.AI</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Empowering businesses with intelligent, scalable, and custom AI
              conversation solutions. We bridge the gap between human intent and
              machine execution.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="p-2 bg-slate-800 rounded-lg hover:bg-blue-600 transition-colors text-white"
              >
                <BsLinkedin className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="p-2 bg-slate-800 rounded-lg hover:bg-blue-600 transition-colors text-white"
              >
                <BsTwitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="p-2 bg-slate-800 rounded-lg hover:bg-blue-600 transition-colors text-white"
              >
                <BsFacebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Company</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/about"
                  className="hover:text-blue-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-blue-400 transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="hover:text-blue-400 transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-blue-400 transition-colors"
                >
                  Insights
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-blue-400 transition-colors"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start group cursor-pointer">
                <MapPin className="h-5 w-5 mr-3 text-blue-500 shrink-0 group-hover:text-blue-400 transition-colors" />
                <span>
                  123 Innovation Drive,
                  <br />
                  Tech Valley, CA 94043
                </span>
              </li>
              <li className="flex items-center group cursor-pointer">
                <Phone className="h-5 w-5 mr-3 text-blue-500 shrink-0 group-hover:text-blue-400 transition-colors" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center group cursor-pointer">
                <Mail className="h-5 w-5 mr-3 text-blue-500 shrink-0 group-hover:text-blue-400 transition-colors" />
                <span>hello@novabot.ai</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-6">Stay Updated</h3>
            <p className="text-xs text-slate-400 mb-4">
              Subscribe to our newsletter for the latest AI trends and company
              updates.
            </p>
            <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2.5 px-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 bg-blue-600 text-white p-1.5 rounded-md hover:bg-blue-500 transition-colors"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} NovaBot AI Solutions. All rights
            reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-slate-300">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-slate-300">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-slate-300">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
