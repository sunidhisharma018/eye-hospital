import React from 'react';

const RetinalLaserContent = () => {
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
                          procedure.name === 'RETINAL LASER' ? 'border-b-2 border-blue-600 bg-blue-50 text-blue-600' : 'border-b-2 border-blue-600'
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
                  RETINAL LASERS
                </h1>

                <div>
                  <div className="space-y-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                    
                    <div>
                      <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        ARGON LASER TREATMENT
                      </h2>

                      {/* RIGHT-FLOAT IMAGE */}
                      <div className="float-right ml-4 mb-2 w-[160px] md:w-[200px] lg:w-[240px]">
                        <img
                          src="/images/ARGON_LASER_TREATMENT.webp"
                          alt="Argon Laser Treatment"
                          className="w-full h-auto object-contain border border-blue-600 shadow-sm rounded-none"
                        />
                      </div>
                      
                      <div className="space-y-4">
                        <p className="text-gray-700 leading-relaxed">
                          Retinal Argon Laser treatment is given for many different conditions in the eye/s such as vascular diseases, diabetes, membranes, retinal breaks and macular degenerations.
                        </p>

                        <p className="text-gray-700 leading-relaxed">
                          Argon laser is used to prevent leakage of fluid from blood vessels at the back of the eye (the retina) or to prevent the development of abnormal blood vessels in the eye. These problems may be related to diabetes or may be caused by other conditions affecting the blood vessels on the retina.
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        FOCAL LASER TREATMENT
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        Here the laser is targeted towards the leaking area to reduce leakage of fluid from leaky blood vessels in the retina. You may require more than one treatment. The improvement in symptoms may take a few weeks to be noticed and if the leaking areas are too close to the central part of the vision, the risks of reduced vision caused by the treatment may outweigh the potential benefits.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        PAN RETINAL LASER TREATMENT
                      </h3>

                      {/* SECOND IMAGE FLOAT RIGHT */}
                      <div className="float-right ml-6 mb-4 w-[180px] md:w-[200px] lg:w-[240px]">
                        <img
                          src="/images/PAN_RETINAL_LASER_TREATMENT.webp"
                          alt="Pan Retinal Laser Treatment"
                          className="w-full h-auto object-contain border border-blue-600 shadow-sm rounded-none"
                        />
                      </div>

                      <p className="text-gray-700 leading-relaxed">
                        This is used to treat parts of the retina which are producing substances which encourage the development of abnormal blood vessels on the retina or iris. The problem with the abnormal blood vessels is that they are prone to bleed, causing potentially devastating visual complications. The treatment takes longer than focal treatment because more laser shots are applied to the retina.
                      </p>

                      <p className="text-gray-700 leading-relaxed">
                        Which of the two apply to you is determined by your visit to our retinal specialist.
                      </p>
                    </div>

                    {/* CLEAR FLOAT */}
                    <div className="clear-both" />

                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        PROCESS OF ARGON LASER TREATMENT
                      </h3>
                      <p className="text-gray-700 leading-relaxed mb-3">
                        This appointment is scheduled by the appointment desk after your consultation with our doctor. You will have dilating drops put into the eye to enlarge the pupil that can take between 30 to 60 minutes for maximum effect.
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                        <li>You will then have some local anaesthetic drops put into the eye to numb the surface.</li>
                        <li>The doctor will ask you to sit at the laser machine and to put your chin on the rest.</li>
                        <li>A lens will be placed on the eye to allow the doctor to focus the laser on the retina.</li>
                        <li>You will then hear some clicks of the machine firing and see some bright flashes of light.</li>
                        <li>It is important to keep the eye as still as possible, to keep the eyes open and not to squeeze the eyes closed.</li>
                        <li>Your doctor will be able to help you with this by using the lens.</li>
                        <li>This takes between 10-45 minutes.</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        POST ARGON LASER TREATMENT
                      </h3>
                      <ul className="list-disc list-inside space-y-1 text-gray-700">
                        <li>Your vision may be blurred for a few hours after the procedure partly because the pupil will remain dilated for this time and partly because of the bright light used in the procedure.</li>
                        <li>You may experience brief discomfort or tenderness of the eyes during and post procedure.</li>
                        <li>Pain is unusual, but can be dealt with a mild pain killer like paracetamol.</li>
                        <li>A prescription may be given for further eye drops or cream.</li>
                        <li>You will not be able to drive home following treatment due to the eye drops used that will temporarily dilate your pupils and blur your vision. It is ideal to bring a relative/friend with you if possible.</li>
                        <li>You should avoid heavy lifting for 48 hours after laser treatment.</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                        VISION AFTER ARGON LASER TREATMENT
                      </h3>
                      <ul className="list-disc list-inside space-y-1 text-gray-700">
                        <li>Your vision may gradually improve over a few weeks; it may stay the same and rarely get worse.</li>
                        <li>The treatment done just in one sitting may not always work due to persistent leakage and hence further treatments may be required.</li>
                        <li>The improvement is usually slow and may take weeks for you to notice.</li>
                        <li>If the treatment has been used to prevent bleeding from abnormal blood vessels, you are unlikely to notice any change in your vision.</li>
                        <li>If you experience severe floaters and flashing lights or loss of vision please contact us as soon as possible.</li>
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

export default RetinalLaserContent;