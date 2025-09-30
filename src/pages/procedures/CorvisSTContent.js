import React from 'react';

const CorvisSTContent = () => {
  const proceduresItems = [
    { name: 'PENTACAM HR', path: '/procedures/pentacam-hr' },
    { name: 'OPD SCAN - III', path: '/procedures/opd-scan-iii' },
    { name: 'IOL MASTER', path: '/procedures/iol-master' },
    { name: 'VERION', path: '/procedures/verion' },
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
                          procedure.name === 'CORVIS-ST' ? 'border-b-2 border-blue-600 bg-blue-50 text-blue-600' : 'border-b-2 border-blue-600'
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
                  CORVIS-ST
                </h1>

                <div>
                  {/* RIGHT-FLOAT IMAGE */}
                  <div className="float-right ml-6 mb-4 w-[120px] md:w-[180px] lg:w-[200px]">
                    <img
                      src="/images/Pentacam-img1.webp"
                      alt="Pachymetry equipment"
                      className="w-full h-auto object-contain border border-blue-600 shadow-sm rounded-none"
                    />
                  </div>

                  <div className="space-y-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                    
                    <p className="text-gray-700 leading-relaxed">
                      Pachymetry is a simple, painless test that quickly measures the thickness of the cornea, is generally used for the following:
                    </p>

                    <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                      <li>To determine if the patient's cornea is suitable for LASIK or should he / she opt for another variety of treatment</li>
                      <li>In routine eye exams when the doctor suspects any corneal abnormality</li>
                      <li>As an essential part of the glaucoma examination</li>
                      <li>To manage / treat various corneal diseases e.g. Fuch's dystrophy, bullous keratopathy & keratoconus</li>
                      <li>After-surgery evaluation of patients undergoing corneal transplant</li>
                      <li>After-surgery follow-up and evaluation of corneal transplant rejection</li>
                    </ul>

                    <p className="text-gray-700 leading-relaxed">
                      Pachymetry can also assist in evaluating whether the current medical treatment is working well and is often an accurate means of assessing the progression of various eye disorders.
                    </p>

                    {/* CLEAR FLOAT */}
                    <div className="clear-both" />

                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        Corneal Thickness and Glaucoma
                      </h3>

                      {/* SECOND IMAGE FLOAT RIGHT */}
                      <div className="float-right ml-6 mb-4 w-[220px] md:w-[280px] lg:w-[320px]">
                        <img
                          src="/images/OCT-ma.webp"
                          alt="OCT imaging"
                          className="w-full h-auto object-contain border border-blue-600 shadow-sm rounded-none"
                        />
                      </div>

                      <p className="text-gray-700 leading-relaxed">
                        The thickness of your cornea may significantly impact readings of your intraocular pressure.optical pachymetry If you have thin corneas, your eye pressure will read artificially low (falsely low). Similarly, if you have a thicker cornea, you may register as having a higher intraocular pressure, leading your eye doctor to conclude that you have glaucoma and start you on a course of treatment when you actually have no risk.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        Pachymetry and LASIK
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        Pachymetry should be done if you are considering LASIK to ensure that your corneas are thick enough so support the corneal flap. If you do not qualify for LASIK, you may be able to use one of the alternate laser vision corrections such as EpiLASIK or Implantable Contact Lenses (ICL).
                      </p>
                    </div>

                    {/* CLEAR FLOAT */}
                    <div className="clear-both" />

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

export default CorvisSTContent;

