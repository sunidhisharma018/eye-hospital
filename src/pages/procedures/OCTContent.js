import React from 'react';

const OCTContent = () => {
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
                          procedure.name === 'OCT' ? 'border-b-2 border-blue-600 bg-blue-50 text-blue-600' : 'border-b-2 border-blue-600'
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
                  OCT – EYE CTSCAN
                </h1>

                <div>
                  {/* LEFT-FLOAT IMAGE */}
                  <div className="float-left mr-6 mb-4 w-[180px] md:w-[220px] lg:w-[260px]">
                    <img
                      src="/images/OCT-ma.webp"
                      alt="OCT Eye CT Scan"
                      className="w-full h-auto object-contain border border-blue-600 shadow-sm rounded-none"
                    />
                  </div>

                  <div className="space-y-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                    
                    <p className="text-gray-700 leading-relaxed">
                      Optical coherence tomography (OCT) is a non-invasive imaging test that uses light waves to take cross-section pictures of retina, the light-sensitive tissue lining the back of the eye. With OCT, each of the retina's distinctive layers can be seen, allowing to map and measure their thickness. These measurements help with diagnosis and provide treatment guidance for glaucoma and retinal diseases, such as age-related macular degeneration and diabetic eye disease.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      To prepare patient for an optical coherence tomography (OCT) exam, we may put dilating eye drops in patient's eyes in order to widen their pupil and make it easier to examine the retina.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      Patient will be seated in front of the OCT machine and will rest his/her head on a support to keep it motionless. The equipment will then scan his / her eye without touching it.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      Scanning takes about 5 to 10 minutes. If the eyes were dilated, patient may be sensitive to light for several hours after the exam.
                    </p>

                    {/* CLEAR FLOAT */}
                    <div className="clear-both" />

                    <p className="text-gray-700 leading-relaxed mb-2">
                      OCT is used to diagnose and monitor various retinal conditions including:
                    </p>

                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                      <li>Macular hole</li>
                      <li>Macular pucker</li>
                      <li>Macular edema</li>
                      <li>Age-related macular degeneration</li>
                      <li>Glaucoma</li>
                      <li>Central serous retinopathy</li>
                      <li>Diabetic retinopathy</li>
                      <li>Preretinal membranes</li>
                    </ul>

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

export default OCTContent;