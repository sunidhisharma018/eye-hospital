import React from 'react';

const FundusAngiographyContent = () => {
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
                          procedure.name === 'FUNDUS FLUROSCEIN ANGIOGRAPHY' ? 'border-b-2 border-blue-600 bg-blue-50 text-blue-600' : 'border-b-2 border-blue-600'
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
                  FUNDUS FLUROSCEIN ANGIOGRAPHY
                </h1>

                <div>
                  {/* RIGHT-FLOAT IMAGE LIKE THE SCREENSHOT */}
                 <div className="float-right ml-6 mb-4 w-[140px] md:w-[200px] lg:w-[220px]">
  <img
    src="/images/Fundus_Fluroscein_img.webp"
    alt="Fundus Fluorescein Angiography equipment"
    className="w-full h-auto object-contain shadow-sm rounded-none"
  />
</div>


                  {/* TEXT THAT WRAPS AROUND THE IMAGE */}
                  <div className="space-y-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                    <p className="text-gray-700 leading-relaxed">
                      <strong style={{ color: '#4169E1' }}>Fundus fluorescein angiography</strong> is a common procedure that is performed to evaluate back surface of patient's eye. A small amount of yellow fluorescein dye will be injected into a vein in patient's arm. The dye travels to eye where it highlights the blood vessels.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      It help to diagnose eye disorders, such as macular degeneration or diabetic retinopathy.
                    </p>

                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        Macular Degeneration
                      </h3>
                      <p className="text-gray-700 leading-relaxed mb-3">
                        Occurs in the macula, which is the part of the eye that allows you to focus on fine detail. Sometimes, the disorder worsens so slowly that you may not notice any change at all. In some people, it causes vision to deteriorate rapidly and blindness in both eyes may occur.
                      </p>
                      <p className="text-gray-700 leading-relaxed mb-2">
                        Because the disease destroys your focused, central vision, it prevents you from:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                        <li>Seeing objects clearly</li>
                        <li>Driving</li>
                        <li>Reading</li>
                        <li>Watching television</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        Diabetic Retinopathy
                      </h3>
                      <p className="text-gray-700 leading-relaxed mb-3">
                        Is caused by long-term diabetes and results in permanent damage to the blood vessels in the back of the eye, or the retina. The retina converts images and light that enter the eye into signals, which are then transmitted to the brain through the optic nerve.
                      </p>
                      <p className="text-gray-700 leading-relaxed mb-2">
                        There are two types of this disorder:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                        <li>Non-proliferative diabetic retinopathy, which occurs in the initial stages of the disease</li>
                        <li>Proliferative diabetic retinopathy, which develops later and is more severe</li>
                      </ul>
                    </div>

                    {/* CLEAR FLOAT */}
                    <div className="clear-both" />

                    <p className="text-gray-700 leading-relaxed">
                      The Fundus Fluorescein angiography is determine, if treatments for these eye disorders are working.
                    </p>

                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        Normal Results
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        If eyes are healthy, the blood vessels will have normal shape and size. There will be no blockages or leaks in the vessels.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        Abnormal Results
                      </h3>
                      <p className="text-gray-700 leading-relaxed mb-2">
                        Abnormal results will reveal a leak or blockage in the blood vessels. This may be due to:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                        <li>A circulatory problem</li>
                        <li>Cancer</li>
                        <li>Diabetic Retinopathy</li>
                        <li>Macular Degeneration</li>
                        <li>High Blood Pressure</li>
                        <li>A Tumor</li>
                        <li>Enlarged Capillaries In The Retina</li>
                        <li>Swelling Of The Optic Disc</li>
                      </ul>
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

export default FundusAngiographyContent;