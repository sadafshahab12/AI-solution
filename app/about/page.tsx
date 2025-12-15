import React from "react";
import { Target, Heart, CheckCircle2, Award, Briefcase } from "lucide-react";

import Image from "next/image";

const About: React.FC = () => {
  return (
    <div className="w-full bg-white pt-20">
      {/* Header */}
      <section className="bg-slate-50 py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
            About NovaBot
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Bridging the gap between human communication and artificial
            intelligence since 2021.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-2 bg-linear-to-r from-blue-600 to-cyan-400 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-2xl bg-slate-200">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Team collaboration"
                  width={500}
                  height={500}
                  className="object-cover w-full h-full transform transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-2xl shadow-xl hidden lg:block border border-slate-100">
                <p className="text-4xl font-bold text-blue-600">98%</p>
                <p className="text-sm font-medium text-slate-600 mt-1">
                  Client Satisfaction
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4 flex items-center">
                  <Target className="mr-3 text-blue-600 h-8 w-8" /> Our Mission
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  To democratize access to advanced conversational AI, enabling
                  businesses of all sizes to provide instant, accurate, and
                  empathetic 24/7 support without the overhead.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4 flex items-center">
                  <Heart className="mr-3 text-red-500 h-8 w-8" /> Our Vision
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  A world where technology communicates as naturally as people
                  do, freeing humans to focus on creative and complex tasks
                  while AI handles the routine with precision.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Journey</h2>
            <p className="text-slate-400">
              From a garage startup to an industry leader.
            </p>
          </div>

          <div className="relative">
            {/* Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-slate-700 hidden md:block"></div>

            <div className="space-y-12">
              {[
                {
                  year: "2021",
                  title: "Founded",
                  desc: "Started in a small office with a vision to simplify NLP for small businesses.",
                },
                {
                  year: "2022",
                  title: "Series A Funding",
                  desc: "Raised $5M to expand our engineering team and develop proprietary RAG tools.",
                },
                {
                  year: "2023",
                  title: "GPT-4 Integration",
                  desc: "First to market with enterprise-grade GPT-4 implementations for e-commerce.",
                },
                {
                  year: "2024",
                  title: "Global Expansion",
                  desc: "Opened offices in London and Singapore. Reached 500+ deployed bots.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col md:flex-row items-center justify-center ${
                    idx % 2 !== 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="w-full md:w-5/12 text-center md:text-right p-4">
                    <div className={`${idx % 2 !== 0 ? "md:text-left" : ""}`}>
                      <span className="text-blue-500 font-bold text-xl block mb-2">
                        {item.year}
                      </span>
                      <h3 className="text-xl font-bold text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-blue-600 rounded-full border-4 border-slate-900 z-10 my-4 md:my-0"></div>
                  <div className="w-full md:w-5/12 p-4"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Meet the Minds
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Engineers, linguists, and strategists working together.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Alex Chen",
                role: "CEO & Founder",
                img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
              },
              {
                name: "Sarah Miller",
                role: "Head of AI",
                img: "https://images.unsplash.com/photo-1573496359-136d475583dc?auto=format&fit=crop&w=400&q=80",
              },
              {
                name: "James Wilson",
                role: "Lead Engineer",
                img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
              },
              {
                name: "Emily Davis",
                role: "Product Designer",
                img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
              },
            ].map((member, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="h-64 overflow-hidden">
                  <Image
                    src={member.img}
                    alt={member.name}
                    width={500}
                    height={500}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-slate-900">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 text-sm font-medium">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Partners */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-xl font-bold text-slate-900 mb-10">
            Recognized By
          </h3>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            <div className="flex items-center space-x-2 text-slate-400 font-semibold text-xl border border-slate-200 px-6 py-3 rounded-lg">
              <Award className="h-6 w-6 text-yellow-500" />{" "}
              <span>TechCrunch Top 50</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-400 font-semibold text-xl border border-slate-200 px-6 py-3 rounded-lg">
              <Briefcase className="h-6 w-6 text-blue-500" />{" "}
              <span>OpenAI Partner</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-400 font-semibold text-xl border border-slate-200 px-6 py-3 rounded-lg">
              <CheckCircle2 className="h-6 w-6 text-green-500" />{" "}
              <span>ISO 27001 Certified</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
