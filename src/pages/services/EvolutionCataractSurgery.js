import React, { useState } from 'react';

const EvolutionCataractSurgery = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What is the right age to consider cataract surgery?",
      answer: "There's no specific age requirement for cataract surgery. The decision depends on how cataracts affect your daily activities rather than your age. Surgery is recommended when cataracts interfere with reading, driving, working, or other important activities, regardless of whether you're 50 or 90."
    },
    {
      question: "Can cataracts come back after surgery?",
      answer: "No, cataracts cannot return after surgery because the natural lens is completely removed. However, some patients may develop posterior capsule opacification (PCO) months or years later, which can be easily treated with a quick YAG laser procedure."
    },
    {
      question: "How do I know if I need cataract surgery now or can wait?",
      answer: "Consider surgery when cataracts significantly impact your quality of life - difficulty reading, driving at night, seeing faces clearly, or performing work tasks. Our comprehensive evaluation will assess your vision needs and help determine the optimal timing for your lifestyle."
    },
    {
      question: "Is cataract surgery painful?",
      answer: "Modern cataract surgery is virtually painless. We use advanced anesthetic eye drops and our gentle techniques ensure maximum comfort. Most patients experience only mild pressure during the procedure and minimal discomfort afterward."
    },
    {
      question: "What is the lifespan of a cataract surgery lens implant?",
      answer: "Intraocular lenses (IOLs) are designed to last a lifetime. They're made from biocompatible materials that don't degrade over time. Once implanted, your IOL should provide clear vision for the rest of your life without needing replacement."
    },
    {
      question: "Can both eyes be treated in the same sitting?",
      answer: "While technically possible, we typically recommend treating one eye at a time with a few days to weeks between surgeries. This approach allows us to optimize the second eye's treatment based on the first eye's results and ensures your safety and comfort."
    },
    {
      question: "What activities should I avoid after cataract surgery?",
      answer: "For the first week, avoid heavy lifting, bending over, swimming, and getting water in your eyes. Most normal activities can be resumed within 24-48 hours. We'll provide detailed post-operative instructions tailored to your specific needs and lifestyle."
    },
    {
      question: "Will I still need glasses after cataract surgery?",
      answer: "This depends on the type of IOL chosen. Premium multifocal or accommodating lenses can reduce dependence on glasses for both distance and near vision. Standard monofocal lenses typically provide excellent distance vision but may require reading glasses."
    },
    {
      question: "What financing or insurance options are available for cataract surgery?",
      answer: "Most insurance plans cover basic cataract surgery. Premium lens upgrades and advanced techniques may have additional costs. We offer various financing options and will help you understand your coverage and payment alternatives during consultation."
    },
    {
      question: "How long before I can drive safely after the procedure?",
      answer: "Most patients can drive within 24-48 hours after surgery, once cleared by our team at the follow-up appointment. Your vision will be assessed to ensure it meets driving requirements before you receive clearance to resume driving."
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
                    <a href="/services/full-stop-surgery" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Full Stop Surgery
                    </a>
                  </li>
                  <li>
                    <a href="#evolution-cataract-surgery" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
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
              <div id="evolution-cataract-surgery" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Evolution Cataract Surgery
                </h1>
                <h2 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Advancing from Traditional Methods to State-of-the-Art Precision
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Cataract surgery has undergone remarkable transformation, evolving from early manual techniques to today's highly precise, minimally invasive procedures. At Bhalanetra Eye hospital, we have been part of the Evolution of Cataract Surgery in Mumbai for over 25 years, offering trusted expertise, accredited safety standards, and the latest technology. Our personalized approach helps restore clear vision, reduce the need for glasses, and get you back to your normal routine quickly and comfortably.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  How Cataract Surgery Has Evolved
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Cataract surgery has come a long way. Earlier cataract removal relied on techniques like couching and intracapsular cataract extraction (ICCE), while innovative at the time, carried higher risks, larger incisions, and longer healing periods.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Now we use advanced techniques like phacoemulsification, femtosecond laser-assisted cataract surgery (FLACS), and microincision cataract surgery (MICS) for minimal discomfort and precise outcomes.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  With NABH-accredited safety standards, our team has successfully restored clear vision for thousands of patients, making us a trusted name in advanced cataract care, helping them return to their daily lives with confidence.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Advanced Cataract Surgery Techniques at Bhalanetra Eye hospital
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Over the years, cataract surgery has transformed into a simple, highly effective procedure. Our goal is to restore your vision safely and help you return to your daily life quickly with:
                </p>
                
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>Bladeless Cataract Surgery</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Uses femtosecond laser technology, a gentle and laser-assisted method that avoids manual blades, offering greater accuracy and quicker healing.</p>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>Premium Lens Options</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Choose lenses that suit your lifestyle, including options for clear distance vision, reading without glasses, or both.</p>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>Modern Micro-Incision Surgery</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Removes the cataract through a very small opening with ultrasound technology, reducing discomfort and speeding up recovery.</p>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>AI-Guided Planning & OCT Imaging</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Advanced imaging and planning systems ensure your new lens is the perfect fit for your eyes, giving you the clearest possible vision.</p>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Why Patients Choose Bhalanetra Eye hospital
                </h2>
                <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>Advanced Technology That Elevates Cataract Care:</h3>
                
                <div className="space-y-4 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <p><strong>Bladeless femtosecond precision (Z8 NEO):</strong> The laser creates accurate capsule openings and corneal incisions, pre softens the lens, and helps centre the IOL for faster recovery and consistent results.</p>
                  
                  <p><strong>Markerless image guidance (VERION Suite):</strong> Digital planning with live overlays aligns toric IOLs to the exact axis, reducing rotation error and sharpening unaided vision, especially for astigmatism.</p>
                  
                  <p><strong>Biometry and visual optics stack (IOLMaster, OPD Scan III, ANTERION):</strong> High resolution measurements and modern formulas personalise IOL power for monofocal, toric, and multifocal or EDOF options, reducing the chance of needing glasses after surgery.</p>
                  
                  <p><strong>Corneal safety and suitability screening (Pentacam HR plus Corvis ST):</strong> Three dimensional tomography with biomechanics flags hidden corneal issues, guides micro incision placement, and protects corneal clarity for long term quality vision.</p>
                  
                  <p><strong>Micro incision phaco platforms (MICS 1.8 to 2.2 mm):</strong> Smaller cuts mean less induced astigmatism, minimal tissue handling, and quick, comfortable outpatient recovery.</p>
                  
                  <p><strong>Complete laser and imaging ecosystem:</strong> YAG laser for quick PCO touch ups and advanced retinal and OCT imaging streamline postoperative care and follow ups under one roof.</p>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg mt-6">
                  <p className="text-gray-700 font-semibold" style={{ fontFamily: 'Muli, sans-serif' }}>
                    <strong>Result:</strong> Data driven planning, precise surgery, and faster visual rehabilitation. Advanced cataract care in Mumbai, personalised for your eyes.
                  </p>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Benefits of Modern Cataract Surgery
                </h2>
                <ul className="list-disc list-inside space-y-2 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Same-day discharge with quick return to daily activities.</li>
                  <li>Less post-op discomfort and faster healing.</li>
                  <li>Improved contrast sensitivity and sharper night vision for confident driving and better low-light visibility.</li>
                  <li>Choose from advanced IOLs for distance, reading, or both, reducing your need for glasses.</li>
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Take the Next Step
                </h2>
                <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Don't let cataracts limit your life. Experience the most advanced Evolution Cataract Surgery in Mumbai at Bhalanetra Eye hospital where history meets innovation, and your vision is our priority. Book your cataract screening today and find out which modern surgical option is right for you.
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

export default EvolutionCataractSurgery;