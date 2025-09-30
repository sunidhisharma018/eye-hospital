import React, { useState } from 'react';

const FullStopSurgery = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What is the difference between MICS and traditional cataract surgery?",
      answer: "Traditional cataract surgery requires larger incisions (up to 12mm), while MICS uses ultra-small incisions of 1.8mm or less. This makes MICS safer, less invasive, with faster healing and reduced risk of astigmatism."
    },
    {
      question: "How small are the incisions in MICS surgery?",
      answer: "MICS requires only two very small incisions of 1.8mm or less to perform the entire cataract surgery procedure. This is significantly smaller than the 3mm incisions used in standard modern cataract surgery."
    },
    {
      question: "What are the main benefits of MICS over standard cataract surgery?",
      answer: "MICS offers several advantages: safer and more reliable operation, less invasive surgery with improved patient comfort, prevention of surgically induced astigmatism, faster healing and recovery time, and quicker return to normal activities."
    },
    {
      question: "How does the MICS procedure work?",
      answer: "MICS uses specialized equipment and instruments. An ultrasound probe breaks up the cataract using phacoemulsification, then the cataract is removed with suction (aspiration). Finally, an advanced IOL designed for microincision is implanted through the tiny incision."
    },
    {
      question: "What type of lens is used in MICS surgery?",
      answer: "MICS uses specially designed intraocular lenses (IOLs) that can be implanted through the 1.8mm microincision. These advanced optical lenses are engineered to provide the best possible visual quality while gaining full benefits of the MICS technique."
    },
    {
      question: "Will I develop astigmatism after MICS surgery?",
      answer: "MICS significantly reduces the risk of surgically induced astigmatism compared to larger incision surgeries. The ultra-small incisions minimize unwanted changes to the eye's shape, helping preserve your natural vision quality."
    },
    {
      question: "How long is the recovery time with MICS?",
      answer: "MICS offers faster healing and recovery time compared to traditional cataract surgery. Most patients can return to normal activities more quickly, typically within 24-48 hours, due to the minimally invasive nature of the procedure."
    },
    {
      question: "Is MICS surgery safe?",
      answer: "Yes, MICS is considered a safe and reliable operation. The specialized equipment and instruments used in MICS are designed to perform the surgery in a safe and stable manner, with reduced surgical trauma compared to larger incision techniques."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div>
      {/* Header Banner */}
      <div 
        className="h-64 bg-cover bg-center bg-no-repeat relative"
        style={{ 
           backgroundImage: 'url(/images/services.webp)',
          marginTop: '140px',
          backgroundSize: 'cover',
          backgroundPosition: 'center center'
        }}
      >
      </div>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Left Sidebar Navigation */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6 sticky top-8">
                <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  More About Cataract
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/services/cataract-clinic" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is Cataract ?
                    </a>
                  </li>
                  <li>
                    <a href="/services/phacoemulsification" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Phacoemulsification
                    </a>
                  </li>
                  <li>
                    <a href="#full-stop-surgery" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Full Stop Surgery
                    </a>
                  </li>
                  <li>
                    <a href="/services/evolution-cataract-surgery" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Evolution Cataract Surgery
                    </a>
                  </li>
                  <li>
                    <a href="/services/intra-ocular-lenses" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Intra Ocular Lenses
                    </a>
                  </li>
                  
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div id="full-stop-surgery" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  MICROINCISION CATARACT SURGERY (MICS)
                </h1>
                
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  PROGRESS IN CATARACT SURGERY :
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Cataract is treated by surgically removing the cataract and implanting an artificial replacement called an intraocular lens (IOL). Recent advances in the cataract surgery procedure have gradually reduced the size of the incision needed for surgery from 12mm to 3mm making it safer and less invasive.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  WHAT IS MICROINCISION CATARACT SURGERY (MICS) :
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  MICS is the most advanced, state-of-the-art technique for treating cataract. Now only two very small incisions of 1.8 mm or less are required to perform the entire cataract surgery procedure.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  THE BENEFITS OF MICS :
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Reducing the incision size with pioneering MICS technique provides the following advantages :
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Safe reliable operation</li>
                  <li>Less invasive, gentle surgery and improved patient comfort</li>
                  <li>Prevents unwanted interferences to vision known as astigmatism</li>
                  <li>Faster healing and recovery time - return to normal life more quickly</li>
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  MICS PROCEDURE :
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Specialised MICS equipment and instruments are used to perform the surgery in a safe and stable manner. An ultrasound probe is used to safely break up the cataract using a technique called Phacoemulsification. The cataract is then removed with suction (Aspiration). The eye is then ready to receive artificial lens.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  MICROINCISIONS AND MICS IOL :
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Intraocular lens (IOL) are designed to restore your sight and give best possible quality of vision.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  To gain the full benefit of the MICS Technique, it is important to also use an IOL designed to be implanted through a 1.8mm microincision.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  The larger incisions used for standard cataract surgery and standard IOLs may cause unwanted changes to the eye, known as surgically induced astigmatism. These changes can cause image interference and reduce the quality of vision.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  The latest technical optical innovation with the benefits of the MICS procedure cares for your vision. Implanting these advanced optical lenses through a microincision optimises good visual results.
                </p>
              </div>

              {/* FAQ Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  FAQs
                </h2>
                <div className="space-y-1">
                  {faqs.map((faq, index) => (
                    <div key={index} className="border border-gray-300 overflow-hidden">
                      <button
                        onClick={() => toggleFAQ(index)}
                        className={`w-full px-6 py-4 text-left transition-colors flex justify-between items-center ${
                          openFAQ === index 
                            ? 'text-white' 
                            : 'bg-gray-50 hover:bg-gray-100 text-gray-800'
                        }`}
                        style={{ 
                          backgroundColor: openFAQ === index ? '#4169E1' : undefined,
                          fontFamily: 'Muli, sans-serif'
                        }}
                      >
                        <span className="font-semibold text-base">
                          {faq.question}
                        </span>
                        <svg 
                          className={`w-5 h-5 transform transition-transform ${openFAQ === index ? 'rotate-180' : ''}`} 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {openFAQ === index && (
                        <div className="px-6 py-4 bg-white border-t border-gray-200">
                          <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar - Contact Form */}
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
                    type="submit"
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

export default FullStopSurgery;