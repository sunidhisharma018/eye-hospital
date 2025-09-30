import React from 'react';
import { Link } from 'react-router-dom';

const OPDScanIIIContent = () => {
  const proceduresItems = [
    { name: 'PENTACAM HR', path: '/procedures/pentacam-hr' },
    { name: 'OPD SCAN - III', path: '/procedures/opd-scan-iii' },
    { name: 'IOL MASTER', path: '/procedures/iol-master' },
    { name: 'VERION(IMAGE GUIDED CATARACT SURGERY)', path: '/procedures/verion' },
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
                      <Link 
                        to={procedure.path} 
                        className={`block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors ${
                          procedure.name === 'OPD SCAN - III' ? 'border-b-2 border-blue-600 bg-blue-50 text-blue-600' : 'border-b-2 border-blue-600'
                        }`} 
                        style={{ fontFamily: 'Muli, sans-serif' }}
                      >
                        {procedure.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="space-y-8" style={{ fontFamily: 'Muli, sans-serif' }}>
                
                <h1 className="text-3xl font-bold mb-8" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  OPD SCAN – III
                </h1>

                <div>
                  {/* RIGHT-FLOAT IMAGE LIKE THE SCREENSHOT */}
                  <div className="float-right ml-6 mb-4 w-[220px] md:w-[280px] lg:w-[320px]">
                    <img
                      src="/images/Opd-Scan-img1.webp"
                      alt="OPD Scan III equipment"
                      className="w-full h-auto object-contain border border-blue-600 shadow-sm rounded-none"
                    />
                  </div>

                  {/* TEXT THAT WRAPS AROUND THE IMAGE */}
                  <div className="space-y-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                    <p className="text-gray-700 leading-relaxed">
                      The Aberrometry test is part of the LASIK or Laser Eye Procedure checkup.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      This test is also called "Wavefront Analysis" which is as unique as your fingerprint!
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      It aids the LASIK surgeon to plan a customized LASIK or laser eye procedure for you.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      An instrument called the Aberrometer maps the errors in the optical system of the eye, which is linked to the laser before treatment. The wavefront analysis is customized for the individual and hence offers the most ideal treatment available for the patient from all currently known vision correction procedures. True "custom LASIK" procedures have to utilize this equipment in order to give you optimal results.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      The Aberrometer captures wavefront analysis measurements through a dilated pupil to map all the aberrations. These maps are then used to generate a composite wavefront profile, which in turn guides the laser treatment profile and spot pattern.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      Wavefront analysis-guided LASIK now makes it possible to treat a larger spectrum of patients.
                    </p>

                    {/* CLEAR FLOAT SO REMAINING TEXT STARTS BELOW THE IMAGE */}
                    <div className="clear-both" />

                    <p className="text-gray-700 leading-relaxed">
                      The Nidek Excimer laser that we use at our centre, offers individuals who are not entirely satisfied with their outcome of earlier treatments such as radial keratotomy [RK], PRK or even LASIK on first generation excimer lasers, the benefit of a topography-linked procedure [mapping the irregular corneal surface and making it regular].
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      This procedure gives the best possible uncompromised vision.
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

export default OPDScanIIIContent;