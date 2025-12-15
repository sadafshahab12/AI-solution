"use client"
import React from "react";
import { useRouter } from "next/navigation";
import {
  Bot,
  Globe,
  HeadphonesIcon,
  BrainCircuit,
  Database,
  MessageCircle,
  ShoppingCart,
  Code2,
  Languages,
  Rocket,
  Check,
} from "lucide-react";
import FAQ from "../components/FAQ";
import { ServiceItem } from "../types";

const servicesList: ServiceItem[] = [
  {
    title: "Custom AI Chatbot Development",
    description:
      "Tailor-made solutions designed specifically for your unique business requirements, workflows, and industry standards.",
    icon: Bot,
  },
  {
    title: "Web & App Integration",
    description:
      "Seamlessly embed intelligent assistants into your existing websites, web apps, and mobile applications with custom UI.",
    icon: Globe,
  },
  {
    title: "Support & Lead Gen Automation",
    description:
      "24/7 customer support bots that handle queries instantly and smart lead generation bots that qualify prospects automatically.",
    icon: HeadphonesIcon,
  },
  {
    title: "GPT/OpenAI Conversational AI",
    description:
      "Harness the power of Large Language Models (LLMs) like GPT-4 to create bots that converse naturally and understand complex intent.",
    icon: BrainCircuit,
  },
  {
    title: "Knowledge Base Training",
    description:
      "We train bots on your specific business data, PDFs, and documentation (RAG) so they become experts on your company.",
    icon: Database,
  },
  {
    title: "Social Media Integration",
    description:
      "Connect with customers where they are: Integrated chatbots for WhatsApp, Facebook Messenger, Telegram, and Slack.",
    icon: MessageCircle,
  },
  {
    title: "E-commerce Assistants",
    description:
      "Smart shopping assistants that recommend products, track orders, and handle returns to boost conversion rates.",
    icon: ShoppingCart,
  },
  {
    title: "API & 3rd Party Integration",
    description:
      "Connect your bot to CRMs (Salesforce, HubSpot), Calendars, and ERPs to perform real-time actions.",
    icon: Code2,
  },
  {
    title: "Multilingual Support",
    description:
      "Break language barriers with bots that instantly detect and fluently speak over 50 languages.",
    icon: Languages,
  },
  {
    title: "Deployment & Maintenance",
    description:
      "End-to-end service including cloud deployment, rigorous testing, performance monitoring, and ongoing optimization.",
    icon: Rocket,
  },
];

const Services: React.FC = () => {
  const router = useRouter();

  return (
    <div className="w-full bg-slate-50 pt-20">
      {/* Header */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-blue-400 font-bold tracking-wide uppercase text-sm mb-2 block">
            Our Expertise
          </span>
          <h1 className="text-4xl font-extrabold sm:text-5xl mb-6">
            Comprehensive AI Solutions
          </h1>
          <p className="max-w-2xl text-xl text-slate-300 mx-auto">
            From simple FAQs to complex autonomous agents, we build intelligent
            systems that scale with your business.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-slate-100 group flex flex-col"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  <service.icon className="h-7 w-7 text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6 grow">
                  {service.description}
                </p>
                <button
                  onClick={() => router.push("/contact")}
                  className="mt-auto w-full py-2 rounded-lg border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-colors"
                >
                  Get Consultation
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Calculator */}
      <section className="bg-slate-100 py-24 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Calculate Your Investment
            </h2>
            <p className="text-slate-600">
              Get an instant ballpark estimate for your custom AI chatbot.
            </p>
          </div>
        </div>
      </section>

      {/* Case Study Snippet */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">
                Success Story
              </span>
              <h2 className="text-3xl font-bold text-slate-900 mt-2 mb-6">
                How we helped EstateFlow automate 90% of lead qualification
              </h2>
              <p className="text-slate-600 text-lg mb-8">
                By implementing a custom GPT-4 agent integrated with their CRM,
                EstateFlow reduced response time from 2 hours to 2 seconds,
                resulting in a 35% increase in qualified appointments.
              </p>
              <button
                onClick={() => router.push("/portfolio")}
                className="bg-slate-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors"
              >
                View Case Study
              </button>
            </div>
            <div className="w-full md:w-1/2">
              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 shadow-lg">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <p className="text-4xl font-bold text-slate-900">35%</p>
                    <p className="text-sm text-slate-500">
                      Conversion Increase
                    </p>
                  </div>
                  <div className="h-10 w-px bg-slate-300"></div>
                  <div>
                    <p className="text-4xl font-bold text-slate-900">24/7</p>
                    <p className="text-sm text-slate-500">Availability</p>
                  </div>
                  <div className="h-10 w-px bg-slate-300"></div>
                  <div>
                    <p className="text-4xl font-bold text-slate-900">&lt;2s</p>
                    <p className="text-sm text-slate-500">Response Time</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-2 bg-slate-200 rounded-full w-full">
                    <div className="h-2 bg-blue-500 rounded-full w-[90%]"></div>
                  </div>
                  <p className="text-xs text-right text-slate-500">
                    90% Automation Rate
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">
            Standard Packages
          </h2>
          <p className="text-slate-600 mt-4">
            Transparent pricing for standard deployment scenarios.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Starter",
              price: "$1,500",
              desc: "For small businesses needing a FAQ bot.",
              features: [
                "Custom trained on your FAQs",
                "Web Widget Integration",
                "Email Handover",
                "Basic Analytics",
              ],
            },
            {
              name: "Growth",
              price: "$3,500",
              desc: "For scaling companies needing automation.",
              features: [
                "Everything in Starter",
                "GPT-4 Advanced Reasoning",
                "CRM Integration (HubSpot/Salesforce)",
                "Lead Qualification Flow",
                "Priority Support",
              ],
              popular: true,
            },
            {
              name: "Enterprise",
              price: "Custom",
              desc: "For large orgs with complex needs.",
              features: [
                "Full Custom Development",
                "On-Premise Deployment Option",
                "SLA Guarantees",
                "Dedicated Success Manager",
                "Multi-channel (WhatsApp, etc)",
              ],
            },
          ].map((plan, idx) => (
            <div
              key={idx}
              className={`relative bg-white p-8 rounded-2xl border ${
                plan.popular
                  ? "border-blue-500 shadow-xl scale-105 z-10"
                  : "border-slate-200 shadow-sm"
              } flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {plan.name}
              </h3>
              <div className="flex items-baseline mb-4">
                <span className="text-4xl font-extrabold text-slate-900">
                  {plan.price}
                </span>
                {plan.price !== "Custom" && (
                  <span className="text-slate-500 ml-1">/project</span>
                )}
              </div>
              <p className="text-slate-600 text-sm mb-6">{plan.desc}</p>
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 shrink-0" />
                    <span className="text-slate-700 text-sm">{feat}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => router.push("/contact")}
                className={`w-full py-3 rounded-xl font-bold transition-colors ${
                  plan.popular
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-slate-50 pb-24 pt-12">
        <FAQ />
      </section>
    </div>
  );
};

export default Services;
