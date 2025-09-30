import React, { useState } from 'react';

const OculoplastyClinic = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What is oculoplastic surgery, and who needs it?",
      answer: "Oculoplastic surgery focuses on treating conditions related to the area around the eyes such as the eyelids, orbit (bones behind the eye), and tear drainage system. It includes both cosmetic and reconstructive procedures. People who need it include those with droopy eyelids, blocked tear ducts, eye socket problems, eyelid disorders, or those seeking cosmetic enhancements around the eyes."
    },
    {
      question: "Is oculoplastic surgery painful?",
      answer: "Most oculoplastic procedures are performed under local anesthesia with sedation, making them comfortable for patients. Post-operative discomfort is typically mild and manageable with prescribed medications. Your surgeon will provide detailed pain management instructions and ensure your comfort throughout the process."
    },
    {
      question: "How long does it take to recover from eyelid surgery?",
      answer: "Recovery time varies depending on the specific procedure. Generally, initial swelling and bruising subside within 1-2 weeks, and most patients can return to normal activities within 7-10 days. Complete healing and final results may take several weeks to a few months, depending on the complexity of the surgery."
    },
    {
      question: "Will I need to stay in the hospital after the surgery?",
      answer: "Most oculoplastic procedures are performed on an outpatient basis, meaning you can go home the same day. However, more complex orbital surgeries or cases requiring general anesthesia may require overnight observation. Your surgeon will discuss the specific requirements for your procedure during consultation."
    },
    {
      question: "How do I know if I need a cosmetic or medical procedure?",
      answer: "The distinction depends on whether the condition affects function or is primarily aesthetic. Medical procedures address functional issues like vision obstruction from droopy eyelids, blocked tear ducts, or eyelid malpositions. Cosmetic procedures focus on appearance enhancement. During consultation, your oculoplastic surgeon will evaluate both functional and aesthetic aspects to recommend the most appropriate treatment."
    },
    {
      question: "What conditions does oculoplastic surgery treat?",
      answer: "Oculoplastic surgery treats eyelid disorders (ptosis, tumors, malpositions), orbital conditions (thyroid eye disease, fractures, tumors), lacrimal system problems (blocked tear ducts, punctal issues), trauma-related injuries, and cosmetic concerns around the eyes. Each condition requires specialized evaluation and treatment planning."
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
                  OCULOPLASTIC SURGERY
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="#what-is-oculoplastic" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is Oculoplastic Surgery?
                    </a>
                  </li>
                  <li>
                    <a href="#eyelid-disorders" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Eyelid Disorders
                    </a>
                  </li>
                  <li>
                    <a href="#orbital-conditions" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Orbital Conditions
                    </a>
                  </li>
                  <li>
                    <a href="#lacrimal-conditions" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Tear Drainage Conditions
                    </a>
                  </li>
                  <li>
                    <a href="#cosmetic-surgery" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Cosmetic Surgery
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div id="what-is-oculoplastic" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  WHAT IS OCULOPLASTIC SURGERY?
                </h1>
                
                <p className="text-gray-700 mb-4 leading-relaxed text-lg" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Oculoplastic surgery focuses on treating conditions related to the area around the eyes such as the eyelids, the bones behind the eye called the orbit and the tear drainage system. It includes both cosmetic and reconstructive procedures that aim to restore function, improve appearance, or both.
                </p>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  This type of surgery is performed by a specially trained ophthalmologist known as an oculoplastic surgeon. They combine the delicate techniques of eye surgery with the precision of cosmetic and reconstructive procedures. They handle issues ranging from droopy eyelids, blocked tear ducts, eye socket problems, to cosmetic enhancements around the eyes.
                </p>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Because of the intricate structures involved, oculoplastic surgery is considered a highly specialized field. It requires a detailed understanding of both eye health and facial anatomy. If you are planning to get oculoplastic surgery in Mumbai, it's important to consult a trained and experienced specialist who understands both the medical and aesthetic aspects of the procedure.
                </p>
              </div>

              <div id="eyelid-disorders" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  EYELID DISORDERS WE TREAT
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Oculoplastic surgery can help manage a range of conditions affecting the eyelids. These issues can be present from birth, caused by injury, or develop over time due to aging or other health conditions. Some of the common eyelid problems we treat include:
                </p>
                
                <div className="float-right ml-6 mb-4 max-w-sm">
                  <img 
                    src="/images/ectropion-entropion-img (2).webp" 
                    alt="Ectropion and Entropion conditions" 
                    className="w-full h-auto object-cover rounded-lg shadow-lg"
                  />
                </div>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  PTOSIS
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Drooping of the upper eyelid that may affect vision.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  CONGENITAL MALFORMATIONS
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Eyelid abnormalities present from birth.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  TRAUMA
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Injuries or cuts around the eyelids that may need surgical repair.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  TUMORS
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Including growths on the eyelid, some of which may be cancerous.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  MALPOSITIONS
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Conditions like entropion (eyelid turns inward) and ectropion (eyelid turns outward), which can cause discomfort and affect eye health.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  STYES (CHALAZIA)
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Painful or recurring lumps in the eyelid.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  BLEPHAROSPASM
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Uncontrolled eyelid twitching or blinking.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  EYELASH ABNORMALITIES
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Issues where lashes grow in the wrong direction or irritate the eye. Each condition is approached with care, ensuring both function and appearance are considered during treatment.
                </p>
              </div>

              <div id="orbital-conditions" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  ORBITAL CONDITIONS WE TREAT
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Oculoplastic surgery in Mumbai at Bhalanetra Eye hospital also covers problems that affect the orbit—the bony area around the eye. These conditions can be complex and often require careful, specialized care. We manage a variety of orbital issues, including:
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  THYROID EYE DISEASE (GRAVES' DISEASE)
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  A condition that can cause bulging eyes, discomfort, or vision problems due to thyroid imbalance.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  ORBITAL INFLAMMATORY CONDITIONS
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Inflammation in the tissues around the eye, which may lead to pain, swelling, or visual changes.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  ORBITAL TUMORS
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Growths that may affect the structure or function of the eye and surrounding tissues.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  FRACTURES
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Injuries to the bones around the eye, often from trauma, that may need surgical repair.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  ENUCLEATION AND SOCKET CARE
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Surgical removal of the eye when necessary, along with care and reconstruction of the eye socket (anophthalmic socket) for comfort and appearance. We manage every case with attention to both medical needs and personal well-being, ensuring patients receive the support they need at each step.
                </p>
              </div>

              <div id="lacrimal-conditions" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  LACRIMAL (TEAR DRAINAGE) CONDITIONS WE TREAT
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Tear-related problems can cause constant discomfort and affect daily life. We manage a range of lacrimal system issues with careful attention to both function and relief. We provide care for the following conditions:
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  NASOLACRIMAL DUCT OBSTRUCTION
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  A blocked tear duct that can lead to frequent tearing or infections.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  PUNCTAL MALPOSITION OR STENOSIS
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  When the tear drain opening is in the wrong position or too narrow to function properly.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  LACRIMAL TRAUMA
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Injuries to the tear drainage system that may require surgical repair.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  TUMORS IN THE LACRIMAL AREA
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Unusual growths affecting tear production or drainage.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  UNEXPLAINED TEARING
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Persistent tearing without a clear cause, which may need a thorough evaluation.
                </p>
              </div>

              <div id="cosmetic-surgery" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  COSMETIC OCULOPLASTIC SURGERY
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Cosmetic oculoplastic surgery focuses on improving the appearance of the area around the eyes including the eyelids, under-eye region, and surrounding facial features. These procedures help enhance a person's natural look while maintaining the delicate balance of function and aesthetics.
                </p>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Our oculoplastic service offers a range of options, from non-invasive treatments to surgical procedures, all tailored to suit individual needs. Whether it's addressing under-eye bags, drooping eyelids, or fine lines, each patient is given a thorough, private evaluation. The goal is always the same - to achieve subtle and natural looking results that help you feel confident.
                </p>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  If you are looking for the best oculoplastic specialist Mumbai, our team brings the right mix of skill, experience, and aesthetic sense to deliver outcomes that look and feel right for you. People often seek consultations for issues such as drooping or tired-looking upper eyelids, excess skin on the eyelids, puffy eyelid bags, fine lines and wrinkles around the eyes, and complications from previous eyelid surgery.
                </p>
              </div>

              <div id="why-choose-us" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  WHY CHOOSE BHALANETRA EYE HOSPITAL?
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  At Bhalanetra Eye hospital, our Oculoplastic Surgery Service offers expert care for both children and adults dealing with conditions affecting the eyelids, tear ducts, and eye sockets. Each patient is carefully evaluated to ensure the most appropriate treatment is provided, whether for functional or cosmetic needs.
                </p>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  What sets us apart is our team-based approach. When required, we collaborate with specialists from dermatology, plastic surgery, ENT, endocrinology, radiology, neurosurgery, and ocular health to ensure a well-rounded, comprehensive plan for your care.
                </p>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  If you're looking for the best oculoplastic specialist Mumbai, you'll find experienced and caring professionals here who focus on both precision and patient comfort. Our Ophthalmology Department in Santacruz, Mumbai is equipped with modern technology to ensure safe procedures and reliable results. We look forward to welcoming you and being a trusted part of your eye care journey.
                </p>
              </div>

              {/* FAQ Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  FAQS - OCULOPLASTIC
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
                  GET A CALLBACK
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
                    SUBMIT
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

export default OculoplastyClinic;