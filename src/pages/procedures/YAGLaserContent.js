import React from 'react';

const YAGLaserContent = () => {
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
                          procedure.name === 'YAG LASER' ? 'border-b-2 border-blue-600 bg-blue-50 text-blue-600' : 'border-b-2 border-blue-600'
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
                  YAG LASER
                </h1>

                <div>
                  <div className="space-y-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                    
                    <div>
                      <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        YAG CAPSULOTOMY
                      </h2>
                      
                      <div className="space-y-4">
                        <p className="text-gray-700 leading-relaxed">
                          A Yag capsulotomy is a special laser treatment used to improve patient's vision after cataract surgery. It is a simple, commonly performed procedure which is very safe.
                        </p>

                        <p className="text-gray-700 leading-relaxed">
                          Nd: YAG laser posterior capsulotomy reduces glare and improves vision. It lets light pass through cloudy regions of the lens capsule that may develop after cataract surgery.
                        </p>
                      </div>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        YAG IRIDOTOMY
                      </h2>
                      
                      <div className="space-y-4">
                        <p className="text-gray-700 leading-relaxed">
                          Yag iridotomy is the preferred procedure for treating angle-closure glaucoma caused by relative or absolute pupillary block. It eliminates pupillary block by allowing the aqueous to pass directly from the posterior chamber into the anterior chamber, bypassing the pupil.
                        </p>

                        <p className="text-gray-700 leading-relaxed">
                          It can be performed with an argon laser, with a neodymium: yttrium-aluminum-garnet (Nd:YAG) laser, or, in certain circumstances, with both.
                        </p>
                      </div>
                    </div>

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

export default YAGLaserContent;