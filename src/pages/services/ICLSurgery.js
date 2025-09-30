import React, { useState } from 'react';

const ICLSurgery = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What is ICL surgery, and who is it suitable for?",
      answer: "ICL (Implantable Collamer Lens) surgery is a procedure that implants a lens inside the eye to correct refractive errors like myopia, hyperopia, and astigmatism. It is ideal for patients unsuitable for LASIK or with high prescriptions. At Bhalanetra Eye Hospital, we provide comprehensive evaluations to determine candidacy."
    },
    {
      question: "How long does the ICL procedure take in Mumbai?",
      answer: "The surgery usually takes around 20–30 minutes per eye. Most patients notice improved vision immediately or within a day. Our experienced surgeons at Bhalanetra Eye Hospital ensure efficient and comfortable procedures."
    },
    {
      question: "Is ICL surgery safe, and what are the risks?",
      answer: "ICL surgery is considered very safe with modern technology at Bhalanetra Eye Hospital. Risks are minimal and may include temporary glare, infection, or lens misplacement, which are rare and manageable by our experienced surgeons."
    },
    {
      question: "How long does it take to recover from ICL surgery?",
      answer: "Most patients can resume their normal activities within a few days. Complete stabilization of vision may take 1–2 weeks. Our specialists at Bhalanetra Eye Hospital provide comprehensive follow-up care to ensure optimal results."
    },
    {
      question: "How much does ICL surgery cost in Mumbai?",
      answer: "The cost depends on the type of lens (Toric or Non-Toric), prescription, and technology used. At Bhalanetra Eye Hospital, we provide personalized treatment plans and cost estimates after comprehensive evaluation to meet your specific needs."
    },
    {
      question: "Can the ICL be removed later if needed?",
      answer: "Yes, one of the major advantages of ICL is that it's reversible. Unlike LASIK, ICL doesn't permanently change your cornea, so the lens can be removed or replaced if needed in the future. This flexibility is one of the key benefits offered at Bhalanetra Eye Hospital."
    },
    {
      question: "How is ICL different from LASIK surgery?",
      answer: "ICL doesn't remove corneal tissue like LASIK, making it reversible and suitable for higher prescriptions and thin corneas. It's placed inside the eye rather than reshaping the cornea, offering excellent vision quality with preserved natural corneal structure."
    },
    {
      question: "Will I see halos or glare at night after ICL surgery?",
      answer: "Most patients experience improved night vision with ICL compared to glasses or contacts. While some temporary visual effects may occur initially, they typically resolve as the eye heals. Modern ICL designs used at Bhalanetra Eye Hospital minimize these effects."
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
                  ICL Surgery in Mumbai
                </h3>
                <ul className="space-y-3">
                   <li>
                    <a href="/services/icl" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is ICL Surgery?
                    </a>
                  </li>
                  <li>
                    <a href="/services/icl-vision-correction" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      ICL Vision Correction
                    </a>
                  </li>
                  <li>
                    <a href="/services/evo-icl" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      EVO Visian ICL
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div id="what-is-icl" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  ICL Surgery in Mumbai
                </h1>
                
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  What is ICL Surgery?
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  ICL (Implantable Collamer Lens) surgery is an advanced procedure to correct refractive errors like myopia (nearsightedness), hyperopia (farsightedness), and astigmatism. Unlike LASIK, ICL involves implanting a thin lens inside the eye without removing corneal tissue, offering excellent vision correction for patients unsuitable for laser surgery.
                </p>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  ICL surgery helps:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Correct vision without glasses or contact lenses</li>
                  <li>Provide sharp, stable vision even for high prescriptions</li>
                  <li>Preserve the natural structure of the cornea</li>
                  <li>Improve quality of life and independence from corrective lenses</li>
                </ul>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  If you are searching for <strong>ICL surgery in Mumbai</strong>, our expert ophthalmologists at Bhalanetra Eye Hospital provide personalized treatment plans using advanced technology.
                </p>
              </div>

              <div id="types-of-icl" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Different Types of ICL Surgery in Mumbai
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Based on eye health and vision requirements, various ICL options are available:
                </p>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Toric ICL</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Corrects astigmatism along with myopia or hyperopia.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Non-Toric ICL</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Corrects myopia or hyperopia without astigmatism.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>EVO Visian ICL</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Latest model with enhanced safety, UV protection, and excellent visual outcomes.</p>
                  </div>
                </div>
                
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Your doctor will recommend the most suitable option after a detailed evaluation of your eyes.
                </p>
              </div>

              <div id="procedure" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  ICL Surgery Procedure at Bhalanetra Eye Hospital
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  When you choose Bhalanetra Eye Hospital for your ICL surgery in Mumbai, here's what you can expect:
                </p>
                
                <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#000' }}>
                  Before Surgery:
                </h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Comprehensive eye examination to assess corneal thickness, eye health, prescription stability, and overall eye parameters</li>
                  <li>Detailed evaluation of your candidacy for ICL surgery</li>
                  <li>Preparation of the eyes with laser treatment to create tiny openings to maintain fluid balance</li>
                </ul>
                
                <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#000' }}>
                  During Surgery:
                </h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Application of numbing eye drops to ensure a pain-free procedure</li>
                  <li>Gentle cleaning and securing of the eyelid for comfort and precision</li>
                  <li>A very small incision is made at the edge of the cornea</li>
                  <li>The foldable ICL is carefully inserted through a special device into the eye</li>
                  <li>The lens unfolds naturally and settles behind the iris and in front of your natural lens</li>
                  <li>Final checks are performed to ensure correct lens placement</li>
                  <li>No stitches are needed due to the tiny incision</li>
                </ul>
                
                <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#000' }}>
                  After Surgery:
                </h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Mild discomfort or blurry vision may occur initially but usually resolves quickly</li>
                  <li>Clear instructions for post-operative care are provided</li>
                  <li>Regular follow-ups ensure proper healing and vision improvement</li>
                  <li>Most patients notice improved vision within days, with full stabilization in a few weeks</li>
                </ul>
              </div>

              <div id="benefits" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Benefits of ICL Surgery
                </h2>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Sharp Vision:</strong> Provides clear, high-quality vision across all distances</li>
                  <li><strong>Quick Recovery:</strong> Most patients notice improvement immediately or within a day</li>
                  <li><strong>Removable and Upgradable:</strong> The lens can be replaced or removed if needed</li>
                  <li><strong>Preserves Corneal Tissue:</strong> No corneal tissue removal, unlike LASIK</li>
                  <li><strong>Long-Term Results:</strong> Stable vision for years with minimal risk</li>
                  <li><strong>Enhanced Night Vision:</strong> Many patients experience improved night vision compared to glasses or contacts</li>
                  <li><strong>Ideal for Active Lifestyles:</strong> Perfect for people who engage in sports or activities like swimming</li>
                  <li><strong>Biocompatible:</strong> Made from collagen-based material, reducing inflammation and ensuring compatibility</li>
                </ul>
              </div>

              <div id="candidates" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Who is a Good Candidate for ICL Surgery?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  ICL eye treatment may be right for you if you:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Are 21 years or older</li>
                  <li>Have a stable prescription (glasses or contact lenses) for at least one year</li>
                  <li>Have moderate to severe nearsightedness, farsightedness, or astigmatism</li>
                  <li>Possess healthy eyes without any serious eye conditions</li>
                  <li>Understand realistic outcomes and limitations of the surgery</li>
                  <li>Are unsuitable for LASIK due to thin corneas or high prescriptions</li>
                </ul>
              </div>

              <div id="preparation" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  How to Prepare for ICL Surgery
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Proper preparation ensures safe and effective results:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Comprehensive Eye Check-up:</strong> Includes eye measurements, corneal evaluation, and retinal health assessment</li>
                  <li><strong>Discuss Medications:</strong> Inform your doctor about all medications and medical conditions</li>
                  <li><strong>Pre-Surgery Instructions:</strong> You may need to stop certain eye drops or medications</li>
                  <li><strong>Arrange Assistance:</strong> Plan for someone to accompany you on surgery day</li>
                </ul>
              </div>

              <div id="cost" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Cost of ICL Surgery in Mumbai
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  The cost of ICL surgery depends on various factors such as:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Type of ICL lens used (Toric or Non-Toric)</li>
                  <li>Eye condition and prescription strength</li>
                  <li>Technology and surgical approach used</li>
                  <li>Post-surgery follow-up and care requirements</li>
                </ul>
                
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Your eye specialist at Bhalanetra Eye Hospital will provide a tailored treatment plan and cost estimate based on your specific needs.
                </p>
              </div>

              <div id="recovery" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  What to Do After ICL Surgery?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Post-operative care is essential for optimal vision and healing:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Use Prescribed Eye Drops:</strong> Prevent infection and control healing</li>
                  <li><strong>Avoid Rubbing Your Eyes:</strong> Protects the surgical site</li>
                  <li><strong>Limit Strain:</strong> Avoid heavy lifting or strenuous activities for a few days</li>
                  <li><strong>Protect Your Eyes:</strong> Wear sunglasses and protective eyewear</li>
                  <li><strong>Regular Follow-Ups:</strong> Ensure the lens is correctly positioned and vision is stable</li>
                  <li>Report any discomfort or changes in vision to your doctor immediately</li>
                </ul>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Most people feel better in 1-2 days, but full recovery may take a few weeks. With proper post-surgery care, you will get back to your normal routine soon.
                </p>
              </div>

              <div id="why-choose-bhalanetra" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Why Choose Bhalanetra Eye Hospital for ICL Surgery in Mumbai?
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  At Bhalanetra Eye Hospital, we are committed to providing the highest quality ICL surgery with advanced care:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Experienced ophthalmologists</strong> with advanced surgical expertise</li>
                  <li><strong>State-of-the-art diagnostic tools</strong> and surgical technology</li>
                  <li><strong>Personalized treatment plans</strong> for every patient</li>
                  <li><strong>Commitment to safe, precise, and long-lasting results</strong></li>
                  <li><strong>Comprehensive post-surgery care</strong> and regular monitoring</li>
                  <li><strong>EVO Visian ICL technology</strong> for enhanced safety and visual outcomes</li>
                  <li><strong>Experienced team</strong> handling complex prescriptions and thin corneas with precision</li>
                </ul>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  At Bhalanetra Eye Hospital, we use Staar EVO ICL, the latest generation of Implantable Collamer Lenses. EVO ICL offers sharper vision, greater comfort, and a faster recovery with no need for corneal tissue removal. It's beneficial for people with high prescriptions, thin corneas, or dry eyes.
                </p>
              </div>

              {/* FAQ Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Frequently Asked Questions - ICL Surgery in Mumbai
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
                  Book Your ICL Surgery Consultation Today
                </h2>
                <p className="text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  If you are considering ICL surgery to achieve clear, glasses-free vision, don't wait. Book a consultation with our eye specialists today to learn more about <strong>ICL surgery in Mumbai</strong> and restore sharp, natural vision.
                </p>
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <strong>Contact us to schedule your appointment and take the first step toward visual freedom.</strong>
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

export default ICLSurgery;