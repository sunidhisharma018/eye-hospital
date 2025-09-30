import React from 'react';

const PentacamHRContent = () => {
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
          backgroundImage: 'url(https://keniaeyehospital.com/img/inner-banner/procedure.webp)',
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
                          procedure.name === 'PENTACAM HR' ? 'border-b-2 border-blue-600 bg-blue-50 text-blue-600' : 'border-b-2 border-blue-600'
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
            <div className="lg:col-span-3">
              <div className="space-y-8" style={{ fontFamily: 'Muli, sans-serif' }}>
                
                <h1 className="text-3xl font-bold mb-8" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  PENTACAM HR
                </h1>

                <div className="mb-8">
                  <img 
                    src="https://keniaeyehospital.com/img/procedure/pentacam-hr/Pentacam-img1.webp" 
                    alt="Pentacam HR Equipment" 
                    className="w-full max-w-md mx-auto mb-6 rounded-lg shadow-md"
                  />
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-6" style={{ color: '#4169E1' }}>
                    CATARACT REFRACTIVE
                  </h2>
                  
                  <div className="space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                      Corneal topography is a process for mapping the surface curvature of the cornea, similar to making a contour map of land.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      The purpose of PENTACAM-HR is to produce a detailed description of the shape and power of the cornea. Using computerized imaging technology, the 3-dimensional map produced by the shiemflung imaging technology to diagnose, monitor and treat of various visual conditions.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      The procedure itself is painless and brief. It is a noncontact examination that photographs the surface of the eye.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      Pentacam eye test is not a routine test. Rather, it is used in diagnosing certain types of problems, in evaluating a disease's progression, in fitting some types of contact lenses, and in planning surgery.
                    </p>

                    <p className="text-gray-700 leading-relaxed">
                      It is commonly used in preparing for refractive eye surgery such as LASIK, EpiLASIK.
                    </p>

                    <div className="mt-6">
                      <p className="text-gray-700 leading-relaxed">
                        <strong style={{ color: '#4169E1' }}>PENTACAM</strong> is for diagnosis and management of various corneal curvature abnormalities and diseases such as:
                      </p>
                      <ul className="list-disc list-inside mt-3 space-y-2 text-gray-700 ml-4">
                        <li>Keratoconus, a degenerative condition that causes a thinning of the cornea</li>
                        <li>Corneal transplant or keratoplasty surgery</li>
                        <li>Corneal scars or opacities</li>
                        <li>Corneal deformities</li>
                        <li>Fitting contact lenses</li>
                        <li>Planning refractive surgery such as LASIK</li>
                      </ul>
                    </div>

                    <p className="text-gray-700 leading-relaxed">
                      We use the Pentacam Scheimplung technology for LASIK data collection. This data decides patient's treatment. Most equivalent equipment would test your eyes on 2-3 points but the Occulyzer tests your eyes on over 25,000 points, providing the most comprehensive analysis available.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default PentacamHRContent;