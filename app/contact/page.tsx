"use client"
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, MessageSquare, Calendar as CalendarIcon, Clock } from 'lucide-react';
import ChatWindow from '../components/ChatWindow';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setIsSubmitted(true);
      setFormState({ name: '', email: '', phone: '', message: '' });
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  const contactChatScript = [
      { role: 'bot', text: "Hi there! 👋 I'm the NovaBot assistant." },
      { role: 'bot', text: "I can help schedule a meeting or answer questions about our pricing." },
      { role: 'user', text: "I'd like to book a demo for next Tuesday." },
      { role: 'bot', text: "Great! I have slots available at 10 AM and 2 PM EST. Which works for you?" }
  ] as const;

  return (
    <div className="w-full bg-white pt-20">
      {/* Header */}
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-10 -mt-10 w-64 h-64 rounded-full bg-blue-600/20 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-slate-300 text-xl max-w-2xl mx-auto">{`Let's`} discuss how AI can transform your business. {`We're`} ready to listen.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Info + Chat Demo */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Get in Touch</h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Whether you have a specific project in mind or just want to learn more about our capabilities,{` we're`} here to help.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="bg-blue-100 p-3 rounded-lg w-fit text-blue-600 mb-4">
                    <Mail className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">Email</h3>
                  <p className="text-slate-600 text-sm">hello@novabot.ai</p>
               </div>
               <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="bg-blue-100 p-3 rounded-lg w-fit text-blue-600 mb-4">
                    <Phone className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">Phone</h3>
                  <p className="text-slate-600 text-sm">+1 (555) 123-4567</p>
               </div>
               <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 md:col-span-2 hover:shadow-md transition-shadow">
                  <div className="bg-blue-100 p-3 rounded-lg w-fit text-blue-600 mb-4">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">Office</h3>
                  <p className="text-slate-600 text-sm">123 Innovation Drive, Tech Valley, CA 94043</p>
               </div>
            </div>

            {/* Live Chat Demo Widget */}
            <div className="mt-8">
                <div className="flex items-center mb-4">
                    <MessageSquare className="text-blue-600 h-5 w-5 mr-2" />
                    <h3 className="font-bold text-slate-900">Live Demo: Appointment Booking</h3>
                </div>
                <div className="relative">
                    <div className="absolute -inset-1 bg-linear-to-r from-blue-400 to-cyan-300 rounded-2xl blur opacity-20"></div>
                    <ChatWindow script={[...contactChatScript]} initialDelay={500} className="relative z-10 h-87.5" />
                </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="space-y-12">
            <div className="bg-white p-8 lg:p-10 rounded-3xl shadow-xl border border-slate-100">
                {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-in fade-in duration-500">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="h-10 w-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                    <p className="text-slate-600">Thank you for contacting us. Our team will get back to you within 24 hours.</p>
                    <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 text-blue-600 font-bold hover:underline"
                    >
                    Send another message
                    </button>
                </div>
                ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Send us a message</h2>
                    <p className="text-slate-500 text-sm">Fill out the form below and {`we'll`} get back to you shortly.</p>
                    </div>
                    
                    <div className="space-y-4">
                        <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formState.name}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            placeholder="John Doe"
                        />
                        </div>

                        <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formState.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            placeholder="john@company.com"
                        />
                        </div>

                        <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-1">Phone Number</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formState.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            placeholder="+1 (555) 000-0000"
                        />
                        </div>

                        <div>
                        <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-1">How can we help?</label>
                        <textarea
                            id="message"
                            name="message"
                            required
                            rows={4}
                            value={formState.message}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                            placeholder="Tell us about your project..."
                        />
                        </div>
                    </div>

                    <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-4 rounded-xl flex items-center justify-center transition-all shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5"
                    >
                    Send Message
                    <Send className="ml-2 h-4 w-4" />
                    </button>
                </form>
                )}
            </div>

            {/* Calendar Placeholder */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 text-center relative overflow-hidden group cursor-pointer hover:border-blue-300 transition-colors">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <CalendarIcon className="h-32 w-32" />
                </div>
                <div className="relative z-10">
                    <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                        <CalendarIcon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Schedule a Discovery Call</h3>
                    <p className="text-slate-600 mb-6">Skip the email tag. Choose a time that works for you directly on our calendar.</p>
                    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm inline-flex items-center gap-2 text-slate-500">
                        <Clock className="h-4 w-4" />
                        <span className="font-mono text-sm">Select a Date & Time</span>
                    </div>
                </div>
            </div>
          </div>
        </div>
        
        {/* Map Section */}
        <div className="mt-20">
            <div className="rounded-3xl overflow-hidden shadow-lg h-100px relative bg-slate-200">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.627258327424!2d-122.08424968469227!3d37.42206597982461!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fba02425dad8f%3A0x6c296c66619367e0!2sGoogleplex!5e0!3m2!1sen!2sus!4v1619580430064!5m2!1sen!2sus" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy"
                    title="Office Location"
                ></iframe>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;