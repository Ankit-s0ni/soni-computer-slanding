'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91 94306 88666', '+91 85214 31950'],
      action: 'tel:+919430688666',
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@sonicomputers.com', 'support@sonicomputers.com'],
      action: 'mailto:info@sonicomputers.com',
    },
    {
      icon: MapPin,
      title: 'Address',
      details: ['Near- Mukhtarkhana, M.G. Road', 'Narkatiaganj, West Champaran, Bihar, India - 845455'],
      action: '#',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Mon - Sat: 9:00 AM - 8:00 PM', 'Sunday: 10:00 AM - 6:00 PM'],
      action: '#',
    },
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-emerald-500/20 p-8 md:p-12 text-center shadow-2xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to upgrade your technology or need expert support? 
            Contact us today and let our team help you find the perfect solution.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-emerald-500/20 p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-6">Send Us a Message</h2>
            
            {isSubmitted ? (
              <div className="text-center py-8">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Message Sent!</h3>
                <p className="text-gray-300">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-emerald-500/20 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all duration-300 text-white placeholder-gray-400"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-emerald-500/20 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all duration-300 text-white placeholder-gray-400"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-emerald-500/20 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all duration-300 text-white placeholder-gray-400"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">
                      Service Needed
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-emerald-500/20 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all duration-300 text-white"
                    >
                      <option value="">Select a service</option>
                      <option value="laptop-sales">Laptop Sales</option>
                      <option value="desktop-sales">Desktop Sales</option>
                      <option value="repair">Computer Repair</option>
                      <option value="networking">Network Setup</option>
                      <option value="cctv">CCTV Installation</option>
                      <option value="consultation">IT Consultation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-emerald-500/20 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all duration-300 resize-none text-white placeholder-gray-400"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-md rounded-2xl border border-emerald-500/20 p-6 hover:scale-105 transition-all duration-300 hover:shadow-xl"
                >
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-emerald-500/20 rounded-full mr-4">
                      <info.icon className="h-6 w-6 text-emerald-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{info.title}</h3>
                  </div>
                  <div className="space-y-1">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-gray-300 text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                  {info.action !== '#' && (
                    <a
                      href={info.action}
                      className="inline-block mt-3 text-emerald-400 hover:text-emerald-300 font-medium text-sm"
                    >
                      {info.title === 'Phone' ? 'Call Now' : 'Send Email'}
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Google Maps */}
            <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-emerald-500/20 p-6 shadow-xl">
              <h3 className="text-lg font-semibold text-white mb-4">Find Us</h3>
              <div className="aspect-video rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3551.4826678543654!2d84.46388007523157!3d27.109603376530274!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39949d1da53cbf19%3A0x60cadc48ec1cc675!2sSONI%20COMPUTER!5e0!3m2!1sen!2sin!4v1754141344373!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Soni Computers Location"
                />
              </div>
              <p className="text-gray-300 text-sm mt-3">
                Visit our store for hands-on experience with our products and face-to-face consultation.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-emerald-500/20 p-6 shadow-xl">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <a
                  href="https://wa.me/919430688666"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center p-3 bg-green-400/20 rounded-lg hover:bg-green-400/30 transition-all duration-300 hover:scale-105"
                >
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">WA</span>
                  </div>
                  <div>
                    <p className="font-medium text-white">WhatsApp Chat</p>
                    <p className="text-gray-300 text-sm">Quick responses guaranteed</p>
                  </div>
                </a>
                
                <a
                  href="tel:+919430688666"
                  className="flex items-center p-3 bg-blue-400/20 rounded-lg hover:bg-blue-400/30 transition-all duration-300 hover:scale-105"
                >
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-white">Call Directly</p>
                    <p className="text-gray-300 text-sm">Speak with our experts</p>
                  </div>
                </a>

                <a
                  href="tel:+919102494985"
                  className="flex items-center p-3 bg-orange-400/20 rounded-lg hover:bg-orange-400/30 transition-all duration-300 hover:scale-105"
                >
                  <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-white">Service Support</p>
                    <p className="text-gray-300 text-sm">+91 91024 94985</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto mt-16">
        <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-emerald-500/20 p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
            Frequently Asked Questions
          </h3>
          <div className="space-y-6">
            {[
              {
                question: 'What are your response times for service calls?',
                answer: 'We typically respond to service calls within 2-4 hours during business hours and offer same-day service for most repairs.',
              },
              {
                question: 'Do you provide warranty on repairs?',
                answer: 'Yes, we provide a 3-month warranty on all repairs and a 1-year warranty on new parts installed.',
              },
              {
                question: 'Can you help with data recovery?',
                answer: 'Absolutely! We offer professional data recovery services for all types of storage devices with a high success rate.',
              },
              {
                question: 'Do you offer on-site services?',
                answer: 'Yes, we provide on-site services for businesses and homes within our service area for an additional fee.',
              },
            ].map((faq, index) => (
              <div key={index} className="border-b border-emerald-500/20 pb-4">
                <h4 className="font-semibold text-white mb-2">{faq.question}</h4>
                <p className="text-gray-300 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}