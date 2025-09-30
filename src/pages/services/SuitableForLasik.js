import React, { useState } from 'react';

const SuitableForLasik = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "Can I get LASIK if my eye number keeps changing?",
      answer: "For LASIK safety, your prescription should be stable for at least 12 months. If your eye power is still changing, we recommend waiting until it stabilizes. Our specialists can help determine when your prescription has become stable enough for surgery."
    },
    {
      question: "What is the minimum and maximum age for LASIK?",
      answer: "The minimum age for LASIK is 18 years, as vision needs to be stable. There's no strict maximum age limit, but candidacy depends on overall eye health. Many patients in their 40s, 50s, and beyond successfully undergo LASIK if their eyes are healthy."
    },
    {
      question: "Can LASIK fix both distance and reading vision?",
      answer: "LASIK primarily corrects distance vision (myopia, hyperopia, astigmatism). For patients over 40 with presbyopia (reading difficulties), we offer options like monovision LASIK or multifocal treatments to address both distance and near vision needs."
    },
    {
      question: "Is LASIK safe for people with high power or very thick glasses?",
      answer: "LASIK can safely treat a wide range of prescriptions, including high myopia and hyperopia. However, very high prescriptions may be better suited for alternative procedures like ICL (Implantable Collamer Lens). Our evaluation will determine the safest option for your specific prescription."
    },
    {
      question: "Will I need glasses again after LASIK treatment in Mumbai?",
      answer: "Most patients achieve 20/20 vision or better and don't need glasses for daily activities. However, you may still need reading glasses after age 40-45 due to natural presbyopia, and some patients may need glasses for certain activities like night driving."
    },
    {
      question: "Can LASIK be done on both eyes on the same day?",
      answer: "Yes, LASIK is typically performed on both eyes during the same session for convenience and faster recovery. The entire procedure takes about 15 minutes for both eyes, and treating both eyes together allows for better visual balance during healing."
    },
    {
      question: "How soon after LASIK can I return to work?",
      answer: "Most patients can return to work within 24-48 hours after LASIK. If your job involves computer work, you may need to take frequent breaks initially. Jobs requiring heavy physical labor or exposure to dust may require a few more days off."
    },
    {
      question: "Is LASIK suitable for people with dry eyes?",
      answer: "Mild dry eyes can often be treated before LASIK to make you a suitable candidate. However, severe dry eye syndrome may disqualify you from LASIK. We have alternative procedures like SMILE that may be better for patients with dry eye concerns."
    },
    {
      question: "Can I undergo LASIK after cataract surgery?",
      answer: "Yes, LASIK can sometimes be performed after cataract surgery to fine-tune vision. However, the timing and suitability depend on your specific eye condition and healing. Our specialists will evaluate whether LASIK or other options are best for post-cataract vision correction."
    },
    {
      question: "Does LASIK have any long-term side effects?",
      answer: "LASIK has an excellent long-term safety record. Most side effects like dry eyes or halos are temporary. Serious long-term complications are rare (less than 1%). The most common long-term consideration is natural age-related vision changes after 40-45."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div>
    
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
              <div id="suitable" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  AM I SUITABLE FOR LASIK?
                </h1>
                <h2 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Your First Step to a Clear, Glasses-Free Life
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  LASIK is one of the safest and most effective ways to achieve clear vision without glasses or contact lenses. At Bhalanetra Eye hospital, many patients visit unsure if they qualify for LASIK, often worried about safety or possible side effects.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Most leave pleasantly reassured after a quick, thorough suitability check that explains exactly what's best for their eyes. Using advanced diagnostic tools like OPD-Scan III, Pentacam, and OCT cornea imaging, our LASIK specialists provide accurate, personalized recommendations.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  We regularly help people who are tired of foggy glasses in Mumbai's monsoon, contact lens dryness during long work hours, or glare while driving at night. In just a 30-40 minute eye check-up, our specialists can tell you whether you are suitable for LASIK treatment or not. For busy professionals, students, and international visitors, our streamlined LASIK screening offers maximum convenience, minimal appointments, faster answers, and no compromise on safety or precision.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  STEPS TO FIND OUT IF YOU ARE SUITABLE FOR LASIK
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  You might be a good candidate for Lasik Laser Eye Surgery if you go through a suitability check that covers these steps:
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Step 1: Understanding You and Your Vision Requirements</h3>
                    <p className="text-gray-700 mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>Before starting any tests, our specialists take time to learn about your:</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li><strong>Lifestyle</strong> – Do you drive at night often, spend long hours at a computer, or play outdoor sports?</li>
                      <li><strong>Concerns</strong> – Are you worried about dry eye syndrome, large pupils, or thin corneas?</li>
                      <li><strong>Expectations</strong> – Do you want sharper night vision clarity, spectacle independence, or reduced glare?</li>
                    </ul>
                    <p className="text-gray-700 mt-3" style={{ fontFamily: 'Muli, sans-serif' }}>This conversation ensures your LASIK plan is tailored to your requirements.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Step 2: Advanced LASIK Eye Check-Up</h3>
                    <p className="text-gray-700 mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>We use some of the most advanced eye-testing technology in India, equipment that many hospitals don't have under one roof to check if your eyes are healthy and strong enough for LASIK.</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li><strong>Vision Check</strong> - We measure your exact glasses power and make sure your number is stable before going ahead.</li>
                      <li><strong>Cornea Scan</strong> - A quick, painless scan maps the surface of your eye to look for even tiny irregularities. This helps us plan the most accurate and safe laser treatment for you.</li>
                      <li><strong>Cornea Thickness Test</strong> - We check how thick your cornea is, because certain thickness levels are needed for safe LASIK.</li>
                      <li><strong>Detailed 3D Eye Map</strong> - This creates a full picture of the front and back of your eye, so we can spot any hidden conditions early and choose the safest approach.</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Step 3: Choosing the Best LASIK Option for You</h3>
                    <p className="text-gray-700 mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>After reviewing your results, we recommend the safest and most effective option for you:</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li><strong>Personalised Recommendation</strong> – We match the treatment to your eye shape, vision needs, and lifestyle, ensuring you get the safest and most effective result.</li>
                      <li><strong>Natural Vision Option</strong> – Some procedures are designed to give you a completely natural visual feel, so your eyes adjust quickly.</li>
                      <li><strong>Extra Clarity Option</strong> – For people who drive at night or work in low-light conditions, we can choose treatments that reduce glare and improve clarity.</li>
                      <li><strong>For Unique Eye Shapes</strong> – If your eyes have irregular curves or shapes, there are specific procedures that can still give excellent results.</li>
                      <li><strong>Safe Alternatives if LASIK Isn't Suitable</strong> – If LASIK isn't right for you, we'll guide you towards safe options like surface laser treatments or implantable lenses, so you can still enjoy life without glasses.</li>
                    </ul>
                    <p className="text-gray-700 mt-3" style={{ fontFamily: 'Muli, sans-serif' }}>If LASIK isn't the right fit, we'll suggest safe alternatives like PRK (photorefractive keratectomy) or Implantable Collamer Lens (Phakic IOL) ensuring safety is never compromised.</p>
                  </div>
                </div>
                
                <p className="text-gray-700 mt-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Tired of glasses and contact lenses? Book your Lasik Eye Treatment in Mumbai today and take the first step towards clear, effortless vision.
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

export default SuitableForLasik;