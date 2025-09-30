import React, { useState } from 'react';

const CornealTransplants = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What is a corneal transplant and why might I need one?",
      answer: "A Corneal Transplant is a surgical procedure where the damaged cornea is replaced with healthy donor tissue. This helps in regaining clear vision and reducing discomfort caused by corneal diseases like keratoconus, corneal scarring, swelling, ulcers, or complications from previous eye surgery."
    },
    {
      question: "What are the different types of corneal transplant surgery in Mumbai?",
      answer: "Different techniques include Penetrating Keratoplasty (PK) for full thickness replacement, DSEK/DMEK (Endothelial Keratoplasty) for inner corneal layers, and Lamellar Keratoplasty for front layers. The type depends on your specific condition and extent of damage."
    },
    {
      question: "How do I know if I would benefit from a corneal transplant?",
      answer: "A corneal transplant is normally indicated when your damaged cornea interferes with daily activities important to you or causes significant constant pain not treatable by other means. Our specialists at Bhalanetra Eye Hospital will evaluate your specific case."
    },
    {
      question: "What is the success rate of corneal transplants in Mumbai?",
      answer: "The overall success rate is above 85%, though it can vary from 50% to 95% depending on the condition being treated. At Bhalanetra Eye Hospital, our success rates exceed national averages due to our expertise and careful patient selection."
    },
    {
      question: "How is corneal transplant surgery performed?",
      answer: "Corneal transplants are generally done under local anaesthetic. The surgery takes approximately 30 minutes with no overnight hospital stay required. You'll arrive 1.5 hours in advance on treatment day."
    },
    {
      question: "What is the cost of corneal transplant in Mumbai?",
      answer: "The cost depends on the type of transplant, patient's condition, technology used, and post-surgery care requirements. At Bhalanetra Eye Hospital, we provide affordable packages with insurance support and customized treatment plans."
    },
    {
      question: "How long is the healing time after corneal transplant?",
      answer: "Healing time varies for everyone. Expect moderate discomfort for up to 3 weeks. Full thickness transplants can take up to 1 year to heal, while DMEK and DSAEK usually show visual improvement in a few weeks to months."
    },
    {
      question: "What do I need to do before and after corneal transplant surgery?",
      answer: "You'll start antibiotic drops 3 days before surgery and continue steroid drops long-term. After surgery, avoid heavy lifting and strenuous activity for 1 month. Following drop instructions is essential for transplant function and success."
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
                  Corneal Treatment in Mumbai
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/services/keratoconus" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Keratoconus Treatment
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
              <div id="corneal-transplants" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Corneal Transplant in Mumbai - Restore Clear Vision with Expert Care
                </h1>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  A healthy cornea is essential for clear vision. When the cornea becomes scarred, swollen, or damaged due to injury, infection, or conditions like keratoconus, it can lead to blurry or distorted eyesight. In such cases, a <strong>Corneal Transplant (Keratoplasty)</strong> may be required to restore vision and improve eye health.
                </p>
              </div>

              <div id="what-is-corneal-transplant" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  What is Corneal Transplant?
                </h2>
                
                <img 
                  src="/images/Corneal-Transplants.jpg" 
                  alt="Corneal Transplant in Mumbai - Advanced Surgery" 
                  className="float-right ml-6 mb-4 w-80 h-auto object-cover rounded-lg shadow-lg"
                />
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  A <strong>Corneal Transplant</strong> is a surgical procedure where the damaged cornea is replaced with healthy donor tissue. This helps in regaining clear vision and reducing discomfort caused by corneal diseases.
                </p>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Common conditions that may require a corneal transplant include:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Keratoconus (progressive thinning of the cornea)</li>
                  <li>Corneal scarring from infections or injury</li>
                  <li>Swelling of the cornea (corneal edema)</li>
                  <li>Corneal ulcers</li>
                  <li>Complications from previous eye surgery</li>
                </ul>
                
                <div className="clear-both"></div>
              </div>

              <div id="types-of-transplant" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Types of Corneal Transplant Surgery
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Depending on the severity of the damage, different techniques may be recommended:
                </p>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Penetrating Keratoplasty (PK)</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Full thickness corneal replacement for advanced conditions with severe scarring.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>DSEK/DMEK (Endothelial Keratoplasty)</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Replacement of only the inner corneal layers, ideal for conditions like Fuchs' dystrophy.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Lamellar Keratoplasty (DALK)</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Replacement of the front layers of the cornea while preserving the healthy endothelium.</p>
                  </div>
                </div>
                
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Each technique is chosen based on the patient's condition to ensure the best results.
                </p>
              </div>

              <div id="benefits" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Benefits of Corneal Transplant Surgery
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Undergoing a corneal transplant can bring multiple advantages, such as:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Improved Vision:</strong> Helps regain clear and sharp eyesight</li>
                  <li><strong>Reduced Pain:</strong> Relieves discomfort caused by corneal swelling or injury</li>
                  <li><strong>Better Eye Health:</strong> Prevents further complications linked to corneal damage</li>
                  <li><strong>Enhanced Quality of Life:</strong> Makes daily activities like reading, driving, and working more comfortable</li>
                  <li><strong>Long-Term Results:</strong> With proper care, transplanted corneal tissue can last for many years</li>
                </ul>
              </div>

              <div id="surgery-procedure" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  How is Corneal Transplant Surgery Performed?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Corneal transplants are generally done under local anaesthetic. With full thickness transplants, the damaged cornea is removed through a process called trephination and replaced with a donor cornea. The transplant is then secured using tiny stitches about 1/3 the thickness of a human hair.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Partial thickness transplants replace only certain layers, leave the rest intact and use fewer stitches. On treatment day, you will be instructed to arrive at the hospital about 1.5 hours in advance and the surgery will take approximately 30 minutes. No overnight hospital stay is required.
                </p>
              </div>

              <div id="preparing-surgery" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Preparing for Corneal Transplant Surgery
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Before undergoing surgery, your eye specialist will:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Conduct a detailed eye examination</li>
                  <li>Review your medical and ocular history</li>
                  <li>Suggest necessary tests to assess corneal health</li>
                  <li>Advise on lifestyle adjustments before surgery (such as avoiding certain medications or arranging for post-surgery assistance)</li>
                </ul>
              </div>

              <div id="cost" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Corneal Transplant Surgery Cost in Mumbai
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  The cost of a <strong>Corneal Transplant in Mumbai</strong> depends on several factors, including:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Type of transplant performed (full thickness or partial)</li>
                  <li>Condition and health of the patient's eye</li>
                  <li>Technology and surgical techniques used</li>
                  <li>Post-surgery care and follow-up requirements</li>
                </ul>
                
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Your eye specialist will guide you on the most suitable treatment plan and explain all aspects of the procedure in detail.
                </p>
              </div>

              <div id="complications" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Success Rates and Possible Complications
                </h2>
                
                <img 
                  src="/images/Corneal-possible-complications.jpg" 
                  alt="Corneal Transplant Success Rates Mumbai" 
                  className="float-right ml-6 mb-4 w-80 h-auto object-cover rounded-lg shadow-lg"
                />
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  The success rate of corneal transplants has drastically improved in the last 30 years. Today, the overall success rate is above 85%. However, it can vary from 50% to 95% depending on the condition being treated.
                </p>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Corneal transplants remain a serious surgery with certain risks that you should be aware of. The primary risks are rejection and infection which are minimized with the use of antibiotic and steroid drops. Other less common complications include bleeding, swelling, glaucoma and retinal detachment. Fortunately, the majority of complications are treatable and have good outcomes.
                </p>
                
                <div className="clear-both"></div>
              </div>

              <div id="aftercare-recovery" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Aftercare and Recovery
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Post-surgery care plays a vital role in ensuring successful recovery. Patients are advised to:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Use prescribed eye drops regularly</li>
                  <li>Wear protective eyewear to avoid injury or infection</li>
                  <li>Avoid strenuous activities for a few weeks</li>
                  <li>Attend all scheduled follow-up visits</li>
                </ul>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Healing time is different for everyone. You can expect to have moderate discomfort, irritation and redness for up to 3 weeks. Healing of a full thickness transplant can take up to 1 year. Visual improvement with DMEK and DSAEK usually occurs in a few weeks to months.
                </p>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Vision improvement may take a few weeks to months, depending on the type of corneal transplant. With proper care and guidance, patients can expect significant improvement in clarity and quality of vision.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Why Choose Bhalanetra Eye Hospital for Corneal Transplant in Mumbai?
                </h2>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Experienced Corneal Specialists & Eye Surgeons:</strong> Our team has extensive expertise in all types of corneal transplant procedures</li>
                  <li><strong>State-of-the-art Operation Theaters:</strong> We use the latest surgical techniques and advanced equipment for optimal outcomes</li>
                  <li><strong>Advanced Transplant Techniques (DMEK/DSEK/PK):</strong> Complete range of modern corneal transplant options</li>
                  <li><strong>High Success Rate with Faster Recovery:</strong> Our success rates exceed national averages due to careful patient selection and expert care</li>
                  <li><strong>Affordable Packages & Insurance Support:</strong> Customized treatment plans to meet your specific needs and budget</li>
                  <li><strong>Quality Donor Tissue:</strong> We work with certified eye banks to ensure the highest quality donor corneas</li>
                  <li><strong>Comprehensive Long-term Follow-up:</strong> We provide ongoing care to ensure the best possible long-term outcomes</li>
                </ul>
              </div>

              {/* FAQ Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Frequently Asked Questions - Corneal Transplant in Mumbai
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

              <div className="mb-8 bg-blue-50 p-6 rounded-lg">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Book a Consultation
                </h2>
                <p className="text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  If you are experiencing cloudy or blurred vision due to corneal damage, consult our eye specialists today. A <strong>Corneal Transplant in Mumbai</strong> can help restore your vision and improve your quality of life.
                </p>
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <strong>Contact us to schedule your consultation today and take the first step toward clearer vision.</strong>
                </p>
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

export default CornealTransplants;