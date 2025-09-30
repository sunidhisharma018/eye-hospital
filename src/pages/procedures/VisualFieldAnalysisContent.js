import React from 'react';

const VisualFieldAnalysisContent = () => {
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
                          procedure.name === 'VISUAL FIELD ANALYSIS' ? 'border-b-2 border-blue-600 bg-blue-50 text-blue-600' : 'border-b-2 border-blue-600'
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
                  VISUAL FIELD ANALYSIS
                </h1>

                <div>
                  <div className="space-y-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                    
                    <p className="text-gray-700 leading-relaxed">
                      A perimetry test (visual field test) is a method of measuring an individual's entire scope of vision, that is their central and peripheral (side) vision. Visual field testing actually maps the visual fields of each eye individually. It can help find certain patterns of vision loss. This may mean a certain type of eye disease is present.
                    </p>

                    <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                      <li>It is a good test to find vision loss caused by the eye disease- glaucoma. Regular perimetry tests can be used to see if treatment for glaucoma is preventing further vision loss.</li>
                      <li>The amount of peripheral vision loss is linked to the amount of optic nerve damage.</li>
                      <li>In addition, visual field tests are useful for detection of central or peripheral retinal disease, eyelid conditions such as ptosis or drooping, optic nerve disease, and diseases affecting the visual pathways within the brain.</li>
                    </ul>

                    <p className="text-gray-700 leading-relaxed">
                      This test is conducted by our optometrist and interpreted by the doctor You sit at a table and place your head in a chin rest, so that your head is comfortable and steady.
                    </p>

                    <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                      <li>Each eye is tested separately, and the eye not being tested is covered with a patch.</li>
                      <li>The proper focusing lens (eyeglass) for your eye is placed in front of your eye for the best vision, but you do not need to wear your own glasses.</li>
                      <li>Your eye looks straight ahead into a large bowl that has a fixed spot in the center on which you focus.</li>
                      <li>The optometrist may move objects or lights of different size and brightness from the side in toward a spot where you "see" the object in your side vision. As soon as you "see" the object, you press a button to record your visual field. The same test may also be done using stationary objects of light that "blink" on and off in various parts of the visual field.</li>
                      <li>The same test is repeated for the other eye</li>
                    </ul>

                    <p className="text-gray-700 leading-relaxed">
                      It usually takes about 25 minutes per eye for the test. After the test one can resume normal activity. Our doctor will assess the results, depending on results, further follow-ups, evaluation, or treatment may be recommended.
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

export default VisualFieldAnalysisContent;