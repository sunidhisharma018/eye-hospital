import React, { useState } from 'react';

const RetinaTreatment = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What are Intravitreal Injections and how do they work?",
      answer: "Intravitreal injections are medications delivered directly into the eye to treat retinal diseases. Many target VEGF (Vascular Endothelial Growth Factor), a substance that causes abnormal blood vessel growth and leakage. These injections are performed in the office with anesthetic and antiseptic precautions, allowing patients to continue normal activities afterward."
    },
    {
      question: "What is the difference between Macugen, Avastin, and Lucentis?",
      answer: "Macugen was the first FDA-approved anti-VEGF treatment. Avastin is used off-label for retinal conditions and is cost-effective. Lucentis is the newest, most effective FDA-approved treatment for wet AMD, showing average vision improvement in clinical studies. Your retina specialist will determine which is best for your condition."
    },
    {
      question: "When is Vitrectomy surgery recommended?",
      answer: "Vitrectomy is recommended for conditions like retinal detachment, diabetic retinopathy, macular holes, eye hemorrhage, infection, or trauma. During this microsurgical procedure, the vitreous gel is removed and replaced with clear saline fluid. It's usually performed under local anesthesia with excellent success rates."
    },
    {
      question: "What is a Scleral Buckle and when is it used?",
      answer: "A scleral buckle is a special plastic material placed around the outside of the eye to help close retinal tears in patients with retinal detachment. It works by creating an indentation that brings the retinal tear closer to the eye wall, allowing it to heal. Some retinal detachments can be repaired in the office without hospitalization."
    },
    {
      question: "Are retinal treatments painful?",
      answer: "Most retinal treatments are well-tolerated. Intravitreal injections use anesthetic drops to minimize discomfort. Vitrectomy surgery is typically performed under local anesthesia. Any post-treatment discomfort is usually mild and temporary. Your comfort and safety are our primary concerns throughout treatment."
    },
    {
      question: "How many treatments will I need?",
      answer: "Treatment frequency varies by condition and individual response. Intravitreal injections often require a series of treatments, with some patients needing ongoing maintenance injections. Surgical procedures like vitrectomy are typically one-time treatments. Your retina specialist will create a personalized treatment plan based on your specific needs."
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
                <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Times, "Times New Roman", serif', color: '#4169E1' }}>
                  RETINA CLINIC
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/services/retina-clinic" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Times, "Times New Roman", serif' }}>
                      What is Retina?
                    </a>
                  </li>
                  <li>
                    <a href="/services/retina-clinic#retina-disorders" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Times, "Times New Roman", serif' }}>
                      Retina Disorders
                    </a>
                  </li>
                  <li>
                    <a href="#intravitreal-injections" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Times, "Times New Roman", serif' }}>
                      Retina Treatment
                    </a>
                  </li>
                  
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div id="intravitreal-injections" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Times, "Times New Roman", serif', color: '#4169E1' }}>
                  INTRAVITREAL INJECTIONS
                </h1>
                
                <p className="text-gray-700 mb-4 leading-relaxed text-lg" style={{ fontFamily: 'Times, "Times New Roman", serif' }}>
                  Intravitreal Injections are increasingly important for patients with retinal diseases. Many of these treatments are directed at inhibiting Vascular Endothelial Growth Factor (VEGF). Vascular Endothelial Growth Factor (VEGF) is a substance made by cells that stimulates the growth and leakage of abnormal new blood vessels. VEGF plays a large role in the development of wet age-related macular degeneration (AMD) and other retinal vascular diseases.
                </p>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Times, "Times New Roman", serif' }}>
                  Multiple new treatments for wet age related macular degeneration that block VEGF are now clinically available. These treatments are given as a series of injections into the eye (intravitreal injection). Intravitreal injections are performed in the office, using an anesthetic to minimize patient discomfort and antiseptic to minimize the risk of infection. Patients are able to continue with all normal activities after an injection. In many cases, repeated injections are necessary to achieve the desired effect.
                </p>
              </div>

              <div id="injection-types" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Times, "Times New Roman", serif', color: '#4169E1' }}>
                  TYPES OF ANTI-VEGF INJECTIONS
                </h2>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Times, "Times New Roman", serif', color: '#4169E1' }}>
                  MACUGEN
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Times, "Times New Roman", serif' }}>
                  Was the first of these agents to become available, gaining FDA approval in December of 2004. Macugen binds and inactivates a VEGF subtype (VEGF-165) thought to be most important in disease progression.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Times, "Times New Roman", serif', color: '#4169E1' }}>
                  AVASTIN
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Times, "Times New Roman", serif' }}>
                  Is an anti-VEGF treatment that is FDA approved for intravenous use in metastatic colon cancer. Due to its similarity to other anti-VEGF agents used in macular degeneration and its widespread availability, Avastin has become commonly used by retina specialists in small doses as an intravitreal injection. Avastin is used in an off-label (non-FDA approved) fashion for treating wet age related macular degeneration, diabetic retinopathy, and retinal vein occlusions. Although mounting evidence has demonstrated the effectiveness and safety of Avastin, further trials are underway to investigate the use of Avastin inside the eye.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Times, "Times New Roman", serif', color: '#4169E1' }}>
                  LUCENTIS
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Times, "Times New Roman", serif' }}>
                  Is the newest and most effective anti-VEGF agent approved by the FDA for the treatment of wet age-related macular degeneration (AMD). In 2 clinical trials, a majority of patients receiving monthly injections of ranibizumab maintained their vision. Moreover, approximately one-third of ranibizumab patients had improvements in vision at 12 months. Lucentis is the first treatment for wet macular degeneration to show an average improvement in visual acuity after one year of treatment in clinical studies.
                </p>
              </div>

              <div id="surgical-treatment" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Times, "Times New Roman", serif', color: '#4169E1' }}>
                  SURGICAL TREATMENT
                </h2>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Times, "Times New Roman", serif', color: '#4169E1' }}>
                  VITRECTOMY
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Times, "Times New Roman", serif' }}>
                  A sophisticated microsurgical technique in which the vitreous gel is removed from inside the eye with a small, specialized cutting device, an operating microscope to look into the eye, and microsurgical instruments. The vitreous gel is then replaced with a clear saline fluid. Vitrectomy is performed for many conditions including retinal detachment, diabetic retinopathy, macular pucker or hole, hemorrhage or infection inside the eye, and ocular trauma. Vitrectomy is usually performed under local anesthesia.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Times, "Times New Roman", serif', color: '#4169E1' }}>
                  SCLERAL BUCKLE
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Times, "Times New Roman", serif' }}>
                  A special plastic material is placed around the outside to help close off (or "buckle") retinal tears in patients with a retinal detachment. We also have specialized equipment that enables us to repair certain retinal detachments in the office without the need for hospitalization or scleral buckling.
                </p>
              </div>

              {/* FAQ Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Times, "Times New Roman", serif', color: '#4169E1' }}>
                  FAQS - RETINA TREATMENT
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
                          fontFamily: 'Times, "Times New Roman", serif'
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
                          <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Times, "Times New Roman", serif' }}>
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
                <h3 className="text-xl font-bold mb-4 text-center" style={{ fontFamily: 'Times, "Times New Roman", serif', color: '#4169E1' }}>
                  GET A CALLBACK
                </h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Name"
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    style={{ fontFamily: 'Times, "Times New Roman", serif' }}
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    style={{ fontFamily: 'Times, "Times New Roman", serif' }}
                  />
                  <input
                    type="tel"
                    placeholder="Mobile No"
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    style={{ fontFamily: 'Times, "Times New Roman", serif' }}
                  />
                  <textarea
                    placeholder="Message"
                    rows="4"
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 resize-none"
                    style={{ fontFamily: 'Times, "Times New Roman", serif' }}
                  ></textarea>
                  <button
                    className="w-full text-white py-2 px-4 rounded font-bold hover:opacity-90 transition-colors"
                    style={{ backgroundColor: '#4169E1', fontFamily: 'Times, "Times New Roman", serif' }}
                  >
                    SUBMIT
                  </button>
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-bold mb-3 text-center" style={{ fontFamily: 'Times, "Times New Roman", serif', color: '#4169E1' }}>
                    CONTACT INFO
                  </h4>
                  <div className="space-y-2 text-sm" style={{ fontFamily: 'Times, "Times New Roman", serif' }}>
                    <p className="flex items-center">
                      <svg className="w-4 h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                      </svg>
                     	bhalanetraeyehospital@gmail.com
                    </p>
                    <p className="flex items-center">
                      <svg className="w-4 h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                      </svg>
                      	+91-9833976577
                    </p>
                    <p className="flex items-start">
                      <svg className="w-4 h-4 mr-2 mt-1 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                      </svg>
                     Bhalanetra Eye hospital, Mumbai, India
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

export default RetinaTreatment;