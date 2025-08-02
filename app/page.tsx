import Link from 'next/link';
import { Monitor, Laptop, Printer, Camera, Tv, Wrench, Star, ArrowRight, CheckCircle } from 'lucide-react';

export default function Home() {
  const services = [
    { icon: Monitor, title: 'Computer Repair', description: 'Expert repair services for all brands' },
    { icon: Laptop, title: 'Laptop Sales', description: 'Latest models with warranty' },
    { icon: Wrench, title: 'IT Support', description: '24/7 technical assistance' },
  ];

  const categories = [
    { icon: Laptop, title: 'Laptops', count: '50+' },
    { icon: Monitor, title: 'Desktops', count: '30+' },
    { icon: Printer, title: 'Printers', count: '25+' },
    { icon: Camera, title: 'CCTV', count: '40+' },
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      text: 'Excellent service and quality products. Highly recommend Soni Computers!',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      text: 'Quick repairs and honest pricing. Great customer support team.',
      rating: 5,
    },
    {
      name: 'Amit Singh',
      text: 'Best place for computer accessories and reliable service.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-emerald-500/20 p-8 md:p-12 shadow-2xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Your Technology
              <span className="text-emerald-400 block">Partner</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Quality computers, expert repairs, and professional IT services. 
              We provide complete technology solutions for your business and personal needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/sales"
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Explore Products
              </Link>
              <Link
                href="/contact"
                className="bg-white/10 backdrop-blur-md border border-emerald-500/20 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:bg-white/20"
              >
                Get Support
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-emerald-500/20 p-8 md:p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Soni Computers</h2>
              <p className="text-gray-300 max-w-3xl mx-auto">
                With over a decade of experience in the technology industry, we've built our reputation 
                on quality products, expert service, and customer satisfaction.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: CheckCircle, title: '10+ Years Experience', description: 'Serving customers with expertise' },
                { icon: CheckCircle, title: '1000+ Happy Customers', description: 'Trusted by businesses and individuals' },
                { icon: CheckCircle, title: '24/7 Support', description: 'Always here when you need us' },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex p-4 bg-emerald-500/20 rounded-full mb-4">
                    <item.icon className="h-8 w-8 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Services</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              From sales to repairs, we provide comprehensive technology solutions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md rounded-2xl border border-emerald-500/20 p-8 text-center hover:scale-105 transition-all duration-300 hover:shadow-xl"
              >
                <div className="inline-flex p-4 bg-emerald-500/20 rounded-full mb-6">
                  <service.icon className="h-8 w-8 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6">{service.description}</p>
                <Link
                  href="/services"
                  className="inline-flex items-center text-emerald-400 hover:text-emerald-300 font-medium"
                >
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Highlights */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Product Categories</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Explore our wide range of quality technology products
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                href="/sales"
                className="bg-white/5 backdrop-blur-md rounded-2xl border border-emerald-500/20 p-6 text-center hover:scale-105 transition-all duration-300 hover:shadow-xl group"
              >
                <div className="inline-flex p-4 bg-emerald-500/20 rounded-full mb-4 group-hover:bg-emerald-500/30 transition-colors">
                  <category.icon className="h-8 w-8 text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{category.title}</h3>
                <p className="text-emerald-400 font-medium">{category.count} Models</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* We Deal In Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">We Deal In</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              We are authorized partners and resellers for the following brands
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-center">
            {/* Brand logos and names */}
            {[
              { name: 'HP', logo: '/brand/hp.jpg' },
              { name: 'Dell', logo: '/brand/Dell.jpg' },
              { name: 'Lenovo', logo: '/brand/lenovo.webp' },
              { name: 'Acer', logo: '/brand/acer.webp' },
              { name: 'Asus', logo: '/brand/asus.webp' },
              { name: 'Intel', logo: '/brand/intel.webp' },
              { name: 'AMD', logo: '/brand/amd.webp' },
              { name: 'Epson', logo: '/brand/epson.jpg' },
              { name: 'Brother', logo: '/brand/brother.webp' },
              { name: 'Canon', logo: '/brand/canon.jpg' },
              { name: 'Intex', logo: '/brand/intex.png' },
              { name: 'Prodot', logo: '/brand/prodot.png' },
              { name: 'Fingers', logo: '/brand/fingers.png' },
            ].map((brand, idx) => (
              <div 
                key={idx} 
                className="flex flex-col items-center justify-center group cursor-pointer animate-fade-in-up"
                style={{
                  animationDelay: `${idx * 100}ms`
                }}
              >
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 shadow-lg flex items-center justify-center mb-3 transition-all duration-500 group-hover:scale-110 group-hover:bg-white/20 group-hover:shadow-2xl border border-emerald-500/20 group-hover:border-emerald-400/40" 
                     style={{ height: 80, width: 120 }}>
                  <img 
                    src={brand.logo} 
                    alt={brand.name + ' logo'} 
                    className="max-h-12 max-w-full object-contain transition-all duration-500 group-hover:scale-110" 
                    style={{ maxHeight: 48 }} 
                  />
                </div>
                <span className="text-white text-sm font-medium text-center transition-all duration-300 group-hover:text-emerald-400 group-hover:scale-105">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Customers Say</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md rounded-2xl border border-emerald-500/20 p-8 hover:scale-105 transition-all duration-300"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-emerald-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
                <div className="font-semibold text-white">- {testimonial.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-3xl p-8 md:p-12 text-center shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Upgrade Your Technology?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Get expert advice, quality products, and professional service. 
              Contact us today for all your technology needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-slate-900 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Contact Us Now
              </Link>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}