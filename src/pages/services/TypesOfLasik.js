import React, { useState } from 'react';

const TypesOfLasik = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What's the difference between bladeless LASIK and traditional LASIK?",
      answer: "Traditional LASIK uses a mechanical microkeratome blade to create the corneal flap, while bladeless LASIK (femtosecond laser) creates the flap using precise laser technology. Bladeless LASIK offers greater precision, reduced risk of complications, and faster healing."
    },
    {
      question: "How do I decide which type of LASIK is right for me?",
      answer: "The best LASIK type depends on your eye condition, corneal thickness, lifestyle, and budget. Our specialists will conduct comprehensive eye exams and discuss your goals to recommend the most suitable option for you."
    },
    {
      question: "Can both eyes be treated on the same day?",
      answer: "Yes, both eyes are typically treated during the same session. The entire procedure usually takes under 15 minutes for both eyes, making it convenient and efficient."
    },
    {
      question: "How soon can I resume screen time after LASIK?",
      answer: "Most patients can resume light screen time within 24-48 hours after surgery. However, we recommend taking frequent breaks and using lubricating eye drops to prevent dryness during the initial healing period."
    },
    {
      question: "Is LASIK permanent or will my vision change later?",
      answer: "LASIK provides permanent correction of your current prescription. However, natural age-related changes like presbyopia (after age 40) may still occur. The vast majority of patients maintain their improved vision for years."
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
                  More About LASIK
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/services/lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is Lasik ?
                    </a>
                  </li>
                  <li>
                    <a href="/services/types-of-lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Types of Lasik
                    </a>
                  </li>
                  <li>
                    <a href="/services/femtolasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is Femtolasik ?
                    </a>
                  </li>
                  <li>
                    <a href="/services/custom-lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Custom Lasik
                    </a>
                  </li>
                  <li>
                    <a href="/services/am-i-suitable-for-lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Am I Suitable for Lasik ?
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div id="types-of-lasik" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  TYPES OF LASIK LASER EYE TREATMENTS
                </h1>
                <p className="text-gray-700 mb-8 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Choosing the right Lasik Laser Eye Surgery depends on your eye condition, lifestyle, and desired results. Factors like your specific vision problem (myopia, hyperopia, astigmatism), corneal thickness, lifestyle habits (such as sports or frequent night driving), desired recovery speed and comfort, and budget also play an important role in selecting the most suitable LASIK type. At Bhalanetra Eye hospital, Mumbai, we offer the latest and safest LASIK laser eye treatments. Here's a simple guide to help you understand the types of LASIK so you can make an informed decision.
                </p>
              </div>

              {/* Conventional LASIK */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  1 COVENTIONAL LASIK SURGERY
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Conventional LASIK, also known as Standard LASIK, is a widely performed Lasik Laser Eye Surgery that uses a mechanical microkeratome blade to create a corneal flap, followed by an excimer laser to reshape the cornea. It offers a quick, effective, and cost-friendly vision correction option, with prices starting from ₹35,000 for both eyes at Bhalanetra Eye hospital.
                </p>
                
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>How It Works</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Numbing eye drops are applied to ensure comfort.</li>
                  <li>The microkeratome blade creates a thin, precise corneal flap.</li>
                  <li>An excimer laser reshapes the cornea to correct your prescription.</li>
                  <li>The flap is gently placed back without stitches.</li>
                </ul>
                
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>Ideal Candidates</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Adequate corneal thickness.</li>
                  <li>Stable prescription for at least 12 months.</li>
                  <li>No pre-existing eye diseases.</li>
                </ul>
                
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>Recovery & Results</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Surgery time: Under 15 minutes for both eyes.</li>
                  <li>Clearer vision usually within 24 hours.</li>
                  <li>Resume normal activities in 1-2 days.</li>
                </ul>
              </div>

              {/* Optimized LASIK */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  2. OPTIMIZED LASIK SURGERY
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Wavefront-Optimized LASIK is an advanced Lasik Laser Eye Surgery designed to maintain the cornea's natural curvature while correcting vision errors. Using specialized laser algorithms, it reduces the risk of night vision problems such as glare and halos. At Bhalanetra Eye hospital, prices start from ₹45,000 for both eyes.
                </p>
                
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>How It Works</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Numbing eye drops are applied for a painless experience.</li>
                  <li>A microkeratome or femtosecond laser creates a corneal flap.</li>
                  <li>The excimer laser uses wavefront-optimized profiles to reshape the cornea, minimizing higher-order aberrations.</li>
                  <li>The flap is repositioned without stitches.</li>
                </ul>
                
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>Ideal Candidates</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Stable prescription for at least 12 months.</li>
                  <li>Patients seeking sharper vision and reduced risk of glare or halos.</li>
                  <li>Adequate corneal thickness and healthy eyes.</li>
                </ul>
                
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>Recovery & Results</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Surgery time: Around 15 minutes for both eyes.</li>
                  <li>Noticeable vision improvement within 24 hours.</li>
                  <li>Most patients resume normal activities in 1-2 days with enhanced clarity, especially in low-light conditions.</li>
                </ul>
              </div>

              {/* Customized LASIK */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  3. CUSTOMIZED LASIK SURGERY
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Wavefront-Guided LASIK is the most advanced form of Lasik Laser Eye Surgery, designed to correct both your prescription and subtle optical imperfections (higher-order aberrations) that basic LASIK or glasses cannot address. This results in exceptionally clear, high-definition vision. At Bhalanetra Eye hospital, prices start from ₹55,000 for both eyes.
                </p>
                
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>How It Works</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Detailed wavefront aberrometry scans your eye, mapping exactly how light travels through it.</li>
                  <li>This data creates a custom treatment plan tailored to your unique optical profile.</li>
                  <li>A femtosecond laser creates a precise corneal flap.</li>
                  <li>The excimer laser reshapes the cornea based on your personalized map, correcting both refractive errors and tiny imperfections.</li>
                  <li>The flap is gently repositioned without stitches.</li>
                </ul>
                
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>Ideal Candidates</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Patients seeking the sharpest possible vision, even in challenging conditions like night driving.</li>
                  <li>Those with visual disturbances such as glare, halos, or reduced contrast sensitivity.</li>
                  <li>Stable prescription and healthy eyes with adequate corneal thickness.</li>
                </ul>
                
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>Recovery & Results</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Procedure time: Around 15 minutes for both eyes.</li>
                  <li>Clear, crisp vision often within 24 hours.</li>
                  <li>Enhanced clarity, contrast, and low-light performance, often exceeding results from standard LASIK.</li>
                </ul>
              </div>

              {/* NIDEK Technology */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  4. NIDEK Technology 
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  NIDEK technology is not a LASIK type but an advanced diagnostic system that ensures your Lasik Laser Eye Surgery is planned with maximum safety and precision. At Bhalanetra Eye hospital, all LASIK patients benefit from this technology at no additional cost.
                </p>
                
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>How It Works</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>High-precision diagnostic tools scan your eyes in detail during your pre-LASIK evaluation.</li>
                  <li>They measure corneal shape, curvature, thickness, and optical irregularities.</li>
                  <li>The data is used to create a personalized surgical plan tailored to your exact eye structure.</li>
                  <li>This technology helps detect even the smallest issues, reducing risks and improving treatment accuracy.</li>
                </ul>
                
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>Ideal Candidates</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Every LASIK patient at Bhalanetra Eye hospital, regardless of the LASIK type chosen.</li>
                  <li>Particularly valuable for patients with borderline corneal thickness or complex prescriptions.</li>
                </ul>
                
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>Recovery & Results</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>No downtime, as this is a diagnostic step before surgery.</li>
                  <li>Ensures your LASIK treatment is as accurate, safe, and effective as possible.</li>
                  <li>Contributes to clearer vision, reduced side effects, and long-term stability of results.</li>
                </ul>
              </div>

              <div className="mb-8">
                <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  At Bhalanetra Eye hospital, we offer the safest and most advanced options for Lasik Eye Treatment in Mumbai. Whether you need basic correction or a customized solution, we'll guide you toward the best Lasik Treatment in Mumbai based on your vision needs.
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

export default TypesOfLasik;