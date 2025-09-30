import React from 'react';

const VerionContent = () => {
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
                          procedure.name === 'VERION' ? 'border-b-2 border-blue-600 bg-blue-50 text-blue-600' : 'border-b-2 border-blue-600'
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
                  VERION (IMAGE GUIDED CATARACT SURGERY)
                </h1>

                <div>
                  {/* RIGHT-FLOAT IMAGE LIKE THE SCREENSHOT */}
                  <div className="float-right ml-6 mb-4 w-[220px] md:w-[280px] lg:w-[320px]">
                    <img
                      src="/images/Verion-img2.jpg"
                      alt="Verion Image Guided Cataract Surgery equipment"
                      className="w-full h-auto object-contain shadow-sm rounded-none"
                    />
                  </div>

                  {/* TEXT THAT WRAPS AROUND THE IMAGE */}
                  <div className="space-y-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                    <p className="text-gray-700 leading-relaxed">
                      The innovative Verion machine is used during all stages of cataract removal and Intraocular Lens replacement procedures, planning the surgery; calculating the location of the incision; working out where the replacement lens will be placed; producing a digital overlay to minimise error margin, and collating feedback to assist the surgeon with future operations.
                    </p>

                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        Image
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        The VERION™ Reference Unit: Measures keratometry, pupillometry and other key pre-op parameters captures high-resolution diagnostic reference image of the patient's eye. Auto-detects scleral vessels, limbus, pupil and iris features.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        Plan
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        The VERION™ Reference Unit also enables surgeons to quickly and efficiently determine an optimised surgical plan. Multiple advanced IOL calculation formulas, including lens and power selection, Incision and implantation axis planning customized for each patient.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        Guide
                      </h3>
                      <p className="text-gray-700 leading-relaxed mb-3">
                        To help optimise incision and Intraocular Lens alignment, the VERION™ Digital Marker uses patient information and images from the VERION™ Reference Unit as a guide to provide accurate positioning:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                        <li>Features a tracking overlay that enables surgeons to see all incisions and alignment in real time.</li>
                        <li>Automatically accounts for cycloration. Eliminates the need for manual toric eye markings.</li>
                        <li>Automatically registers the patient for accurate centering and alignment of multifocal and toric IOLs.</li>
                        <li>Allows documentation of data to help optimize procedures over time.</li>
                      </ul>
                    </div>

                    {/* CLEAR FLOAT */}
                    <div className="clear-both" />

                    <p className="text-gray-700 leading-relaxed">
                      This innovative technology brings a completely different light to cataract surgery where optimal final results are accomplished by adding optimal results in every step of the procedure.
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

export default VerionContent;