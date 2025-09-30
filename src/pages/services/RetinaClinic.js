import React, { useState } from 'react';

const RetinaClinic = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What is the Retina and Why is it Important?",
      answer: "The retina is a thin, delicate layer of tissue that lines the back of the eye near the optic nerve. It plays a crucial role in vision by receiving light, converting it into electrical signals, and sending these signals to the brain through the optic nerve. The retina contains photoreceptors that detect color, brightness, and contrast, allowing us to see in sharp detail."
    },
    {
      question: "How Do I Know If I Have a Retina Problem?",
      answer: "Common signs of retina problems include sudden vision loss, blurry or distorted vision, difficulty reading or recognizing faces, flashing lights, floating spots, loss of peripheral vision, or sudden changes in night vision. If you experience any of these symptoms, it's important to see a retina specialist immediately for proper diagnosis and treatment."
    },
    {
      question: "Why Should I Consider Seeing a Retina Specialist Near Me?",
      answer: "A retina specialist has specialized training in diagnosing and treating complex retinal conditions. Being near a specialist ensures quick access during emergencies, consistent follow-up care, and timely treatment that can prevent permanent vision loss. Early intervention by a retina specialist can make a significant difference in preserving your sight."
    },
    {
      question: "Can Retina Problems Be Treated?",
      answer: "Many retina problems can be effectively treated, especially when caught early. Treatment options include medications, laser therapy, surgical procedures, and advanced techniques like vitrectomy. The success of treatment often depends on early detection and prompt intervention by an experienced retina specialist."
    },
    {
      question: "How Often Should I Get My Retina Checked?",
      answer: "For most people, annual comprehensive eye exams are sufficient. However, if you have risk factors like diabetes, high blood pressure, family history of retinal disease, or are over 60, you may need more frequent checks. Your eye care professional will recommend the appropriate screening schedule based on your individual risk factors."
    },
    {
      question: "What are the most common retinal disorders?",
      answer: "Common retinal disorders include retinal vein occlusion, macular holes, central serous retinopathy, diabetic retinopathy, age-related macular degeneration, retinal tears and detachment, retinitis pigmentosa, and epiretinal membrane. Each condition requires specific treatment approaches and early detection is crucial for better outcomes."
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
                  RETINA CLINIC
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="#what-is-retina" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is Retina?
                    </a>
                  </li>
                  <li>
                    <a href="#retina-disorders" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Retina Disorders
                    </a>
                  </li>
                  
                  <li>
                    <a href="/services/retina-treatment" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Retina Treatment
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div id="what-is-retina" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  WHAT IS RETINA?
                </h1>
                
                <p className="text-gray-700 mb-4 leading-relaxed text-lg" style={{ fontFamily: 'Muli, sans-serif' }}>
                  The retina is a thin, delicate layer of tissue that lines the back of the eye. It's located near the optic nerve and plays an important role in how we see the world around us. When light enters the eye, the retina receives this light, converts it into electrical signals, and sends these signals to the brain through the optic nerve. This is how the brain forms a visual image of what we see.
                </p>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  The retina contains special cells called photoreceptors, which are sensitive to light. These cells detect things like color, brightness, and contrast, allowing us to see the world in sharp detail. Once the photoreceptor cells capture the light, the retina processes this information and sends it to the brain, which then "decodes" the picture.
                </p>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Due to the retina's important role in vision, any damage to it can lead to serious problems. For example, retinal detachment occurs when the retina separates from its normal position, cutting off its blood supply and disrupting its ability to process light. This can lead to permanent vision loss if not treated quickly. That's why it's important to consult the best retina specialist in Mumbai if you notice any sudden vision changes.
                </p>
                
                <p className="text-gray-700 mb-6 leading-relaxed font-semibold" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Early detection and timely treatment can make a big difference in preserving your sight. So, regular eye check-ups are essential to keep your retina healthy and ensure you are seeing clearly.
                </p>
              </div>

              <div id="retina-disorders" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  RETINA DISORDERS YOU SHOULD BE AWARE OF
                </h2>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  RETINAL VEIN OCCLUSION
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Retinal vein occlusion happens when the veins that carry blood away from the retina get blocked. This can lead to sudden vision loss or blurring. Early diagnosis by a retina specialist in Mumbai can help manage this condition and reduce the risk of permanent damage.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  MACULAR HOLE
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  A macular hole is a small break in the center of the retina. This can cause blurry or distorted vision, making it hard to read or recognize faces. It's a serious condition that often requires surgery by the best retina surgeon in Mumbai for the best outcome.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  CENTRAL SEROUS RETINOPATHY (CSR)
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  This is a condition where fluid builds up under the retina, causing vision to become blurry or distorted. It usually affects one eye and can resolve on its own, but some cases may need treatment from a retina specialist.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  UVEITIS AND RETINAL INFLAMMATION
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Uveitis is an inflammation of the middle layer of the eye, which can also affect the retina. This condition needs immediate attention to prevent lasting vision problems. If you are experiencing eye pain or sudden vision changes, finding a trusted retina hospital near me can make a big difference in protecting your eyesight.
                </p>
              </div>

              <div id="additional-conditions" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  ADDITIONAL RETINAL CONDITIONS
                </h2>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  RETINAL TEAR
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  A retinal tear can happen when the retina is pulled or stretched, creating a small hole. This can lead to retinal detachment if not treated quickly. Regular eye exams can help detect tears before they cause more severe problems.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  RETINITIS PIGMENTOSA
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  This is a group of rare genetic disorders that cause a slow loss of vision, starting with reduced night vision and loss of peripheral vision. Early diagnosis by a retina specialist in Mumbai can help slow its progression.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  RETINAL DYSTROPHY
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  This is a genetic condition that can lead to severe vision loss over time. It affects the retina's ability to respond to light, making everyday tasks challenging. Regular check-ups can help manage this condition.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  EPIRETINAL MEMBRANE
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Also called macular pucker, this condition occurs when a thin layer of scar tissue forms on the surface of the retina, causing blurry or distorted vision. Surgery can often restore clearer vision.
                </p>
              </div>

              {/* FAQ Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  FAQS - RETINA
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

export default RetinaClinic;