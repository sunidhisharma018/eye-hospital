

import React from 'react';
import { Link } from 'react-router-dom';

const ServicesPage = () => {
  return (
    <div>
      <div 
        className="h-64 bg-cover bg-center bg-no-repeat relative"
        style={{ 
          backgroundImage: 'url(/images/services.webp)',
          marginTop: '140px',
          backgroundSize: 'cover',
          backgroundPosition: 'center center'
        }}
      >
      </div>
      
      {/* Services Content */}
      <section className="py-16 bg-gray-100 relative overflow-hidden">
        {/* Left side decorative pattern */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-200 to-transparent opacity-30">
          <div className="h-full flex flex-col justify-center items-center space-y-8">
            <div className="w-16 h-16 border-4 rounded-full opacity-50" style={{ borderColor: '#4169E1' }}></div>
            <div className="w-8 h-32 rounded-full opacity-30" style={{ backgroundColor: '#4169E1' }}></div>
            <div className="w-12 h-12 bg-gray-400 rounded-full opacity-40"></div>
            <div className="w-6 h-24 rounded-full opacity-25" style={{ backgroundColor: '#4169E1' }}></div>
          </div>
        </div>
        
        {/* Right side decorative pattern */}
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-200 to-transparent opacity-30">
          <div className="h-full flex flex-col justify-center items-center space-y-8">
            <div className="w-12 h-12 bg-gray-400 rounded-full opacity-40"></div>
            <div className="w-6 h-24 rounded-full opacity-25" style={{ backgroundColor: '#4169E1' }}></div>
            <div className="w-16 h-16 border-4 rounded-full opacity-50" style={{ borderColor: '#4169E1' }}></div>
            <div className="w-8 h-32 rounded-full opacity-30" style={{ backgroundColor: '#4169E1' }}></div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
              OUR SERVICES
            </h1>
          </div>
          
          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* LASIK */}
            <Link to="/services/lasik" className="text-center">
              <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                <img 
                  src="/images/lasik.jpg" 
                  alt="LASIK" 
                  className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  LASIK
                </h3>
              </div>
            </Link>
            
            {/* CATARACT CLINIC */}
            <Link to="/services/cataract-clinic" className="text-center">
              <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                <img 
                  src="/images/cataract.jpg" 
                  alt="Cataract Clinic" 
                  className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  CATARACT CLINIC
                </h3>
              </div>
            </Link>

            {/* CORNEA CLINIC - Updated to link to DSAEK page */}
            <Link to="/services/cornea-dsaek" className="text-center">
              <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                <img 
                  src="/images/cornea.jpg" 
                  alt="Cornea DSAEK" 
                  className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  CORNEA CLINIC
                </h3>
              </div>
            </Link>

            {/* ICL */}
            <Link to="/services/icl" className="text-center">
              <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                <img 
                  src="/images/refractive-surgery.jpg" 
                  alt="ICL" 
                  className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  ICL
                </h3>
              </div>
            </Link>

            {/* SQUINT AND PAEDIATRIC */}
            <Link to="/services/squint-and-paediatric" className="text-center">
              <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                <img 
                  src="/images/squint.jpg" 
                  alt="Squint and Paediatric" 
                  className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  SQUINT AND PAEDIATRIC
                </h3>
              </div>
            </Link>

            {/* GLAUCOMA CLINIC */}
            <Link to="/services/glaucoma-clinic" className="text-center">
              <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                <img 
                  src="/images/glaucoma.jpg" 
                  alt="Glaucoma Clinic" 
                  className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  GLAUCOMA CLINIC
                </h3>
              </div>
            </Link>

            {/* RETINA CLINIC */}
            <Link to="/services/retina-clinic" className="text-center">
              <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                <img 
                  src="/images/retina.jpg" 
                  alt="Retina Services" 
                  className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  RETINA CLINIC
                </h3>
              </div>
            </Link>

            {/* KERATOCONUS CLINIC */}
            <Link to="/services/keratoconus-clinic" className="text-center">
              <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                <img 
                  src="/images/keratoconus.jpg" 
                  alt="Keratoconus Treatment" 
                  className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  KERATOCONUS CLINIC
                </h3>
              </div>
            </Link>

            {/* OCULOPLASTY CLINIC */}
            <Link to="/services/oculoplasty-clinic" className="text-center">
              <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                <img 
                  src="/images/ocuplasty.jpg" 
                  alt="Oculoplasty" 
                  className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  OCULOPLASTY CLINIC
                </h3>
              </div>
            </Link>

            
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;