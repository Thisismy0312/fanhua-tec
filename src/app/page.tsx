"use client";

import Image from "next/image";
import { ArrowRight, Brain, Cpu, Globe, Zap, Shield, BarChart3, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-[#1A1A1A]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <span className="text-xl font-bold tracking-wider text-white">FANHUA TEC</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#home" className="hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</a>
              <a href="#solutions" className="hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Solutions</a>
              <a href="#technology" className="hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Technology</a>
              <a href="#about" className="hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">About</a>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
                Contact Us
              </button>
            </div>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-gray-300">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-[#1A1A1A] border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-white/5">Home</a>
            <a href="#solutions" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-white/5">Solutions</a>
            <a href="#technology" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-white/5">Technology</a>
            <a href="#about" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-white/5">About</a>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 opacity-20" 
        style={{
          backgroundImage: `linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>
      
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 pb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-gray-400">
            Shaping the Future<br />of Intelligence
          </h1>
          <p className="mt-4 text-xl text-gray-400 max-w-3xl mx-auto mb-10">
            Fanhua Tec pioneers advanced AI solutions that transform data into actionable insights, driving innovation across industries.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 group">
              Explore Solutions
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button className="border border-white/20 hover:bg-white/10 px-8 py-3 rounded-full font-semibold transition-colors">
              View Technology
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all group"
  >
    <div className="w-12 h-12 rounded-lg bg-blue-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
      <Icon className="text-blue-400" size={24} />
    </div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "Cognitive Computing",
      description: "Advanced neural networks that mimic human thought processes to solve complex problems."
    },
    {
      icon: Zap,
      title: "Real-time Processing",
      description: "Lightning-fast data analysis capabilities delivering insights the moment they occur."
    },
    {
      icon: Shield,
      title: "Secure AI Core",
      description: "Enterprise-grade security protocols ensuring your data remains protected and private."
    },
    {
      icon: BarChart3,
      title: "Predictive Analytics",
      description: "Forecast trends and behaviors with high-precision machine learning models."
    },
    {
      icon: Globe,
      title: "Global Scalability",
      description: "Infrastructure designed to scale effortlessly across borders and time zones."
    },
    {
      icon: Cpu,
      title: "Edge Computing",
      description: "Powerful AI processing at the edge, reducing latency and bandwidth usage."
    }
  ];

  return (
    <section id="solutions" className="py-24 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Technologies</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Our proprietary stack drives the next generation of intelligent applications.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <FeatureCard key={i} {...f} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
       <div className="absolute inset-0 bg-blue-900/5 skew-y-3 transform origin-top-left -z-10"></div>
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="grid md:grid-cols-2 gap-12 items-center">
           <div>
             <h2 className="text-3xl md:text-4xl font-bold mb-6">About Fanhua Tec</h2>
             <p className="text-gray-400 mb-6 leading-relaxed">
               Founded with a vision to bridge the gap between theoretical AI and practical application, Fanhua Technology Co., Ltd. stands at the forefront of the digital revolution.
             </p>
             <p className="text-gray-400 mb-8 leading-relaxed">
               Our team of world-class engineers and data scientists works tirelessly to develop systems that not only understand the world but help shape it for the better.
             </p>
             <div className="grid grid-cols-2 gap-6">
               <div>
                 <h4 className="text-4xl font-bold text-blue-500">500+</h4>
                 <p className="text-sm text-gray-500 mt-1">Enterprise Clients</p>
               </div>
               <div>
                 <h4 className="text-4xl font-bold text-blue-500">98%</h4>
                 <p className="text-sm text-gray-500 mt-1">Accuracy Rate</p>
               </div>
             </div>
           </div>
           <div className="relative h-[400px] rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/5 to-transparent flex items-center justify-center">
              {/* Abstract Visual Representation */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20"></div>
              <div className="text-center z-10 p-8">
                <div className="w-24 h-24 bg-white/10 rounded-full mx-auto mb-4 flex items-center justify-center backdrop-blur-sm border border-white/20">
                  <span className="text-3xl font-bold">FT</span>
                </div>
                <h3 className="text-xl font-semibold">Innovation Hub</h3>
                <p className="text-sm text-gray-400 mt-2">Shenzhen • Beijing • San Francisco</p>
              </div>
           </div>
         </div>
       </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold tracking-wider text-white mb-4 block">FANHUA TEC</span>
            <p className="text-gray-500 max-w-sm">
              Empowering businesses with next-generation artificial intelligence solutions.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">GitHub</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} Fanhua Technology Co., Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#1A1A1A] text-white selection:bg-blue-500/30">
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Footer />
    </main>
  );
}
