import Link from 'next/link';
import { Laptop, Monitor, Printer, Camera, Tv, ArrowRight, Zap, Cpu } from 'lucide-react';

export default function Sales() {
  const categories = [
    {
      icon: Laptop,
      title: 'Laptops',
      tagline: 'Portable Power & Performance',
      description: 'Gaming, business, and everyday laptops from top brands',
      features: ['Latest Processors', 'Extended Warranty', 'Free Setup'],
    },
    {
      icon: Zap,
      title: 'Gaming Laptops',
      tagline: 'Ultimate Gaming Experience',
      description: 'High-performance gaming laptops with dedicated graphics',
      features: ['RTX Graphics', 'High Refresh Rate', 'RGB Backlit'],
    },
    {
      icon: Monitor,
      title: 'Monitors',
      tagline: 'Crystal Clear Display',
      description: 'Gaming, professional, and entertainment monitors',
      features: ['4K Resolution', 'High Refresh Rate', 'Curved Options'],
    },
    {
      icon: Cpu,
      title: 'Custom PC',
      tagline: 'Built to Your Specs',
      description: 'Custom-built desktops tailored to your requirements',
      features: ['Custom Builds', 'Gaming Setups', 'Workstations'],
    },
    {
      icon: Monitor,
      title: 'Desktops',
      tagline: 'Ready-to-Use Solutions',
      description: 'Pre-built desktops for work and gaming',
      features: ['Ready to Use', 'Gaming Setups', 'Office Solutions'],
    },
    {
      icon: Printer,
      title: 'Printers',
      tagline: 'Print with Precision',
      description: 'Inkjet, laser, and multifunction printers',
      features: ['All-in-One', 'Wireless Printing', 'Cost Effective'],
    },
    {
      icon: Camera,
      title: 'CCTV Cameras',
      tagline: 'Complete Security Solutions',
      description: 'IP cameras, DVRs, and complete surveillance systems',
      features: ['4K Resolution', 'Night Vision', 'Remote Access'],
    },
    {
      icon: Tv,
      title: 'Smart TVs',
      tagline: 'Entertainment Redefined',
      description: 'LED, OLED, and smart TVs with latest technology',
      features: ['4K & 8K', 'Smart Features', 'Multiple Sizes'],
    },
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-emerald-500/20 p-8 md:p-12 text-center shadow-2xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Product Categories
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our comprehensive range of technology products. 
            Each category features quality brands with competitive pricing and expert support.
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-md rounded-2xl border border-emerald-500/20 p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:bg-white/10"
            >
              {/* Icon */}
              <div className="text-center mb-6">
                <div className="inline-flex p-6 bg-emerald-500/20 rounded-full group-hover:bg-emerald-500/30 transition-all duration-300 group-hover:scale-110">
                  <category.icon className="h-12 w-12 text-emerald-400" />
                </div>
              </div>

              {/* Content */}
              <div className="text-center">
                <h2 className="text-2xl font-bold text-white mb-2">
                  {category.title}
                </h2>
                <p className="text-emerald-400 font-semibold mb-4">
                  {category.tagline}
                </p>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {category.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-8">
                  {category.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-center justify-center space-x-2 text-sm text-gray-300"
                    >
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <Link
                  href="/contact"
                  className="inline-flex items-center bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Get Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="max-w-4xl mx-auto mt-16">
        <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-3xl p-8 md:p-12 text-center shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Need Help Choosing?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Our expert team is here to help you find the perfect technology solution 
            for your specific needs and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-slate-900 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Schedule Consultation
            </Link>
            <a
              href="https://wa.me/919430688666"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="max-w-7xl mx-auto mt-16">
        <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-emerald-500/20 p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
            Why Choose Soni Computers?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Authentic Products', description: 'Only genuine products from authorized dealers' },
              { title: 'Competitive Pricing', description: 'Best prices in the market with flexible payment options' },
              { title: 'Expert Support', description: 'Technical guidance from experienced professionals' },
              { title: 'After-Sales Service', description: 'Comprehensive warranty and maintenance support' },
            ].map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-emerald-400 font-bold text-lg">{index + 1}</span>
                </div>
                <h4 className="font-semibold text-white mb-2">{benefit.title}</h4>
                <p className="text-gray-300 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}