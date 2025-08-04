import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ExternalLink, Play, Camera, Edit, Printer } from 'lucide-react';

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Work', icon: Camera },
    { id: 'photography', name: 'Photography', icon: Camera },
    { id: 'editing', name: 'Photo Editing', icon: Edit },
    { id: 'printing', name: 'Custom Prints', icon: Printer }
  ];

  const portfolioItems = [
    {
      id: 1,
      title: "Wedding Photography Collection",
      category: "photography",
      type: "photo",
      image: "/api/placeholder/400/300",
      description: "Beautiful wedding moments captured with artistic flair",
      client: "Sarah & John",
      year: "2024"
    },
    {
      id: 2,
      title: "Portrait Retouching Series",
      category: "editing",
      type: "before-after",
      image: "/api/placeholder/400/300",
      description: "Professional portrait enhancement and skin retouching",
      client: "Fashion Studio",
      year: "2024"
    },
    {
      id: 3,
      title: "Corporate Event Coverage",
      category: "photography",
      type: "photo",
      image: "/api/placeholder/400/300",
      description: "Complete event documentation for tech conference",
      client: "TechCorp Inc.",
      year: "2024"
    },
    {
      id: 4,
      title: "Custom Mug Collection",
      category: "printing",
      type: "product",
      image: "/api/placeholder/400/300",
      description: "Personalized mugs with family photos and designs",
      client: "Family Collection",
      year: "2024"
    },
    {
      id: 5,
      title: "Product Photography",
      category: "photography",
      type: "photo",
      image: "/api/placeholder/400/300",
      description: "E-commerce product shots with professional lighting",
      client: "Online Store",
      year: "2024"
    },
    {
      id: 6,
      title: "Video Color Grading",
      category: "editing",
      type: "video",
      image: "/api/placeholder/400/300",
      description: "Cinematic color grading for promotional video",
      client: "Marketing Agency",
      year: "2024"
    },
    {
      id: 7,
      title: "Custom T-Shirt Designs",
      category: "printing",
      type: "product",
      image: "/api/placeholder/400/300",
      description: "Unique t-shirt designs for local sports team",
      client: "Sports Club",
      year: "2024"
    },
    {
      id: 8,
      title: "Real Estate Photography",
      category: "photography",
      type: "photo",
      image: "/api/placeholder/400/300",
      description: "Architectural photography for luxury properties",
      client: "Real Estate Agency",
      year: "2024"
    },
    {
      id: 9,
      title: "Photo Restoration Project",
      category: "editing",
      type: "before-after",
      image: "/api/placeholder/400/300",
      description: "Restoration of vintage family photographs",
      client: "Heritage Project",
      year: "2024"
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  const PortfolioCard = ({ item }) => (
    <div className="group relative bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="aspect-[4/3] bg-gray-200 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
          Portfolio Image
        </div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
            <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 mb-4">
              {item.type === 'video' ? (
                <>
                  <Play className="h-5 w-5 mr-2" />
                  Play Video
                </>
              ) : item.type === 'before-after' ? (
                <>
                  <ExternalLink className="h-5 w-5 mr-2" />
                  View Before/After
                </>
              ) : (
                <>
                  <ExternalLink className="h-5 w-5 mr-2" />
                  View Gallery
                </>
              )}
            </Button>
            <p className="text-white text-sm">{item.description}</p>
          </div>
        </div>

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold capitalize">
            {item.category}
          </span>
        </div>

        {/* Type Icon */}
        <div className="absolute top-4 right-4">
          {item.type === 'video' && (
            <div className="bg-black bg-opacity-50 p-2 rounded-full">
              <Play className="h-4 w-4 text-white" />
            </div>
          )}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
        <p className="text-gray-600 mb-4">{item.description}</p>
        
        <div className="flex justify-between items-center text-sm text-gray-500">
          <span>Client: {item.client}</span>
          <span>{item.year}</span>
        </div>
      </div>
    </div>
  );

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Portfolio
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our collection of professional work spanning photography, editing, and custom printing. 
            Each project showcases our commitment to quality and creativity.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                className={`${
                  activeCategory === category.id 
                    ? "bg-blue-600 hover:bg-blue-700" 
                    : "hover:bg-blue-50"
                } flex items-center gap-2`}
              >
                <IconComponent className="h-4 w-4" />
                {category.name}
              </Button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredItems.map((item) => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">250+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">5+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Start Your Project?
          </h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's bring your vision to life with our professional services. 
            Contact us today to discuss your project requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Start Your Project
            </Button>
            <Button size="lg" variant="outline">
              View Full Portfolio
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

