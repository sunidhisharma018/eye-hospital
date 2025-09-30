import React, { useState } from 'react';

const ICLVisionCorrection = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "How much does ICL surgery cost?",
      answer: "ICL surgery cost varies based on individual needs, prescription complexity, and lens type. At Bhalanetra Eye hospital, we provide detailed cost estimates during your consultation. We offer financing options and will discuss all pricing transparently before your procedure."
    },
    {
      question: "Is ICL surgery safer than LASIK?",
      answer: "Both ICL and LASIK are safe procedures when performed by experienced surgeons. ICL may be safer for patients with thin corneas or high prescriptions as it doesn't remove corneal tissue. ICL is also reversible, unlike LASIK. Your surgeon will determine which procedure is safest for your specific case."
    },
    {
      question: "Can ICL correct astigmatism?",
      answer: "Yes, ICL can effectively correct astigmatism along with myopia and hyperopia. Toric ICL lenses are specifically designed to correct astigmatism by addressing the irregular shape of the cornea that causes this refractive error."
    },
    {
      question: "Can I wear contact lenses before ICL surgery?",
      answer: "You should stop wearing contact lenses before your pre-surgical evaluation and surgery. Soft contacts should be discontinued 3-7 days before, while hard contacts may need to be stopped 2-4 weeks prior. This allows your cornea to return to its natural shape for accurate measurements."
    },
    {
      question: "How soon will my vision improve after ICL?",
      answer: "Most patients notice clearer vision within 1-2 days after ICL surgery. Significant improvement is typically seen within the first week, with optimal vision achieved within 2-4 weeks as the eye fully heals and adapts to the new lens."
    },
    {
      question: "What is the difference between ICL and LASIK?",
      answer: "ICL involves implanting a lens inside the eye without removing corneal tissue, making it reversible and suitable for higher prescriptions. LASIK reshapes the cornea permanently. ICL is better for thin corneas and dry eyes, while LASIK has a faster initial recovery but is not reversible."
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
          backgroundImage: 'url(/images/EVO-ICL-Banner.jpg)',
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
                  More About ICL
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/services/icl" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is ICL?
                    </a>
                  </li>
                  <li>
                    <a href="/services/icl-vision-correction" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is ICL Vision Correction?
                    </a>
                  </li>
                  
                 
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div id="what-is-icl-vision-correction" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  WHAT IS ICL VISION CORRECTION?
                </h1>
                
                <img 
                  src="/images/iclvisioncorrection.jpg" 
                  alt="ICL Vision Correction" 
                  className="float-right ml-6 mb-4 w-80 h-auto object-cover rounded-lg shadow-lg"
                />
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  ICL (Implantable Collamer Lens) is an advanced vision correction option for people with moderate to high myopia, hyperopia, or astigmatism—especially those who may not be eligible for LASIK due to thin corneas or dry eyes.
                </p>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Unlike regular contact lenses that sit on the surface of the eye, an ICL is implanted inside the eye—between the iris and your natural lens—into a space called the posterior chamber. This makes it part of a group called phakic intraocular lenses (pIOLs), meaning your natural lens remains untouched.
                </p>
                
                <div className="clear-both"></div>
              </div>

              <div id="why-choose-icl" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  WHY CHOOSE ICL VISION CORRECTION?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  ICL (Implantable Collamer Lens) provides a long-term vision correction solution for individuals seeking to reduce or eliminate their dependence on glasses or contact lenses. Once implanted, the lens:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>It is completely invisible and undetectable</li>
                  <li>Remains securely in place</li>
                  <li>Corrects the way light focuses on the retina for sharp, natural vision</li>
                </ul>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Made from a collagen-based copolymer, the ICL is biocompatible—designed to work in harmony with your eye's natural structures.
                </p>
              </div>

              <div id="icl-surgery-process" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  THE ICL SURGERY PROCESS
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  ICL surgery is a fast, outpatient procedure that:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Requires only a small incision</li>
                  <li>Involves no stitches</li>
                  <li>Offers a quick recovery—many patients notice clearer vision within 1–2 days</li>
                </ul>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  One of the key advantages is that the ICL is reversible. If your vision needs change over time, the lens can be safely removed or replaced.
                </p>
              </div>

              <div id="evo-icl-treatment" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  EVO ICL TREATMENT: THE NEXT GENERATION
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  The EVO ICL is the most advanced version of the lens, now widely used by eye care professionals. It features a unique central port design that:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Allows natural fluid flow within the eye</li>
                  <li>Eliminates the need for a pre-surgery laser procedure (iridotomy)</li>
                  <li>Improves overall comfort and safety</li>
                </ul>
              </div>

              <div id="advantages-of-icl" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  ADVANTAGES OF ICL VISION CORRECTION
                </h2>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Reversible Procedure</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Unlike LASIK, ICL can be removed or replaced if your vision needs change or if newer technology becomes available.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Suitable for High Prescriptions</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>ICL can correct higher degrees of myopia, hyperopia, and astigmatism that may not be suitable for LASIK or other procedures.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Preserves Corneal Tissue</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>No corneal tissue is removed during ICL surgery, making it ideal for patients with thin corneas who are not candidates for LASIK.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Excellent Visual Quality</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Many patients experience superior visual quality with ICL, including improved night vision and reduced glare compared to glasses or contact lenses.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>UV Protection</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>ICL lenses provide built-in UV protection, helping to protect your eyes from harmful ultraviolet radiation.</p>
                  </div>
                </div>
              </div>

              <div id="ideal-candidates" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  IDEAL CANDIDATES FOR ICL VISION CORRECTION
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  ICL vision correction may be ideal for you if you have:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Moderate to high myopia (nearsightedness)</li>
                  <li>Hyperopia (farsightedness) with or without astigmatism</li>
                  <li>Thin corneas that make LASIK unsuitable</li>
                  <li>Dry eyes that make other procedures challenging</li>
                  <li>A stable prescription for at least one year</li>
                  <li>Age between 21-45 years</li>
                  <li>Healthy eyes without cataracts or other eye diseases</li>
                </ul>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  A comprehensive evaluation at Bhalanetra Eye hospital will determine if ICL vision correction is the right choice for your specific needs and eye health.
                </p>
              </div>

              <div id="post-surgery-care" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  POST-SURGERY CARE AND RECOVERY
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Recovery from ICL vision correction is typically smooth and comfortable:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Most patients experience improved vision within 1-2 days</li>
                  <li>Minimal discomfort with quick healing process</li>
                  <li>Return to normal activities within a few days</li>
                  <li>Follow-up appointments to monitor healing and vision</li>
                  <li>Use of prescribed eye drops to prevent infection and inflammation</li>
                </ul>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Our team at Bhalanetra Eye hospital provides comprehensive post-operative care instructions and closely monitors your recovery to ensure optimal results.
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

export default ICLVisionCorrection;