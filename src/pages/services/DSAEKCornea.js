import React, { useState } from 'react';

const DSAEKCornea = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What is DSAEK corneal transplant surgery in Mumbai?",
      answer: "DSAEK (Descemet's Stripping Automated Endothelial Keratoplasty) is an advanced corneal transplant procedure where only the damaged inner layer of the cornea is replaced with healthy donor tissue. At Bhalanetra Eye Hospital, we offer this minimally invasive technique for faster recovery than full corneal transplants."
    },
    {
      question: "What are common corneal problems that require DSAEK in Mumbai?",
      answer: "Common conditions include Fuchs' Corneal Dystrophy, corneal endothelial dysfunction, bullous keratopathy, corneal scarring, infections, injuries, and inherited diseases that cause the cornea to become cloudy or irregular, affecting vision quality."
    },
    {
      question: "How do I know if I need DSAEK corneal transplant surgery?",
      answer: "You may need DSAEK if you have damage only in the inner layer of the cornea (endothelium) that affects your vision and cannot be corrected with glasses, contact lenses, or other treatments. Our corneal specialists at Bhalanetra Eye Hospital will determine your candidacy through comprehensive examination."
    },
    {
      question: "Is DSAEK corneal transplant surgery safe in Mumbai?",
      answer: "Yes, DSAEK surgery is very safe when performed by experienced corneal specialists. At Bhalanetra Eye Hospital, our expert surgeons have extensive experience with this advanced procedure, offering faster recovery and fewer complications compared to full-thickness corneal transplants."
    },
    {
      question: "What is the cost of DSAEK surgery in Mumbai?",
      answer: "The cost depends on the complexity of your condition, technology used, and post-surgery care requirements. At Bhalanetra Eye Hospital, we provide affordable DSAEK surgery packages with insurance support and customized treatment plans to meet your specific needs."
    },
    {
      question: "Who should I consult for DSAEK corneal problems in Mumbai?",
      answer: "You should consult experienced corneal specialists who have expertise in advanced procedures like DSAEK. At Bhalanetra Eye Hospital, our team of skilled ophthalmologists specializes in corneal diseases and transplant surgery, equipped to provide expert care and the latest treatments."
    },
    {
      question: "How long does DSAEK recovery take in Mumbai?",
      answer: "Most patients start to notice better vision within the first week after DSAEK at Bhalanetra Eye Hospital. However, full recovery and stable vision can take up to 3-4 months. Our specialists provide comprehensive post-operative care to ensure optimal healing."
    },
    {
      question: "Am I a candidate for DSAEK surgery at Bhalanetra Eye Hospital?",
      answer: "DSAEK is best for patients who have damage only in the inner layer of the cornea (endothelium), such as those with Fuchs' Corneal Dystrophy. If outer layers are healthy but the inner layer isn't working properly, our specialists can help determine if DSAEK will improve your vision."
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
                  Advanced Corneal Treatments in Mumbai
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
                  <li>
                    <a href="/services/dsaek" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      DSAEK Surgery
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div id="understanding-dsaek-cornea" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  DSAEK Corneal Transplant in Mumbai - Advanced Vision Restoration
                </h1>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  A healthy cornea is essential for clear vision. The cornea is the clear, front part of the eye that works like a window, allowing light to enter. It is responsible for about two-thirds of the eye's focusing power, more than the eye's natural lens.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  When the cornea becomes scarred, swollen, or damaged due to injury, infection, or conditions like Fuchs' dystrophy, it can lead to blurry or distorted eyesight. A healthy cornea is transparent and gets its nutrients from the tear film. It should be free from blood vessels or cloudiness.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  When the cornea becomes too cloudy or irregular, a <strong>corneal transplant in Mumbai</strong> may be needed. One advanced and less invasive option is called <strong>DSAEK (Descemet's Stripping Automated Endothelial Keratoplasty)</strong>, where only the damaged inner layer of the cornea is replaced with healthy donor tissue.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  DSAEK offers a faster recovery and fewer complications compared to full-thickness corneal transplants. It also helps preserve more of your natural eye structure. At <strong>Bhalanetra Eye Hospital</strong>, we offer advanced corneal transplant surgery in Mumbai using the latest techniques like DSAEK to restore clear vision with expert care.
                </p>
              </div>

              <div id="what-is-dsaek" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  What is DSAEK Corneal Transplant Surgery?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <strong>DSAEK (Descemet's Stripping Automated Endothelial Keratoplasty)</strong> is a surgical procedure where the damaged cornea's inner layer is replaced with healthy donor tissue. This advanced technique helps in regaining clear vision and reducing discomfort caused by corneal diseases.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Unlike traditional full-thickness corneal transplants, DSAEK replaces only the inner corneal layers (endothelium), preserving more of your natural eye structure and offering faster recovery times.
                </p>
              </div>

              <div id="dsaek-candidates" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Who is a Candidate for DSAEK Surgery in Mumbai?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  DSAEK is a modern alternative to full corneal transplant surgery, but it's not suitable for everyone. It works best for people who have damage only in the inner layer of the cornea, called the endothelium.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  If the outer layers of the cornea are healthy but the inner layer is not working properly, DSAEK can help improve vision with less recovery time. However, if there are scars or damage in the outer corneal layers, DSAEK may not be the right choice.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Common Conditions Treated with DSAEK:
                </h3>
                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Fuchs' Corneal Dystrophy</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>This inherited disease causes the inner layer of the cornea to swell and become cloudy, leading to blurred or distorted vision.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Corneal Endothelial Dysfunction</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>When the inner layer of the cornea fails to pump fluid properly, causing corneal swelling and vision problems.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Bullous Keratopathy</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>A condition where fluid builds up in the cornea, creating painful blisters and cloudy vision.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Complications from Previous Eye Surgery</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Corneal damage resulting from previous cataract, glaucoma, or retinal surgery procedures.</p>
                  </div>
                </div>
                
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  To know if DSAEK is right for you, it's important to consult with experienced corneal specialists in Mumbai. At <strong>Bhalanetra Eye Hospital</strong>, our expert ophthalmologists will carefully examine your eye and recommend the most suitable treatment for long-term, clear vision.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  DSAEK Procedure at Bhalanetra Eye Hospital
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  DSAEK is a quick outpatient surgery performed by our experienced corneal specialists, so no hospital stay is needed. The procedure usually takes about 45 to 60 minutes and is performed using state-of-the-art surgical technology.
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>1. Pre-Surgical Preparation</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>After cleaning the eye and placing a sterile drape, local anesthesia is administered to ensure complete comfort during the procedure.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>2. Corneal Access</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>The surgeon makes a small incision at the edge of the cornea. Through this tiny opening, the damaged inner layer of the cornea is gently removed.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>3. Donor Tissue Preparation</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>A thin layer from a donor cornea is prepared using a precise tool called a microkeratome. This donor tissue is carefully shaped to fit your eye perfectly.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>4. Tissue Insertion and Positioning</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>The donor tissue is folded and inserted into the eye, where it's placed against the back layer of the cornea. An air bubble is used to hold the new layer in place until it attaches, usually within 24 hours.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>5. Closure</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>The incision is then closed with a single small stitch, completing the procedure.</p>
                  </div>
                </div>
                
                <p className="text-gray-700 mt-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Choosing experienced corneal specialists can make all the difference when it comes to safe, accurate, and effective treatment outcomes.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Benefits of DSAEK Corneal Transplant Surgery
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Undergoing DSAEK corneal transplant can bring multiple advantages, such as:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Improved Vision:</strong> Helps regain clear and sharp eyesight more quickly than traditional transplants</li>
                  <li><strong>Faster Recovery:</strong> Most patients experience quicker healing with vision improvement beginning within the first week</li>
                  <li><strong>Smaller Incision:</strong> The procedure requires only a small incision, reducing the risk of complications</li>
                  <li><strong>Preserved Eye Structure:</strong> More of your natural cornea is preserved, maintaining the eye's structural integrity</li>
                  <li><strong>Reduced Risk of Rejection:</strong> Lower risk of tissue rejection compared to full-thickness transplants</li>
                  <li><strong>Better Visual Outcomes:</strong> Many patients achieve excellent vision with less astigmatism</li>
                  <li><strong>Outpatient Procedure:</strong> No hospital stay required, allowing you to recover at home</li>
                  <li><strong>Long-Term Results:</strong> With proper care, transplanted corneal tissue can last for many years</li>
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  DSAEK Surgery Cost in Mumbai
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  The cost of <strong>DSAEK surgery in Mumbai</strong> depends on several factors, including:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Complexity of your specific condition</li>
                  <li>Technology and surgical techniques used</li>
                  <li>Post-surgery care and follow-up requirements</li>
                  <li>Quality of donor tissue and surgical expertise</li>
                </ul>
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  At Bhalanetra Eye Hospital, we provide affordable DSAEK surgery packages with insurance support and customized treatment plans to meet your specific needs and budget.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Preparing for DSAEK Surgery
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Before undergoing DSAEK surgery, our corneal specialists will:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Conduct a detailed eye examination and corneal assessment</li>
                  <li>Review your medical and ocular history</li>
                  <li>Suggest necessary tests to assess corneal health and thickness</li>
                  <li>Advise on lifestyle adjustments before surgery</li>
                  <li>Arrange for transportation and post-surgery assistance</li>
                  <li>Avoid wearing eye makeup or using lotions around the eye area on the day of surgery</li>
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Recovery Time After DSAEK Surgery
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Post-surgery care plays a vital role in ensuring successful recovery. After a DSAEK procedure, most people start to notice better vision within the first week. However, full recovery and stable vision can take up to 3-4 months.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Recovery Timeline:
                </h3>
                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>First 24-48 Hours</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Rest with head elevated, use prescribed eye drops regularly, and attend follow-up appointment to ensure proper tissue attachment.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>First Week</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Initial vision improvement begins, continue eye drops, avoid strenuous activities and swimming.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>1-3 Months</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Gradual vision improvement continues, regular follow-up appointments, gradual return to normal activities.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>3-6 Months</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Vision stabilizes, final visual acuity achieved, possible prescription glasses fitting if needed.</p>
                  </div>
                </div>
                
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Vision improvement may take a few weeks to months, depending on individual healing. With proper care and guidance from our specialists, patients can expect significant improvement in clarity and quality of vision.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Why Choose Bhalanetra Eye Hospital for DSAEK Surgery in Mumbai?
                </h2>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Experienced Corneal Specialists & Eye Surgeons:</strong> Our team has extensive expertise in advanced DSAEK procedures</li>
                  <li><strong>State-of-the-art Operation Theaters:</strong> We use the latest surgical techniques and equipment for optimal outcomes</li>
                  <li><strong>Advanced Transplant Techniques (DMEK/DSEK/PK):</strong> Complete range of modern corneal transplant options</li>
                  <li><strong>High Success Rate with Faster Recovery:</strong> Our success rates exceed national averages due to expert care</li>
                  <li><strong>Affordable Packages & Insurance Support:</strong> Customized treatment plans to meet your specific needs</li>
                  <li><strong>Quality Donor Tissue:</strong> We work with certified eye banks to ensure the highest quality donor corneas</li>
                  <li><strong>Comprehensive Post-operative Care:</strong> Regular follow-up visits to ensure optimal healing and results</li>
                </ul>
              </div>

              {/* FAQ Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Frequently Asked Questions - DSAEK Surgery in Mumbai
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
                  Book Your DSAEK Consultation Today
                </h2>
                <p className="text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  If you are experiencing cloudy or blurred vision due to corneal damage, consult our corneal specialists today. <strong>DSAEK surgery in Mumbai</strong> at Bhalanetra Eye Hospital can help restore your vision and improve your quality of life.
                </p>
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <strong>Contact us to schedule your consultation and take the first step toward clearer vision with expert care.</strong>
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

export default DSAEKCornea;