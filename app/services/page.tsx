import Link from 'next/link';
import { 
  Wrench, 
  Monitor, 
  Wifi, 
  Shield, 
  HardDrive, 
  Printer, 
  Camera, 
  Laptop, 
  Server,
  ArrowRight,
  CheckCircle,
  Clock
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Wrench,
      title: 'Computer Repair',
      description: 'Expert diagnosis and repair of all computer issues',
      features: ['Hardware Diagnostics', 'Software Troubleshooting', 'Virus Removal', 'Data Recovery'],
    },
    {
      icon: Laptop,
      title: 'Laptop Services',
      description: 'Comprehensive laptop repair and maintenance',
      features: ['Screen Replacement', 'Keyboard Repair', 'Battery Replacement', 'Cooling System'],
    },
    {
      icon: HardDrive,
      title: 'Data Recovery',
      description: 'Professional data recovery from damaged drives',
      features: ['Hard Drive Recovery', 'SSD Recovery', 'USB Drive Recovery', 'Deleted File Recovery'],
    },
    {
      icon: Wifi,
      title: 'Network Setup',
      description: 'Complete networking solutions for homes and offices',
      features: ['WiFi Installation', 'Router Configuration', 'Network Security', 'Cable Management'],
    },
    {
      icon: Camera,
      title: 'CCTV Installation',
      description: 'Professional security camera installation and setup',
      features: ['Camera Installation', 'DVR Setup', 'Remote Access', 'Mobile App Config'],
    },
    {
      icon: Printer,
      title: 'Printer Support',
      description: 'Printer installation, repair, and maintenance',
      features: ['Driver Installation', 'Print Head Cleaning', 'Network Printing', 'Cartridge Service'],
    },
    {
      icon: Shield,
      title: 'Antivirus & Security',
      description: 'Complete system security and protection',
      features: ['Antivirus Installation', 'Malware Removal', 'Firewall Setup', 'Security Updates'],
    },
    {
      icon: Server,
      title: 'IT Consultation',
      description: 'Professional IT advice and system planning',
      features: ['System Analysis', 'Upgrade Planning', 'Business Solutions', 'Cost Optimization'],
    },
    {
      icon: Monitor,
      title: 'System Upgrades',
      description: 'Hardware upgrades and system optimization',
      features: ['RAM Upgrades', 'SSD Installation', 'Graphics Cards', 'System Optimization'],
    },
  ];



  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-emerald-500/20 p-8 md:p-12 text-center shadow-2xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Professional IT Services
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From repairs to installations, we provide comprehensive IT services 
            to keep your technology running smoothly and efficiently.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-md rounded-2xl border border-emerald-500/20 p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:bg-white/10"
            >
              {/* Icon and Title */}
              <div className="text-center mb-6">
                <div className="inline-flex p-4 bg-emerald-500/20 rounded-full group-hover:bg-emerald-500/30 transition-all duration-300 group-hover:scale-110 mb-4">
                  <service.icon className="h-8 w-8 text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Features */}
              <div className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <div
                    key={featureIndex}
                    className="flex items-center space-x-2 text-sm text-gray-300"
                  >
                    <CheckCircle className="h-4 w-4 text-emerald-400" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="text-center border-t border-emerald-500/20 pt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Book Service
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>



      {/* Service Process */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-emerald-500/20 p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
            Our Service Process
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Contact Us', description: 'Call, WhatsApp, or visit our store' },
              { step: '2', title: 'Diagnosis', description: 'Free initial assessment of your device' },
              { step: '3', title: 'Quote', description: 'Transparent pricing with no hidden costs' },
              { step: '4', title: 'Service', description: 'Expert repair with quality guarantee' },
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">{process.step}</span>
                </div>
                <h4 className="font-semibold text-white mb-2">{process.title}</h4>
                <p className="text-gray-300 text-sm">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Emergency Service CTA */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-3xl p-8 md:p-12 text-center shadow-2xl">
          <div className="flex items-center justify-center mb-4">
            <Clock className="h-8 w-8 text-white mr-3" />
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Emergency Service Available
            </h2>
          </div>
          <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
            Critical system failure? Need immediate assistance? 
            Our emergency service team is available for urgent IT support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919430688666"
              className="bg-white text-slate-900 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Call Emergency Line
            </a>
            <a
              href="https://wa.me/919430688666"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              WhatsApp Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}