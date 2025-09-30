import React from 'react';

const IOLMasterContent = () => {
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
                          procedure.name === 'IOL MASTER' ? 'border-b-2 border-blue-600 bg-blue-50 text-blue-600' : 'border-b-2 border-blue-600'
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
                  IOL MASTER
                </h1>

                <div>
                  {/* RIGHT-FLOAT IMAGE LIKE THE SCREENSHOT */}
                  <div className="float-right ml-6 mb-4 w-[220px] md:w-[280px] lg:w-[320px]">
                    <img
                      src="/images/iol.webp"
                      alt="IOL Master equipment"
                      className="w-full h-auto object-contain border border-blue-600 shadow-sm rounded-none"
                    />
                  </div>

                  {/* TEXT THAT WRAPS AROUND THE IMAGE */}
                  <div className="space-y-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                    <p className="text-gray-700 leading-relaxed">
                      IOL Master. This is one of the most sophisticated and accurate ways to determine the power of the intraocular lens (IOL) implant for cataract surgery. The IOL Master allows for fast, accurate measurements of multiple areas of the eye, such as eye length and surface curvature, which are necessary for cataract surgery.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      The IOL Master uses laser technology to measure the length of the eye. Measuring the length of the eye accurately is extremely important in cataract surgery, as it allows the eye surgeon to select the right power lens to implant for each patient.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      The IOL Master is the latest technology in this area, and is more accurate than any other method, including the ultrasound test typically covered by provincial and territorial health plans.
                    </p>

                    {/* CLEAR FLOAT SO SECTION STARTS BELOW THE IMAGE */}
                    <div className="clear-both" />

                    <h2 className="text-2xl font-bold mt-8 mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                      CORVIS ST INTERGRATED WITH PENTACAM - HR III
                    </h2>

                    {/* SECOND IMAGE FLOAT RIGHT */}
                    <div className="float-right ml-6 mb-4 w-[220px] md:w-[280px] lg:w-[320px]">
                      <img
                        src="/images/IOL_MASTER.webp"
                        alt="Corvis ST integrated with Pentacam HR III"
                        className="w-full h-auto object-contain  shadow-sm rounded-none"
                      />
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                          Determine the true IOP
                        </h3>
                        <p className="text-gray-700 leading-relaxed">
                          The Corvis® ST measures IOP, corneal thickness and the deformation response of the cornea. Based on these data it has the potential to determine an IOP value that is uninfluenced by corneal biomechanical properties.
                        </p>
                      </div>

                      <div>
                        <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                          Screening for corneal ectasia
                        </h3>
                        <p className="text-gray-700 leading-relaxed">
                          Corneal ectasia leads to changes in the viscoelastic properties of the cornea. These changes can be analyzed based on deviations in deformation response parameters relative to normal eyes.
                        </p>
                      </div>

                      <div>
                        <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                          Visualizing the effect of corneal crosslinking
                        </h3>
                        <p className="text-gray-700 leading-relaxed">
                          Changes in deformation characteristics due to corneal crosslinking can also be measured with the Corvis® ST. The Corvis® ST has the potential to quantify the effect of crosslinking on the biomechanical properties of the cornea.
                        </p>
                      </div>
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

export default IOLMasterContent;