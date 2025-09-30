import React, { useState } from 'react';

const Phacoemulsification = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What is the difference between traditional cataract surgery and phacoemulsification?",
      answer: "Traditional cataract surgery requires a large incision to remove the cataract in one piece. Phacoemulsification uses ultrasonic energy to break the cataract into small pieces through a tiny 1.8-2mm incision, resulting in faster healing, less discomfort, and better visual outcomes."
    },
    {
      question: "How long does phacoemulsification surgery take?",
      answer: "Phacoemulsification typically takes 15-20 minutes per eye. The procedure is performed on an outpatient basis, meaning you go home the same day. Most patients can resume normal activities within 24-48 hours."
    },
    {
      question: "What is 'stress-free' phacoemulsification?",
      answer: "This is Bhalanetra Eye hospital's specialized technique that makes the procedure completely stress-free through advanced anesthesia techniques, patient comfort measures, and a relaxed environment. Patients experience no pain or fear during the surgery."
    },
    {
      question: "What are the advantages of micro-incision cataract surgery (MICS)?",
      answer: "MICS uses incisions less than 2mm, offering benefits like faster healing, reduced astigmatism, lower infection risk, minimal tissue trauma, and quicker visual recovery. The small incision often doesn't require stitches."
    },
    {
      question: "What types of intraocular lenses (IOLs) are available?",
      answer: "We offer various IOLs including monofocal lenses for distance vision, multifocal lenses for both near and distance vision, toric lenses for astigmatism correction, and advanced aberration-free lenses for superior image quality and better night vision."
    },
    {
      question: "Can I choose multifocal IOLs to avoid reading glasses?",
      answer: "Yes, multifocal IOLs can provide clear vision at multiple distances, potentially eliminating the need for reading glasses. However, candidacy depends on your eye health, lifestyle needs, and realistic expectations. Our specialists will help determine if you're a good candidate."
    },
    {
      question: "What is cold phaco technology?",
      answer: "Cold phaco is an advanced technique that uses lower energy ultrasonic waves to break up the cataract, reducing heat generation and tissue trauma. This results in faster healing, less inflammation, and better outcomes for patients."
    },
    {
      question: "How soon after surgery will my vision improve?",
      answer: "Most patients notice improved vision within 24-48 hours after phacoemulsification. Complete visual stabilization typically occurs within 4-6 weeks as the eye fully heals and adjusts to the new intraocular lens."
    },
    {
      question: "What makes foldable lenses better than rigid lenses?",
      answer: "Foldable lenses can be inserted through smaller incisions (3mm or less), resulting in faster healing, reduced astigmatism, less post-operative care, and quicker visual recovery compared to rigid lenses that require larger incisions."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div>
      {/* Header Banner */}
      <div 
        className="h-64 bg-cover bg-center bg-no-repeat"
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
                    <a href="#phacoemulsification" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Phacoemulsification
                    </a>
                  </li>
                  <li>
                    <a href="/services/full-stop-surgery" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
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
              <div id="phacoemulsification" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  PHACOEMULSIFICATION
                </h1>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Cataract surgery removes the natural cloudy lens from the eyes and replaces with artificial lens. Phaco means lens and Emulsifying means to break into pieces. Today, phacoemulsification is performed as an outpatient basis, under local anaesthesia or "eye drop" anasthesia. "Stress free" phacoemulsification is our own novel technique of making the procedure absolutely "stress free" in an absolutely relaxed state of mind, with no pain and fear of surgery. The surgery entails the removal of the natural cataractous lens which is opaque and replacing it with an artificial clear lens, called an Intraocular lens (IOL). The most popular technique for cataract surgery is Phacoemulsification ("phaco" meaning lens and "emulsify" means to break into pieces). Cataract surgery is customized, we make the surgery personalised as per each individual eye needs.
                </p>
                
                {/* Phaco Machine Image - positioned like in the original */}
                <div className="float-right ml-4 mb-3">
                  <img 
                    src="/images/Phacoemulsification-img1.jpg" 
                    alt="Phacoemulsification Machine" 
                    className="w-32 h-auto rounded shadow-md"
                  />
                </div>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  We at Kenia are a step ahead and offer, a customized and treatment with a human touch, making the surgical experience as easy and comfortable as possible.
                </p>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Today, Bhalanetra Eye hospital is doing pioneering work in the field of cataract and refractive surgery. We use the latest in Phacoemulsification cataract surgery called Microphacoemulsification (MICS) using the cold phaco technology. Cold Phaco is a sophisticated innovation which enables to do cataract surgery with a micro-incision of less than 1 mm. Currently to insert an intraocular lens, a minimum of 1.8 mm is required. In the near future, lens going through a 1 mm or less insertion shall be available.
                </p>
                
                <div className="clear-both"></div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Advanced Phacoemulsification Technology
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Today, Bhalanetra Eye hospital is doing pioneering work in the field of cataract and refractive surgery. We use the latest in Phacoemulsification cataract surgery called Microphacoemulsification (MICS) using the cold phaco technology. Cold Phaco is a sophisticated innovation which enables to do cataract surgery with a micro-incision of less than 1 mm. Currently to insert an intraocular lens, a minimum of 1.8 mm is required. In the near future, lens going through a 1 mm or less insertion shall be available.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Types of Advanced Lenses
                </h2>
                
                <div className="space-y-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>FOLDABLE LENSES</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li>Small 3 mm incision</li>
                      <li>Soft lens</li>
                      <li>Less spectacle dependence</li>
                      <li>Fast healing</li>
                    </ul>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>ADVANCED OPTIC LENSES</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li>Aberration free images</li>
                      <li>Superior Image quality</li>
                      <li>Enhance contrast sensitivity</li>
                      <li>Better night vision</li>
                    </ul>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>MICRO INCISION CATARACT SURGERY (MICS)</h3>
                    <p className="text-gray-700 mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <strong>1.8 mm - 2 mm Cataract Surgery:</strong>
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li>Safe, Small incision</li>
                      <li>Rapid visual restoration</li>
                      <li>Least post operative care</li>
                    </ul>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>MULTIFOCAL IOL - MICRO INCISION LENSES</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Able to achieve clear reading and distance vision.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  MILLENNIUM PHACO MACHINE
                </h2>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <ul className="list-disc list-inside space-y-2 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                    <li>Unique CCS enables micro phaco through 1-2mm surgery</li>
                    <li>Dual linear foot control for better phaco control</li>
                    <li>Advanced ultrasonic technology for safer cataract removal</li>
                    <li>Cold phaco technology reduces tissue trauma</li>
                  </ul>
                </div>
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

export default Phacoemulsification;















