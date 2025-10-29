import React from 'react';

const Projects: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: "Modern Family Home",
      description: "A stunning 4-bedroom family home with open plan living, featuring premium finishes and energy-efficient design.",
      features: ["4 Bedrooms", "2.5 Bathrooms", "Double Garage", "Open Plan Living"],
      image: "/images/rs=w_600,h_300,cg_true.png",
      category: "New Build"
    },
    {
      id: 2,
      title: "Luxury Kitchen Renovation",
      description: "Complete kitchen transformation with custom cabinetry, stone benchtops, and premium appliances.",
      features: ["Custom Cabinetry", "Stone Benchtops", "Premium Appliances", "LED Lighting"],
      image: "/images/rs=w_600,h_600,cg_true.png",
      category: "New Build"
    },
    {
      id: 3,
      title: "Contemporary Townhouse",
      description: "Modern 3-bedroom townhouse with rooftop terrace, perfect for urban living with style.",
      features: ["3 Bedrooms", "2 Bathrooms", "Rooftop Terrace", "Smart Home Features"],
      image: "/images/rs=w_984,h_1476.png",
      category: "New Build"
    },
    {
      id: 4,
      title: "Heritage Home Extension",
      description: "Sensitive extension to a heritage home, blending modern comfort with period charm.",
      features: ["Heritage Compliant", "Modern Extension", "Period Details", "Contemporary Interior"],
      image: "/images/rs=w_600,h_300,cg_true.png",
      category: "New Build"
    },
    {
      id: 5,
      title: "Eco-Friendly Home",
      description: "Sustainable home design with solar panels, rainwater harvesting, and energy-efficient systems.",
      features: ["Solar Panels", "Rainwater Harvesting", "Energy Efficient", "Sustainable Materials"],
      image: "/images/rs=w_600,h_600,cg_true.png",
      category: "New Build"
    },
    {
      id: 6,
      title: "Bathroom Renovation",
      description: "Luxury bathroom renovation with freestanding bath, walk-in shower, and premium fixtures.",
      features: ["Freestanding Bath", "Walk-in Shower", "Premium Fixtures", "Heated Flooring"],
      image: "/images/rs=w_984,h_1476.png",
      category: "New Build"
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Our Projects
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our portfolio of quality residential projects, from new builds to renovations
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-sky-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.features.map((feature, index) => (
                    <span 
                      key={index}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <button className="w-full bg-sky-500 text-white py-2 px-4 rounded-lg hover:bg-sky-600 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-gray-600 mb-6">
            Let's discuss your dream home and how we can bring it to life
          </p>
          <button className="bg-sky-500 text-white px-8 py-3 rounded-lg hover:bg-sky-600 transition-colors font-semibold">
            Get Free Consultation
          </button>
        </div>
      </div>
    </div>
  );
};

export default Projects;
