import React from 'react';

const AnterionContent = () => {
  const proceduresItems = [
    { name: 'PENTACAM HR', path: '/procedures/pentacam-hr' },
    { name: 'OPD SCAN - III', path: '/procedures/opd-scan-iii' },
    { name: 'IOL MASTER', path: '/procedures/iol-master' },
    { name: 'VERION (IMAGE GUIDED CATARACT SURGERY)', path: '/procedures/verion' },
    { name: 'YAG LASER', path: '/procedures/yag-laser' },
    { name: 'FUNDUS FLUROSCEIN ANGIOGRAPHY', path: '/procedures/fundus-fluroscein-angiography' },
    { name: 'RETINAL LASER', path: '/procedures/retinal-laser' },
    { name: 'ANTERION', path: '/procedures/anterion' },
    { name: 'VISUAL FIELD ANALYSIS', path: '/procedures/visual-field-analysis' },
    { name: 'CORVIS-ST', path: '/procedures/corvis-st' },
    { name: 'ME-CHECK / SBM (DRY EYES)', path: '/procedures/me-check-sbm' },
    { name: 'OCT', path: '/procedures/oct' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div 
        className="h-64 bg-cover bg-center bg-no-repeat relative"
        style={{ 
          backgroundImage: 'url(/images/procedure.jpg)',
          marginTop: '140px',
          backgroundSize: 'cover',
          backgroundPosition: 'center center'
        }}
      />

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Left Sidebar Navigation */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6 sticky top-8">
                <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Procedures
                </h3>
                <ul className="space-y-3">
                  {proceduresItems.map((procedure, index) => (
                    <li key={index}>
                      <a 
                        href={procedure.path} 
                        className={`block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors ${
                          procedure.name === 'ANTERION' ? 'border-b-2 border-blue-600 bg-blue-50 text-blue-600' : 'border-b-2 border-blue-600'
                        }`} 
                        style={{ fontFamily: 'Muli, sans-serif' }}
                      >
                        {procedure.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="space-y-8" style={{ fontFamily: 'Muli, sans-serif' }}>
                
                <h1 className="text-3xl font-bold mb-8" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  ANTERION®
                </h1>

                <div>
                  {/* RIGHT-FLOAT IMAGE LIKE THE SCREENSHOT */}
                  <div className="float-right ml-6 mb-4 w-[220px] md:w-[280px] lg:w-[320px]">
                    <img
                      src="/images/anterion.webp"
                      alt="Anterion Multimodal Imaging Platform"
                      className="w-full h-auto object-contain border border-blue-600 shadow-sm rounded-none"
                    />
                  </div>

                  {/* TEXT THAT WRAPS AROUND THE IMAGE */}
                  <div className="space-y-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                    <p className="text-gray-700 leading-relaxed">
                      Multimodal Imaging Platform Optimized for the Anterior Segment utilizes the power of high-resolution swept-source OCT images to provide the most important anterior segment examinations and measurements in one modular, upgradeable platform.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      The result: A single workflow-efficient solution that brings together corneal topography and tomography, biometry measurements and IOL calculation to transform the day-to-day routines in cataract and refractive surgery as well as cornea and glaucoma diagnostics.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      ANTERION delivers high-quality images and comprehensive measurements while minimizing the time needed to perform multiple anterior segment examinations. The acquisition time is really fast with no need to move the patient. At the same time, visual confirmation of all measurements with high-resolution swept-source OCT images provides diagnostic confidence.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      ANTERION is based on the Imaging App for a high-resolution visualization of the entire anterior segment, and adjusts to various clinical needs featuring optional applications: Cornea App, Cataract App, Imaging App and Metrics App.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      Manage multiple diagnostic images with the flexibility and power of the HEYEX 2 image management and device integration platform.
                    </p>

                    {/* CLEAR FLOAT */}
                    <div className="clear-both" />

                    <p className="text-gray-700 leading-relaxed">
                      Discover ANTERION, the cutting-edge Artificial Intelligence Technology that revolutionizes vision after cataract and refractive surgeries such as LASIK, ICL as well as Corneal Surgery and Glaucoma. Experience excellent visual outcomes and personalized care like never before. Trust in ANTERION for your post-surgery vision needs.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      Welcome to Bhalanetra Eye hospital, a leading super specialty eye hospital in Mumbai, we are dedicated to providing comprehensive and affordable eye care solutions under one roof. With our state-of-the-art facility spanning over 4500 sqft in Santacruz (W), we are committed to providing the best and most affordable eye care under one roof. Bringing clarity to your vision and compassion to your care.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar - Get A Callback Form */}
            <div className="lg:col-span-1">
              <div className="bg-blue-50 rounded-lg p-6 sticky top-8">
                <h3 className="text-xl font-bold mb-4 text-center" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Get A Callback
                </h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Name"
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    style={{ fontFamily: 'Muli, sans-serif' }}
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    style={{ fontFamily: 'Muli, sans-serif' }}
                  />
                  <input
                    type="tel"
                    placeholder="Mobile No"
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    style={{ fontFamily: 'Muli, sans-serif' }}
                  />
                  <textarea
                    placeholder="Message"
                    rows="4"
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 resize-none"
                    style={{ fontFamily: 'Muli, sans-serif' }}
                  ></textarea>
                  <button
                    className="w-full text-white py-2 px-4 rounded font-bold hover:opacity-90 transition-colors"
                    style={{ backgroundColor: '#4169E1', fontFamily: 'Muli, sans-serif' }}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default AnterionContent;