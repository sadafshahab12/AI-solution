"use client"
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const faqData = [
  {
    question: "Do you build custom AI models or use GPT-4?",
    answer: "We do both. For most business use cases, fine-tuning GPT-4 or using RAG (Retrieval Augmented Generation) with GPT-4 provides the best balance of performance and cost. However, for specialized industries with strict data privacy needs, we can deploy open-source models like Llama 3 on your private infrastructure."
  },
  {
    question: "How long does it take to build a chatbot?",
    answer: "A simple FAQ bot can be ready in 1-2 weeks. A fully integrated enterprise agent with CRM connections and custom workflows typically takes 4-8 weeks to develop, test, and deploy."
  },
  {
    question: "Can the chatbot handle multiple languages?",
    answer: "Yes! By leveraging modern LLMs, our chatbots support over 50 languages out of the box, including automatic language detection and translation."
  },
  {
    question: "What happens if the AI doesn't know the answer?",
    answer: "We implement a 'Human Handover' protocol. If the confidence score of the AI's response is low, or if the user explicitly asks for a human, the conversation is seamlessly transferred to your support team via email, Slack, or your ticketing system."
  },
  {
    question: "Is my data secure?",
    answer: "Security is our priority. We use enterprise-grade encryption for data in transit and at rest. We also offer GDPR-compliant deployments and can ensure your data is not used to train public AI models."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-full text-blue-600 mb-4">
          <HelpCircle className="h-6 w-6" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
      </div>
      
      <div className="space-y-4">
        {faqData.map((item, index) => (
          <div 
            key={index} 
            className={`border rounded-xl transition-all duration-300 overflow-hidden ${
              openIndex === index ? 'border-blue-500 shadow-md bg-blue-50/30' : 'border-slate-200 bg-white hover:border-blue-300'
            }`}
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
            >
              <span className={`font-bold text-lg ${openIndex === index ? 'text-blue-700' : 'text-slate-800'}`}>
                {item.question}
              </span>
              {openIndex === index ? (
                <ChevronUp className="h-5 w-5 text-blue-600" />
              ) : (
                <ChevronDown className="h-5 w-5 text-slate-400" />
              )}
            </button>
            <div 
              className={`px-5 text-slate-600 leading-relaxed overflow-hidden transition-all duration-300 ${
                openIndex === index ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              {item.answer}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;