import React, { useState } from 'react';

const GlaucomaClinic = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What is Glaucoma and How Does it Affect Vision?",
      answer: "Glaucoma is a group of eye diseases that damage the optic nerve, which connects your eyes to your brain. This damage is usually caused by increased pressure inside the eye. Glaucoma slowly reduces peripheral (side) vision first, often without symptoms. If left untreated, it can eventually lead to complete blindness. It's called the 'silent thief of sight' because vision loss occurs gradually."
    },
    {
      question: "When Should I See a Glaucoma Specialist in Mumbai?",
      answer: "You should see a glaucoma specialist if you're over 60, have a family history of glaucoma, experience vision changes, have high eye pressure, severe nearsightedness, previous eye injuries, or use long-term steroid medications. Regular eye exams are crucial for early detection at Bhalanetra Eye Hospital, especially if you have risk factors."
    },
    {
      question: "What are the different types of glaucoma surgery in Mumbai?",
      answer: "Various surgical options include Trabeculectomy, Glaucoma Drainage Devices, Minimally Invasive Glaucoma Surgery (MIGS), Laser Trabeculoplasty, and Cyclophotocoagulation (CPC). Your glaucoma specialist at Bhalanetra Eye Hospital will recommend the most suitable option after detailed evaluation."
    },
    {
      question: "How Can I Reduce My Risk of Glaucoma?",
      answer: "While you can't change risk factors like age and family history, you can protect your eyes by getting regular comprehensive eye exams, maintaining a healthy lifestyle, protecting your eyes from UV rays, managing conditions like high blood pressure and diabetes, exercising regularly, and avoiding long-term steroid use unless medically necessary."
    },
    {
      question: "What is the cost of glaucoma surgery in Mumbai?",
      answer: "The cost of glaucoma surgery in Mumbai depends on the type of procedure, stage of glaucoma, technology used, and post-surgery care requirements. At Bhalanetra Eye Hospital, we provide customized treatment plans to meet your specific needs and budget."
    },
    {
      question: "Is glaucoma surgery painful?",
      answer: "Most glaucoma surgeries are not painful. Procedures are performed under local anesthesia with numbing drops. Any post-treatment discomfort is usually mild and temporary. Your comfort is always a priority during treatment at our Mumbai facility."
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
                  Glaucoma Treatment in Mumbai
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="#what-is-glaucoma" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is Glaucoma Surgery?
                    </a>
                  </li>
                  <li>
                    <a href="/services/types-of-glaucoma" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Types of Glaucoma Surgery
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Glaucoma Surgery in Mumbai
                </h1>
                
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  What is Glaucoma Surgery?
                </h2>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Glaucoma is an eye condition caused by increased pressure within the eye (intraocular pressure), which can damage the optic nerve and lead to vision loss if left untreated. While medications and laser treatments are often the first line of defense, some patients may require <strong>Glaucoma Surgery</strong> to control eye pressure effectively and protect vision.
                </p>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Glaucoma surgery helps:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Reduce intraocular pressure (IOP)</li>
                  <li>Prevent further optic nerve damage</li>
                  <li>Preserve existing vision and slow disease progression</li>
                </ul>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  If you are searching for <strong>glaucoma surgery in Mumbai</strong>, our experienced eye specialists at Bhalanetra Eye Hospital provide advanced treatment options tailored to your condition.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Different Types of Glaucoma Surgery in Mumbai
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Depending on the stage of glaucoma and eye health, various surgical options are available:
                </p>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>1. Trabeculectomy</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Creates a drainage channel in the eye to reduce eye pressure.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>2. Glaucoma Drainage Devices (Tubes/Shunts)</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Helps excess fluid drain out of the eye safely.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>3. Minimally Invasive Glaucoma Surgery (MIGS)</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>A newer, less invasive option with faster recovery.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>4. Laser Trabeculoplasty</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Uses laser energy to improve fluid drainage.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>5. Cyclophotocoagulation (CPC)</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Laser treatment that reduces fluid production in the eye.</p>
                  </div>
                </div>
                
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Your doctor will recommend the most suitable option after detailed evaluation.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <img 
                  src="/images/Risk-for-Glaucoma-img.webp" 
                  alt="Glaucoma Surgery in Mumbai - Risk Factors" 
                  className="w-full h-48 object-cover rounded-lg shadow-lg"
                />
                <img 
                  src="/images/Risk-for-Glaucoma-img-2.webp" 
                  alt="Glaucoma Treatment Mumbai - Eye Pressure" 
                  className="w-full h-48 object-cover rounded-lg shadow-lg"
                />
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Benefits of Glaucoma Surgery
                </h2>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Protects Vision:</strong> Helps prevent further vision loss</li>
                  <li><strong>Long-Term Pressure Control:</strong> Reduces or stabilizes intraocular pressure</li>
                  <li><strong>Reduced Dependence on Medications:</strong> Many patients need fewer eye drops after surgery</li>
                  <li><strong>Preserves Quality of Life:</strong> Maintains functional vision for daily activities</li>
                  <li><strong>Safe and Effective:</strong> Modern techniques ensure better outcomes with fewer complications</li>
                </ul>
              </div>

              <div id="symptoms-glaucoma" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  WHO IS AT RISK FOR GLAUCOMA?
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Glaucoma can affect anyone, but certain factors can increase your risk. It's important to be aware of these risk factors, as early detection can make a significant difference in protecting your vision.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <ul className="space-y-2 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                    <li><strong>Age:</strong> People over 60 are at higher risk</li>
                    <li><strong>High Eye Pressure:</strong> Major risk factor for optic nerve damage</li>
                    <li><strong>Thin Cornea:</strong> Increases risk of optic nerve damage</li>
                    <li><strong>Family History:</strong> Glaucoma often runs in families</li>
                  </ul>
                  <ul className="space-y-2 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                    <li><strong>Nearsightedness (Myopia):</strong> Severe myopia increases risk</li>
                    <li><strong>Eye Injuries:</strong> Previous trauma can increase likelihood</li>
                    <li><strong>Long-Term Steroid Use:</strong> Can raise eye pressure</li>
                    <li><strong>History of Severe Anemia or Shock:</strong> Reduces blood flow to optic nerve</li>
                  </ul>
                </div>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  If you have one or more of these risk factors, it's important to get regular eye check-ups and consider <strong>glaucoma treatment in Mumbai</strong> to catch any early signs of the disease.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  How to Prepare for Glaucoma Surgery?
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Proper preparation ensures better results and smoother recovery:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Comprehensive Eye Check-up:</strong> Includes eye pressure measurement, optic nerve evaluation, and visual field tests</li>
                  <li><strong>Discuss Medications:</strong> Inform your doctor about all medications you are taking</li>
                  <li><strong>Pre-Surgery Instructions:</strong> You may need to stop certain eye drops before surgery</li>
                  <li><strong>Arrange Assistance:</strong> Plan for someone to accompany you on the day of surgery</li>
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Cost of Glaucoma Surgery in Mumbai
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  The cost of glaucoma surgery in Mumbai depends on several factors such as:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Type of surgical procedure recommended</li>
                  <li>Stage and severity of glaucoma</li>
                  <li>Technology and surgical approach used</li>
                  <li>Post-surgery follow-up and care requirements</li>
                </ul>
                
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Your eye specialist will guide you with a treatment plan customized for your needs.
                </p>
              </div>

              <div id="choosing-specialist" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Why Choose Bhalanetra Eye Hospital for Glaucoma Surgery in Mumbai?
                </h2>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Experienced glaucoma specialists with advanced surgical expertise</li>
                  <li>State-of-the-art diagnostic tools and surgical technology</li>
                  <li>Personalized treatment plans for every patient</li>
                  <li>Commitment to safe, precise, and long-lasting results</li>
                  <li>Comprehensive post-surgery care and regular monitoring</li>
                </ul>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  At Bhalanetra Eye Hospital, our specialists are dedicated to providing personalized care, using the latest tools and techniques to help you preserve your vision and improve your quality of life.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  What to Do After Glaucoma Surgery?
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Post-operative care is crucial to protect your eyes and ensure smooth healing:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Use Prescribed Eye Drops:</strong> Prevent infection and control healing</li>
                  <li><strong>Avoid Rubbing Your Eyes:</strong> Protects the surgical site</li>
                  <li><strong>Limit Strain:</strong> Avoid heavy lifting, bending, or strenuous activities for a few weeks</li>
                  <li><strong>Protect Your Eyes:</strong> Wear protective glasses to shield from dust and sunlight</li>
                  <li><strong>Regular Follow-Ups:</strong> Ensure eye pressure remains stable and healing is progressing well</li>
                </ul>
              </div>

              {/* FAQ Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Frequently Asked Questions - Glaucoma Surgery in Mumbai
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
                  Book Your Glaucoma Consultation Today
                </h2>
                <p className="text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  If you have been diagnosed with glaucoma or are at risk, don't delay treatment. Book a consultation with our eye specialists today to learn more about <strong>glaucoma surgery in Mumbai</strong> and protect your vision for the future.
                </p>
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <strong>Contact us to schedule your appointment and take the first step toward preserving your vision.</strong>
                </p>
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

export default GlaucomaClinic;