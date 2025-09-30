import React, { useState } from 'react';

const C3RTreatment = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What is C3R treatment?",
      answer: "C3R (Corneal Collagen Crosslinking with Riboflavin) is a revolutionary treatment for keratoconus that uses riboflavin (Vitamin B2) and ultraviolet light to strengthen the cornea by increasing collagen crosslinking."
    },
    {
      question: "Is ultraviolet light harmful to the eye?",
      answer: "The ultraviolet A light used in this procedure is not harmful to the eye in measured doses. The light emitting diodes used in the C3R device are of a specific wavelength that is safe, and light emission is carefully measured and calibrated prior to each treatment."
    },
    {
      question: "How is the C3R treatment performed?",
      answer: "The treatment is performed under topical anesthesia. The corneal epithelium is partially removed, riboflavin eye drops are applied for 30 minutes, then the eye is exposed to UVA light for 30 minutes. An eye pad is worn overnight and oral analgesics may be needed for 1-2 days."
    },
    {
      question: "How often will I need follow-up appointments?",
      answer: "You will be seen soon after the procedure, then at 1 month, 3 months, 6 months, and one year. Following this, annual check-ups are important to monitor your progress."
    },
    {
      question: "When can I wear contact lenses again after C3R?",
      answer: "You may return to wearing contact lenses after one month. Your lenses may need to be changed if your cornea changes shape following the treatment."
    },
    {
      question: "Who is a good candidate for C3R treatment?",
      answer: "C3R is suitable for patients with progressive keratoconus who want to halt or slow the progression of the condition. It's most effective when performed in the earlier stages of keratoconus."
    },
    {
      question: "What are the benefits of C3R over other treatments?",
      answer: "C3R is a less invasive procedure that leads to rapid recovery and reduces risks of sight-threatening complications like hemorrhaging, infection, and wound rupture compared to more invasive surgical options."
    },
    {
      question: "Is C3R treatment painful?",
      answer: "The treatment is performed under topical anesthesia, so you won't feel pain during the procedure. Some discomfort may occur for the first 1-2 days after treatment, which can be managed with oral pain medications."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div>
      {/* Hero Section */}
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
                  Corneal Treatments
                </h3>
                <ul className="space-y-3">
                  
                  <li>
                    <a href="/services/keratoconus" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Keratoconus
                    </a>
                  </li>
                  <li>
                    <a href="/services/c3r" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      C3R Cross Linking
                    </a>
                  </li>
                  <li>
                    <a href="/services/corneal-transplants" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Corneal Transplants
                    </a>
                  </li>
                  
                 
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div id="c3r-treatment" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  C3R - TREATMENT FOR KERATOCONUS
                </h1>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Keratoconus is a non-inflammatory, self-limiting ectasia of the axial portion of the cornea. It is characterized by progressive thinning and steepening of the central cornea. As the cornea steepens and thins, the patient experiences a decrease in vision which can be mild or severe depending on the amount of affected corneal tissue.
                </p>
                
                <img 
                  src="/images/C3R-img1.jpg" 
                  alt="Normal Cornea vs Keratoconus" 
                  className="float-right ml-6 mb-4 w-80 h-auto object-cover rounded-lg shadow-lg"
                />
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Typically, vision loss can be corrected early with spectacles; later, irregular astigmatism requires optical correction with rigid contact lenses. Contact lenses provide a uniform refracting surface and therefore improve vision. Contact lenses can improve vision, however can also scar the cornea. Patients should be informed upon diagnosis that they will likely require contact lenses eventually.
                </p>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  The latest revolutionary Keratoconus treatment is C3R (Corneal Collagen Crosslinking with Riboflavin) that has been proven to strengthen the weak corneal structure by increasing collagen crosslinking, which are the natural "anchors" within the cornea. These anchors are responsible for preventing the cornea from bulging out and becoming steep and irregular, consequence of advanced Keratoconus.
                </p>
                
                <div className="clear-both"></div>
              </div>

              <div id="what-is-collagen-crosslinking" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  WHAT IS COLLAGEN CROSS-LINKING?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Collagen cross-linking is a new treatment for keratoconus which uses a photosensitizing agent, riboflavin (Vitamin B2) and ultraviolet light (UVA, 365 nm) exposure. Ultraviolet light is used to promote increased cross-linking between collagen fibres within the cornea.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  This less invasive procedure leads to rapid recoveries and reduces the risks of sight threatening complications like hemorrhaging, infection and wound rupture.
                </p>
              </div>

              <div id="how-treatment-done" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  HOW IS THE TREATMENT DONE?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  The treatment is performed under topical anesthesia. The skin (epithelium) of the surface of the cornea is partially scratched, followed by application of Riboflavin eye drops for 30 minutes. The eye is then exposed to UVA light for 30 minutes.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  After the treatment, antibiotic ointment is applied and an eye-pad is worn overnight until the next day when the surface of the eye has healed. Oral analgesics are required for the first 1-2 days.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  A common disease that can cause damage to this inner layer of the cornea is Fuchs' Corneal Dystrophy. This inherited eye disease causes the cornea to swell, opacify and distort vision.
                </p>
              </div>

              <div id="is-uv-light-harmful" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  IS ULTRAVIOLET LIGHT HARMFUL?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Ultraviolet A light used in this procedure is not harmful to the eye in measured doses. The light emitting diodes used in the C3R device is of a wavelength that is not harmful. Furthermore, light emission is carefully measured and calibrated prior to each treatment.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  C3R is an outpatient procedure. No hospitalization is required. The entire treatment, including preparation, usually takes between 45 and 60 minutes.
                </p>
              </div>

              <div id="follow-up-care" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  HOW OFTEN WILL I NEED TO BE FOLLOWED?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  You will be seen soon after the procedure to remove the contact lens and you will remain on eye drops for a few weeks. You will be seen at 1 month, 3 months, 6 months and one year.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Following this it is important that you be seen on an annual basis to monitor the long-term effects of the treatment and ensure optimal corneal health.
                </p>
              </div>

              <div id="contact-lenses-after-treatment" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  WHEN CAN I WEAR CONTACT LENSES AGAIN?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  You may return to wearing lenses after one month. Your lenses may need to be changed if your cornea changes shape following the C3R treatment.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Your eye care specialist will evaluate your corneal shape and vision during follow-up visits to determine if lens adjustments are necessary for optimal visual correction.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  BENEFITS OF C3R TREATMENT
                </h2>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Strengthens corneal structure:</strong> Increases collagen cross-linking by up to 300%, providing better corneal stability.</li>
                  <li><strong>Halts progression:</strong> Stops or significantly slows the progression of keratoconus.</li>
                  <li><strong>Minimally invasive:</strong> Less invasive than corneal transplant surgery with faster recovery.</li>
                  <li><strong>Outpatient procedure:</strong> No hospitalization required, treatment completed in about an hour.</li>
                  <li><strong>Reduces complications:</strong> Lower risk of sight-threatening complications compared to surgical alternatives.</li>
                  <li><strong>Preserves vision:</strong> Helps maintain current vision levels and may prevent further deterioration.</li>
                  <li><strong>Safe and proven:</strong> Established treatment with excellent safety profile when performed by experienced specialists.</li>
                </ul>
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  At Bhalanetra Eye hospital, our experienced corneal specialists provide comprehensive C3R treatment with state-of-the-art equipment and personalized care for optimal outcomes.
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

export default C3RTreatment;