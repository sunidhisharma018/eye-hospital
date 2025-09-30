import React, { useState } from 'react';

const TypesOfGlaucoma = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What is the difference between open-angle and angle-closure glaucoma?",
      answer: "Open-angle glaucoma is the most common type where eye structures appear normal but fluid doesn't drain properly through the trabecular meshwork. Angle-closure glaucoma occurs when the drainage angle is too narrow and physically blocked by the iris, causing sudden pressure buildup."
    },
    {
      question: "Which type of glaucoma is more dangerous?",
      answer: "Both types can cause vision loss if untreated. Acute angle-closure glaucoma is a medical emergency requiring immediate treatment to prevent rapid vision loss. Open-angle glaucoma progresses slowly but can cause significant damage over time if not detected early."
    },
    {
      question: "Can glaucoma symptoms appear suddenly?",
      answer: "Most glaucoma develops gradually without symptoms. However, acute angle-closure glaucoma can cause sudden symptoms like severe eye pain, headache, nausea, vomiting, blurred vision, and seeing halos around lights. This requires immediate medical attention."
    },
    {
      question: "How is glaucoma diagnosed accurately?",
      answer: "Glaucoma diagnosis involves multiple tests including visual acuity test, visual field test, dilated eye exam, tonometry (eye pressure), pachymetry (corneal thickness), gonioscopy (drainage angle inspection), and OCT imaging to detect early optic nerve damage."
    },
    {
      question: "At what age should I start getting checked for glaucoma?",
      answer: "Regular eye exams should begin by age 40, or earlier if you have risk factors like family history, high myopia, or previous eye injuries. People over 60 should have annual comprehensive eye exams as glaucoma risk increases with age."
    },
    {
      question: "Can children get glaucoma?",
      answer: "Yes, although rare, children and even infants can develop glaucoma. Pediatric glaucoma may present with symptoms like cloudy eyes, excessive tearing, light sensitivity, or enlarged eyes. Early detection and treatment are crucial for preserving vision in children."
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
                  GLAUCOMA CLINIC
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/services/glaucoma-clinic" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is Glaucoma?
                    </a>
                  </li>
                  <li>
                    <a href="#types-of-glaucoma" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Types of Glaucoma
                    </a>
                  </li>
                 
                 
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div id="types-of-glaucoma" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  TYPES OF GLAUCOMA
                </h1>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="relative overflow-hidden rounded-lg shadow-lg">
                    <img 
                      src="/images/Types-of-Glaucoma1-img.jpg" 
                      alt="Types of Glaucoma illustration" 
                      className="w-full h-56 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h4 className="font-bold text-lg" style={{ fontFamily: 'Muli, sans-serif' }}>
                        Glaucoma Types
                      </h4>
                      <p className="text-sm">Different forms of the condition</p>
                    </div>
                  </div>
                  
                  <div className="relative overflow-hidden rounded-lg shadow-lg">
                    <img 
                      src="/images/Risk-for-Glaucoma-img.webp" 
                      alt="Eye anatomy cross-section" 
                      className="w-full h-56 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h4 className="font-bold text-lg" style={{ fontFamily: 'Muli, sans-serif' }}>
                        Eye Anatomy
                      </h4>
                      <p className="text-sm">Understanding eye structure</p>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-6 leading-relaxed text-lg" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <strong>There are two main types of glaucoma:</strong>
                </p>
                
                <div className="space-y-6 mb-8">
                  <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
                    <h3 className="font-bold text-xl mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                      OPEN-ANGLE GLAUCOMA
                    </h3>
                    <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Also called wide-angle glaucoma, this is the most common type of glaucoma. The structures of the eye appear normal, but fluid in the eye does not flow properly through the drain of the eye, called the trabecular meshwork.
                    </p>
                  </div>
                  
                  <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
                    <h3 className="font-bold text-xl mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                      ANGLE-CLOSURE GLAUCOMA
                    </h3>
                    <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Also called acute or chronic angle-closure or narrow-angle glaucoma. Poor drainage is caused because the angle between the iris and the cornea is too narrow and is physically blocked by the iris. This condition leads to a sudden buildup of pressure in the eye.
                    </p>
                  </div>
                </div>
              </div>

              <div id="symptoms" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  WHAT ARE THE SYMPTOMS OF GLAUCOMA?
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Glaucoma most often occurs in adults over age 40, but it can also occur in young adults, children, and even infants.
                </p>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  For most people, there are usually few or no symptoms of glaucoma. The first sign of glaucoma is often the loss of peripheral or side vision, which can go unnoticed until late in the disease. This is why glaucoma is often called the "sneak thief of vision."
                </p>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Detecting glaucoma early is one reason you should have a complete exam with an eye specialist every one to two years. Occasionally, intraocular pressure can rise to severe levels. In these cases, sudden eye pain, headache, blurred vision, or the appearance of halos around lights may occur.
                </p>
                
                <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
                  <h4 className="font-bold text-lg mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                    IF YOU HAVE ANY OF THE FOLLOWING SYMPTOMS, SEEK IMMEDIATE MEDICAL CARE:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <ul className="list-disc list-inside space-y-2 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li>Seeing halos around lights</li>
                      <li>Vision loss</li>
                      <li>Redness in the eye</li>
                      <li>Eye that looks hazy (particularly in infants)</li>
                    </ul>
                    <ul className="list-disc list-inside space-y-2 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li>Nausea or vomiting</li>
                      <li>Pain in the eye</li>
                      <li>Narrowing of vision (tunnel vision)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div id="diagnosis" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  DIAGNOSIS OF GLAUCOMA
                </h2>
                
               
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                    
                    <div>
                      <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Visual Acuity Test</h4>
                      <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                        This eye chart test measures how well you see at various distances.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                    
                    <div>
                      <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Visual Field Test</h4>
                      <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                        This test measures your side (peripheral) vision. It helps your eye care professional tell if you have lost side vision, a sign of glaucoma.
                      </p>
                    </div>
                  </div>
                  
                  <div className="relative overflow-hidden rounded-lg shadow-lg mb-4">
                    <img 
                      src="/images/GLAUCOMA-right-img.jpg" 
                      alt="Glaucoma eye anatomy cross-section" 
                      className="w-full h-56 object-cover"
                    />
                  </div>
                  
                  <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                    
                    <div>
                      <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Dilated Eye Exam</h4>
                      <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                        Dilation of pupils provides a better view of the optic nerve to check for signs of damage. Drops are placed in your eyes to widen, or dilate, the pupils. After the exam, your close-up vision may remain blurred for several hours.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                    
                    <div>
                      <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Tonometry</h4>
                      <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                        The procedure to determine the IOP (intraocular pressure) of the eye.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                    
                    <div>
                      <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Pachymetry</h4>
                      <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                        A numbing drop is applied to your eye. Your eye care professional uses an ultrasonic wave instrument to measure the thickness of your cornea.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                    
                    <div>
                      <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Gonioscopy</h4>
                      <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                        To inspect the drainage angle of your eye.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    
                    <div>
                      <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Glaucoma OCT</h4>
                      <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                        The Glaucoma module of the OCT helps in the better understanding and management of the glaucoma. OCT is one of the advanced tools to early detect glaucoma as early as 20% damage.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-50 p-6 rounded-lg mt-6">
                  <p className="text-blue-800 font-semibold" style={{ fontFamily: 'Muli, sans-serif' }}>
                    We will weigh all of these factors before deciding if you need treatment for glaucoma; or whether you should be monitored regularly as a glaucoma suspect to detect the early signs of damage to the optic nerve.
                  </p>
                </div>
              </div>

              {/* FAQ Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  FAQS - TYPES OF GLAUCOMA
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

export default TypesOfGlaucoma;