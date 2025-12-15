"use client";
import React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Cpu,
  MessageSquare,
  ShieldCheck,
  Star,
  Zap,
} from "lucide-react";
import ChatWindow from "./components/ChatWindow";

const Home: React.FC = () => {
  const router = useRouter();

  const heroChatScript = [
    { role: "user", text: "How can I automate my customer support?" },
    {
      role: "bot",
      text: "I can help with that! We build custom AI agents that handle 80% of queries automatically.",
    },
    { role: "user", text: "Does it integrate with Shopify?" },
    {
      role: "bot",
      text: "Absolutely. We offer seamless integration with Shopify, Salesforce, and custom APIs.",
    },
  ] as const;

  return (
    <div className="w-full overflow-hidden pt-20">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white pt-24 pb-20 lg:pt-32 lg:pb-32">
        {/* Background Effects */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-600/20 blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-cyan-500/10 blur-[100px]"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Hero Text */}
            <div className="text-center lg:text-left z-10">
              <div className="inline-flex items-center px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm font-medium mb-8 backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-cyan-400 mr-2 animate-pulse"></span>
                Now shipping GPT-4o Integration
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
                Build the <br />
                <span className="gradient-text">Future of Talk</span>
              </h1>

              <p className="max-w-xl text-lg md:text-xl text-slate-300 mb-10 leading-relaxed mx-auto lg:mx-0">
                Transform customer experience with intelligent, 24/7 AI agents.
                We design custom chatbots that understand nuance, context, and
                business logic.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-start">
                <button
                  onClick={() => router.push("/contact")}
                  className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-1"
                >
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
                <button
                  onClick={() => router.push("/portfolio")}
                  className="inline-flex items-center justify-center px-8 py-4 border border-slate-700 bg-slate-800/50 backdrop-blur-sm text-base font-bold rounded-xl text-slate-200 hover:bg-slate-800 hover:text-white transition-all hover:-translate-y-1"
                >
                  View Demos
                </button>
              </div>
            </div>

            {/* Hero Visual - Chat Demo */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-full">
              <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-30"></div>
              <ChatWindow
                script={[...heroChatScript]}
                className="relative z-10 transform lg:rotate-2 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Live Metrics Strip */}
      <section className="bg-slate-900 border-t border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">
                50M+
              </p>
              <p className="text-sm text-slate-400 uppercase tracking-wide">
                Messages Processed
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">
                99.9%
              </p>
              <p className="text-sm text-slate-400 uppercase tracking-wide">
                Uptime Guarantee
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">
                40%
              </p>
              <p className="text-sm text-slate-400 uppercase tracking-wide">
                Cost Reduction
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">
                24/7
              </p>
              <p className="text-sm text-slate-400 uppercase tracking-wide">
                Instant Support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos Strip */}
      <section className="bg-white py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm font-semibold text-slate-400 tracking-wider uppercase mb-8">
            Trusted by innovative market leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <div className="h-8 w-8 bg-black rounded-full"></div>AcmeCorp
            </span>
            <span className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <div className="h-8 w-8 bg-blue-600 rounded-lg"></div>GlobalTech
            </span>
            <span className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <div className="h-8 w-8 bg-purple-600 rounded-full"></div>Nebula
              AI
            </span>
            <span className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <div className="h-8 w-8 bg-orange-500 rounded-tr-xl"></div>FoxRun
            </span>
          </div>
        </div>
      </section>

      {/* Expertise Overview */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Why NovaBot?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We combine technical excellence with business strategy to deliver
              chatbots that actually drive results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Cpu,
                color: "blue",
                title: "Advanced AI Engines",
                desc: "Leveraging GPT-4, Gemini, and Claude to create bots that understand context, nuance, and intent.",
              },
              {
                icon: MessageSquare,
                color: "purple",
                title: "Omnichannel Support",
                desc: "Deploy seamlessly across Web, WhatsApp, Telegram, and Facebook Messenger from a single codebase.",
              },
              {
                icon: Zap,
                color: "amber",
                title: "Business Logic Integration",
                desc: "Deep integration with your CRM, APIs, and databases to perform real actions, not just talk.",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                onClick={() => router.push("/services")}
              >
                <div
                  className={`h-14 w-14 bg-${feature.color}-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-${feature.color}-600 transition-colors duration-300`}
                >
                  <feature.icon
                    className={`h-7 w-7 text-${feature.color}-600 group-hover:text-white transition-colors duration-300`}
                  />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                <div className="mt-4 flex items-center text-sm font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ArrowRight className="ml-1 h-4 w-4" />
                </div>
              </div>
            ))}

            <div className="mt-16 text-center">
              <button
                onClick={() => router.push("/services")}
                className="text-blue-600 font-semibold hover:text-blue-700 inline-flex items-center gap-2 group"
              >
                View all services
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Reliability */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl font-bold mb-6">
                Enterprise-Grade Security
              </h2>
              <p className="text-slate-400 text-lg mb-8">
                We understand that data privacy is paramount. Our solutions are
                built with security-first architecture.
              </p>
              <ul className="space-y-4">
                {[
                  "GDPR & CCPA Compliant Data Handling",
                  "SOC 2 Type II Certified Infrastructure",
                  "End-to-End Encryption (AES-256)",
                  "Private LLM Deployment Options",
                ].map((item, i) => (
                  <li key={i} className="flex items-center">
                    <ShieldCheck className="h-6 w-6 text-green-400 mr-3" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full md:w-1/2 relative">
              <div className="absolute inset-0 bg-blue-500 blur-[80px] opacity-20 rounded-full"></div>
              <div className="relative bg-slate-800/50 backdrop-blur-md border border-slate-700 p-8 rounded-2xl">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-sm font-mono text-slate-400">
                    System Status
                  </span>
                  <span className="flex items-center text-green-400 text-sm font-bold">
                    <span className="h-2 w-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                    Operational
                  </span>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>API Latency</span>
                      <span className="text-cyan-400">45ms</span>
                    </div>
                    <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-400 w-[15%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Uptime (30d)</span>
                      <span className="text-green-400">100%</span>
                    </div>
                    <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-green-400 w-full"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Threats Blocked</span>
                      <span className="text-orange-400">24,051</span>
                    </div>
                    <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-400 w-[65%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "Our support costs dropped by 40% within the first month. The bot handles routine queries perfectly.",
                author: "Sarah Jenkins",
                role: "CTO, FinTech Co",
              },
              {
                quote:
                  "NovaBot's integration with our Salesforce CRM was flawless. It qualifies leads 24/7.",
                author: "Mike Ross",
                role: "Sales Director, EstateFlow",
              },
              {
                quote:
                  "The most human-like AI we've tested. Our customers don't even realize they're talking to a bot.",
                author: "Elena Rodriguez",
                role: "Product Mgr, ShopEase",
              },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-slate-50 p-8 rounded-2xl relative border border-slate-100 hover:shadow-lg transition-shadow"
              >
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-slate-700 mb-6 italic leading-relaxed">
                  {testimonial.quote}
                </p>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-linear-to-tr from-blue-400 to-cyan-400 mr-3"></div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">
                      {testimonial.author}
                    </p>
                    <p className="text-slate-500 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-linear-to-r from-blue-600 to-cyan-600 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to automate your business?
          </h2>
          <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto">
            Get a comprehensive strategy session with our AI architects. No
            commitment required.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => router.push("/contact")}
              className="bg-white text-blue-600 hover:bg-slate-50 font-bold py-4 px-10 rounded-xl shadow-xl transition-all hover:scale-105"
            >
              Schedule Free Consultation
            </button>
            <button
              onClick={() => router.push("/services")}
              className="bg-blue-700/50 backdrop-blur-sm border border-blue-400 text-white hover:bg-blue-700 font-bold py-4 px-10 rounded-xl transition-all"
            >
              Calculate ROI
            </button>
          </div>
        </div>
      </section>

      {/* Floating CTA */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:block">
        <button
          onClick={() => router.push("/contact")}
          className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-2xl flex items-center gap-2 transition-transform hover:-translate-y-1"
        >
          <MessageSquare className="h-6 w-6" />
          <span className="font-bold pr-2">Chat with Sales</span>
        </button>
      </div>
    </div>
  );
};

export default Home;
