import React from 'react';

const Services: React.FC = () => {
  const services = [
    {
      id: 1,
      title: "Feasibility",
      description: "We can help you analyze what you can do for your land.",
      features: ["Custom Design", "Energy Efficient", "Premium Finishes", "Project Management"],
      image: "/images/1.png",
      category: "New Build"
    },
    {
      id: 2,
      title: "Process",
      description: "We will walk you through the process from plan to your home.",
      features: ["Open Plan Living", "Premium Materials", "Custom Lighting", "Smart Home Integration"],
      image: "/images/2.png",
      category: "Interior Design"
    },
    {
      id: 3,
      title: "Tendering",
      description: "Give us the plan, we can help to build from tendering.",
      features: ["Heritage Compliant", "Modern Comfort", "Period Details", "Seamless Integration"],
      image: "/images/3.png",
      category: "Extension"
    },
    {
      id: 4,
      title: "Building Design & Approval",
      description: "We understand the process of building a home, and with our expertise and relationships in the industry, we can help you through every step.",
      features: ["Timeline Management", "Budget Control", "Quality Assurance", "Regular Updates"],
      image: "/images/4.png",
      category: "Project Management"
    },
    {
      id: 5,
      title: "Interior Design",
      description: "Trust us, interior design can't be rushed. The right pieces will take your home to the next level.",
      features: ["Solar Panels", "Rainwater Harvesting", "Energy Efficient", "Sustainable Materials"],
      image: "/images/5.png",
      category: "Eco-Friendly"
    },
    {
      id: 6,
      title: "Construction & Renovation",
      description: "Let us help you bring your vision to life. We’re here to make it happen.",
      features: ["Kitchen Renovations", "Bathroom Upgrades", "Living Space Design", "Premium Fixtures"],
      image: "/images/6.png",
      category: "Renovation"
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive residential construction services from new builds to renovations and project management
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-sky-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {service.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {service.features.map((feature, index) => (
                    <span 
                      key={index}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <button className="w-full bg-sky-500 text-white py-2 px-4 rounded-lg hover:bg-sky-600 transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Us Section */}
        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose Shell Projects?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We're committed to delivering exceptional quality and service on every project
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Quality Assurance</h3>
              <p className="text-gray-600">Premium materials and expert craftsmanship on every project</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">On-Time Delivery</h3>
              <p className="text-gray-600">Strict timeline management to ensure your project is completed on schedule</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Budget Control</h3>
              <p className="text-gray-600">Transparent pricing and strict budget management throughout your project</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Expert Team</h3>
              <p className="text-gray-600">Experienced professionals dedicated to bringing your vision to life</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-gray-600 mb-6">
            Let's discuss your requirements and how we can help bring your vision to life
          </p>
          <button className="bg-sky-500 text-white px-8 py-3 rounded-lg hover:bg-sky-600 transition-colors font-semibold">
            Get Free Consultation
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;
