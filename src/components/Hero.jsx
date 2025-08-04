import React from 'react';
import { Button } from '@/components/ui/button';
import { Camera, Edit, Printer, ArrowRight } from 'lucide-react';
import heroBackground from '../assets/hero-background.jpg';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Your Vision,
            <span className="text-blue-400 block">Professionally Edited</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Transform your memories into masterpieces with our professional editing studio and custom printing services. 
            From photo enhancement to unique personalized gifts.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4">
              Explore Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-gray-900 text-lg px-8 py-4">
              Shop Products
            </Button>
          </div>

          {/* Feature Icons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center text-white">
              <div className="bg-blue-600 p-4 rounded-full mb-4">
                <Camera className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Photo Studio</h3>
              <p className="text-gray-300 text-sm">Professional photography sessions for all occasions</p>
            </div>
            
            <div className="flex flex-col items-center text-white">
              <div className="bg-blue-600 p-4 rounded-full mb-4">
                <Edit className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Editing Services</h3>
              <p className="text-gray-300 text-sm">Expert photo and video editing to bring your vision to life</p>
            </div>
            
            <div className="flex flex-col items-center text-white">
              <div className="bg-blue-600 p-4 rounded-full mb-4">
                <Printer className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Custom Printing</h3>
              <p className="text-gray-300 text-sm">High-quality laser printing and personalized gifts</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

