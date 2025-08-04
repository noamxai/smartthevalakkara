import React from 'react';
import { Button } from '@/components/ui/button';
import { Camera, Edit, Printer, Calendar, Quote, Palette } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Camera,
      title: "Photo Studio",
      description: "Professional photography sessions including portraits, events, product photography, and commercial shoots. Our state-of-the-art studio equipment ensures stunning results every time.",
      features: ["Portrait Photography", "Event Coverage", "Product Photography", "Commercial Shoots"],
      price: "Starting from ₹2,999",
      cta: "Book Session"
    },
    {
      icon: Edit,
      title: "Editing Services",
      description: "Expert photo and video editing services to transform your raw footage into polished masterpieces. From basic retouching to advanced compositing and color grading.",
      features: ["Photo Retouching", "Video Editing", "Color Grading", "Compositing"],
      price: "Starting from ₹499",
      cta: "Get Quote"
    },
    {
      icon: Printer,
      title: "Laser Printing",
      description: "High-quality laser printing and engraving services for personalized gifts, promotional materials, and custom products. Precision craftsmanship with attention to detail.",
      features: ["Custom Mugs", "T-Shirt Printing", "Keychains", "Promotional Items"],
      price: "Starting from ₹49",
      cta: "View Products"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Professional Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From capturing perfect moments to creating stunning edits and custom prints, 
            we offer comprehensive creative solutions for all your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <div className="p-8">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <IconComponent className="h-8 w-8 text-blue-600" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="border-t pt-6">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-blue-600">{service.price}</span>
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        {service.cta}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Services */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Additional Services</h3>
            <p className="text-gray-600">Specialized services to meet your unique requirements</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 border rounded-xl hover:shadow-md transition-shadow">
              <Calendar className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h4 className="text-xl font-semibold mb-2">Event Photography</h4>
              <p className="text-gray-600">Weddings, corporate events, and special occasions</p>
            </div>
            
            <div className="text-center p-6 border rounded-xl hover:shadow-md transition-shadow">
              <Quote className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h4 className="text-xl font-semibold mb-2">Custom Quotes</h4>
              <p className="text-gray-600">Personalized pricing for large projects and bulk orders</p>
            </div>
            
            <div className="text-center p-6 border rounded-xl hover:shadow-md transition-shadow">
              <Palette className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h4 className="text-xl font-semibold mb-2">Graphic Design</h4>
              <p className="text-gray-600">Logo design, branding, and marketing materials</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

