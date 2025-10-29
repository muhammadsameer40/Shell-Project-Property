import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section - Terren Style */}
      <div className="relative min-h-screen flex items-center bg-cover bg-center" style={{ backgroundImage: 'url("/images/1.png")' }}>
        {/* Light Overlay */}
        <div className="absolute inset-0 bg-gray-900/40"></div>
        
        {/* Navigation Bar */}
        <div className="absolute top-0 left-0 right-0 z-10">
          <div className="container mx-auto px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="text-white text-2xl font-light">Shell Projects™</div>
              <div className="hidden md:flex items-center space-x-8 text-white">
                <a href="#" className="hover:text-gray-300 transition-colors">Home</a>
                <a href="#" className="hover:text-gray-300 transition-colors">About</a>
                <a href="#" className="hover:text-gray-300 transition-colors">Projects</a>
                <a href="#" className="hover:text-gray-300 transition-colors">Services</a>
                <a href="#" className="hover:text-gray-300 transition-colors">Contact</a>
              </div>
              <Link 
                to="/book-call" 
                className="bg-white text-gray-900 px-6 py-2 text-sm font-medium hover:bg-gray-100 transition-colors"
              >
                BOOK AN APPOINTMENT
              </Link>
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="relative z-10 container mx-auto px-8">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-light text-white mb-6 leading-tight">
              Limited edition, architecturally designed home plans.
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed max-w-3xl">
              The only luxury new house designs that are fully customised to your site and specifications and ready to be tendered within weeks.
            </p>
            
            <div className="mt-12 flex flex-col sm:flex-row gap-6">
              <Link 
                to="/projects" 
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 hover:bg-gray-100 transition-all duration-300 font-medium text-lg"
              >
                View Our Collection
                <svg className="w-5 h-5 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link 
                to="/book-call" 
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-gray-900 transition-all duration-300 font-medium text-lg"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Projects - Clean Grid */}
      <div className="py-32 bg-gray-50">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20">
            <div className="text-gray-500 text-sm font-light tracking-wider uppercase mb-4">
              Our Portfolio
            </div>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-8 leading-tight">
              Featured
              <span className="block text-gray-400">Projects</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
              A collection of our finest work, showcasing the perfect blend of 
              architectural innovation and timeless design.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            <div className="group">
              <div className="relative overflow-hidden bg-white">
                <img 
                  src="/images/7.png.png" 
                  alt="Contemporary Villa" 
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="p-8">
                  <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">Modern Design</div>
                  <h3 className="text-xl font-light text-gray-900 mb-3">Contemporary Villa</h3>
                  <p className="text-gray-600 font-light mb-4">Sleek lines meet sophisticated comfort in this architectural marvel</p>
                  <div className="text-sm text-gray-500">
                    4,500 sq ft • 5 Bedrooms • 2024
                  </div>
                </div>
              </div>
            </div>
            
            <div className="group">
              <div className="relative overflow-hidden bg-white">
                <img 
                  src="/images/8.png.png" 
                  alt="Grand Residence" 
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="p-8">
                  <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">Luxury Estate</div>
                  <h3 className="text-xl font-light text-gray-900 mb-3">Grand Residence</h3>
                  <p className="text-gray-600 font-light mb-4">Where opulence meets architectural brilliance</p>
                  <div className="text-sm text-gray-500">
                    6,200 sq ft • 6 Bedrooms • 2024
                  </div>
                </div>
              </div>
            </div>
            
            <div className="group">
              <div className="relative overflow-hidden bg-white">
                <img 
                  src="/images/9.png.png" 
                  alt="Eco Villa" 
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="p-8">
                  <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">Sustainable</div>
                  <h3 className="text-xl font-light text-gray-900 mb-3">Eco Villa</h3>
                  <p className="text-gray-600 font-light mb-4">Sky blue living redefined with cutting-edge technology</p>
                  <div className="text-sm text-gray-500">
                    3,800 sq ft • 4 Bedrooms • 2024
                  </div>
                </div>
              </div>
            </div>
            
            <div className="group">
              <div className="relative overflow-hidden bg-white">
                <img 
                  src="/images/10.png.jpg" 
                  alt="Dream Home" 
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="p-8">
                  <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">Custom Design</div>
                  <h3 className="text-xl font-light text-gray-900 mb-3">Dream Home</h3>
                  <p className="text-gray-600 font-light mb-4">Tailored to perfection for your unique lifestyle</p>
                  <div className="text-sm text-gray-500">
                    5,100 sq ft • 5 Bedrooms • 2024
                  </div>
                </div>
              </div>
            </div>
            
            <div className="group">
              <div className="relative overflow-hidden bg-white">
                <img 
                  src="/images/11.png.png" 
                  alt="Luxury Manor" 
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="p-8">
                  <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">Premium</div>
                  <h3 className="text-xl font-light text-gray-900 mb-3">Luxury Manor</h3>
                  <p className="text-gray-600 font-light mb-4">Exclusive living at its absolute finest</p>
                  <div className="text-sm text-gray-500">
                    7,500 sq ft • 7 Bedrooms • 2024
                  </div>
                </div>
              </div>
            </div>
            
            <div className="group">
              <div className="relative overflow-hidden bg-white">
                <img 
                  src="/images/12.jpeg.jpeg" 
                  alt="Architectural Icon" 
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="p-8">
                  <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">Award Winner</div>
                  <h3 className="text-xl font-light text-gray-900 mb-3">Architectural Icon</h3>
                  <p className="text-gray-600 font-light mb-4">Where art and architecture become one</p>
                  <div className="text-sm text-gray-500">
                    4,800 sq ft • 5 Bedrooms • 2024
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-16">
            <Link 
              to="/projects" 
              className="inline-flex items-center justify-center px-12 py-4 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-500 font-light tracking-wide text-lg"
            >
              View All Projects
              <svg className="w-4 h-4 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* About Section - Clean & Minimal */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              {/* Image */}
              <div className="relative">
                <img 
                  src="/images/modern-house-dusk.png" 
                  alt="Modern residential home at dusk" 
                  className="w-full h-auto"
                />
              </div>
              
              {/* Content */}
              <div>
                <div className="text-gray-500 text-sm font-light tracking-wider uppercase mb-4">
                  About Us
                </div>
                <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-8 leading-tight">
                  Crafting
                  <span className="block text-gray-400">Excellence</span>
                </h2>
                <div className="space-y-6 text-gray-600 leading-relaxed text-lg font-light">
                  <p>
                    At Shell Projects Pty Ltd, we are more than just a construction company - we're architects of dreams. 
                    Specializing in new home construction, we lay the foundation for families to build lasting memories.
                  </p>
                  <p>
                    From the first brick to the final touch, our team ensures that every home is a testament to quality, 
                    innovation, and sophistication. We breathe life into existing spaces through our top-tier renovation services.
                  </p>
                  <p>
                    Our in-house design team combines aesthetic appeal with functionality, ensuring that every space is both 
                    beautiful and practical. We understand that every homeowner is unique, and our designs reflect that individuality.
                  </p>
                </div>
                
                <div className="mt-12 p-8 bg-gray-50">
                  <p className="text-gray-900 text-lg font-light italic">
                    "Entrust your dreams with Shell Projects – where visions come to life, foundations are strong, 
                    and homes echo with the laughter and love of the families within."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section - Minimal */}
      <div className="py-32 bg-gray-900 text-white">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20">
            <div className="text-gray-400 text-sm font-light tracking-wider uppercase mb-4">
              Our Numbers
            </div>
            <h2 className="text-4xl md:text-5xl font-light mb-8 leading-tight">
              The Numbers
              <span className="block text-gray-300">Speak</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
              Our commitment to excellence is reflected in every statistic, every project, and every satisfied client
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-5xl font-light mb-4">15+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Years of Excellence</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-light mb-4">200+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Homes Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-light mb-4">100%</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-light mb-4">24/7</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Support Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section - Clean & Elegant */}
      <div className="py-32 bg-white">
        <div className="container mx-auto px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="text-gray-500 text-sm font-light tracking-wider uppercase mb-4">
              Ready to Start?
            </div>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-8 leading-tight">
              Let's Create
              <span className="block text-gray-400">Something Extraordinary</span>
            </h2>
            <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
              Your dream home awaits. Let's discuss your vision and transform it into a reality that exceeds 
              your wildest expectations.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-8">
              <Link 
                to="/contact" 
                className="inline-flex items-center justify-center px-12 py-4 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-500 font-light tracking-wide text-lg"
              >
                Start Your Project
                <svg className="w-4 h-4 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link 
                to="/book-call" 
                className="inline-flex items-center justify-center px-12 py-4 text-gray-600 hover:text-gray-900 transition-all duration-500 font-light tracking-wide text-lg"
              >
                Free Consultation
                <svg className="w-4 h-4 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
