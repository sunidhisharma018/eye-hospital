import React, { useState } from 'react';

const SquintPaediatric = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What is squint eye treatment, and why is it important?",
      answer: "Squint, also known as strabismus, is a condition where the eyes do not align properly and point in different directions. This can affect vision, depth perception, and eye appearance. Squint treatment at Bhalanetra Eye Hospital helps correct misaligned eyes, improve binocular vision, prevent complications like amblyopia (lazy eye), and enhance overall eye appearance and confidence."
    },
    {
      question: "What are the different types of squint treatment in Mumbai?",
      answer: "Treatment options include Squint Surgery (adjusts eye muscles to realign the eyes), Botox Injections (temporary treatment for certain squints), Glasses or Prisms (correct refractive errors), and Vision Therapy/Eye Exercises (improves coordination). At Bhalanetra Eye Hospital, we recommend the most suitable option after detailed examination."
    },
    {
      question: "When should I take my child to a squint eye specialist in Mumbai?",
      answer: "You should consult a squint specialist if you notice your child's eyes don't align properly, if one eye turns in/out/up/down, if they close one eye frequently, tilt their head, or complain of double vision. Early diagnosis is crucial - ideally before age 3-4 years to prevent amblyopia and preserve binocular vision."
    },
    {
      question: "Can adults also develop squint, and how is it treated?",
      answer: "Yes, adults can develop squint due to trauma, thyroid eye disease, myasthenia gravis, sixth cranial nerve palsy, muscle trauma, or diabetes-related complications. Adult-onset squint often causes double vision and may require different treatment approaches than childhood squint at Bhalanetra Eye Hospital."
    },
    {
      question: "Is squint surgery safe, and what is the recovery like?",
      answer: "Squint surgery at Bhalanetra Eye Hospital is generally safe and effective. The procedure involves adjusting eye muscles to improve alignment. Recovery is typically quick - most patients can return to normal activities within a few days. Follow-up appointments are important to monitor healing and ensure optimal results."
    },
    {
      question: "What is the cost of squint eye treatment in Mumbai?",
      answer: "The cost depends on the type of treatment (surgery, Botox, or therapy), severity and complexity of squint, technology used, and post-treatment care requirements. At Bhalanetra Eye Hospital, we provide customized treatment plans and cost estimates based on your specific needs."
    },
    {
      question: "At what age can squint surgery be performed?",
      answer: "Squint surgery can be performed at any age, but timing depends on the type of squint. For some conditions, early surgery (around 6-12 months) is recommended to preserve binocular vision. Our specialists at Bhalanetra Eye Hospital determine the best timing based on your child's specific condition."
    },
    {
      question: "What should I do after squint treatment?",
      answer: "Post-treatment care includes using prescribed eye drops or medications, avoiding rubbing your eyes, limiting strain and strenuous activities for a few weeks, wearing protective glasses outdoors, and attending regular follow-ups to ensure proper alignment and vision improvement."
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
      />

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Left Sidebar Navigation */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6 sticky top-8">
                <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Squint Treatment in Mumbai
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
                  <li></li>
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="space-y-8" style={{ fontFamily: 'Muli, sans-serif' }}>
                
                <h1 className="text-3xl font-bold mb-8" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Squint Treatment in Mumbai - Expert Eye Care for All Ages
                </h1>

                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                    What is Squint Eye Treatment?
                  </h2>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Squint, also known as strabismus, is a condition where the eyes do not align properly and point in different directions. This can affect their vision, depth perception, and even eye appearance. While some cases can be managed with glasses or exercises, many patients require <strong>squint eye treatment</strong> or surgery to correct alignment and restore proper visual function.
                  </p>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Squint treatment helps:
                  </p>
                  
                  <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                    <li>Correct misaligned eyes</li>
                    <li>Improve binocular vision and depth perception</li>
                    <li>Prevent complications like amblyopia (lazy eye)</li>
                    <li>Enhance overall eye appearance and confidence</li>
                  </ul>
                  
                  <p className="text-gray-700">
                    If you are searching for <strong>squint treatment in Mumbai</strong>, our experienced eye specialists at Bhalanetra Eye Hospital provide advanced treatment options tailored to your needs.
                  </p>
                </div>

                {/* RIGHT-FLOAT IMAGE */}
                <div className="float-right ml-6 mb-4 w-[220px] md:w-[280px] lg:w-[320px]">
                  <img
                    src="/images/squint.webp"
                    alt="Squint Treatment Mumbai - Bhalanetra Eye Hospital"
                    className="w-full h-auto object-contain border border-blue-600 shadow-sm rounded-none"
                  />
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4" style={{ color: '#4169E1' }}>
                    Understanding Squint - A Common Vision Disorder
                  </h2>
                  
                  <div className="space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                      Squint, technically known as strabismus, is a condition where the two eyes do not align properly, meaning they don't look in the same direction at the same time. One eye may focus on an object while the other turns in, out, up, or down. This misalignment can be either constant (always present) or intermittent (appearing occasionally, often when the person is tired).
                    </p>
                    
                    <p className="text-gray-700 leading-relaxed">
                      Squint is more commonly observed in children, affecting about 2% of those under 3 years and around 3% of all children and young adults. It can affect just one eye consistently or switch between the eyes.
                    </p>
                    
                    <p className="text-gray-700 leading-relaxed">
                      As a leading squint eye specialist in Mumbai, Bhalanetra Eye Hospital provides comprehensive diagnosis and advanced treatment options for squint (strabismus), ensuring precise eye alignment and better vision outcomes.
                    </p>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4" style={{ color: '#4169E1' }}>
                    Different Types of Squint Treatment in Mumbai
                  </h2>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Depending on the type and severity of squint, various treatment options are available:
                  </p>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Squint Surgery (Strabismus Surgery)</h3>
                      <p className="text-gray-700">Adjusts eye muscles to realign the eyes for proper visual function.</p>
                    </div>
                    
                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Botox Injections</h3>
                      <p className="text-gray-700">Temporary treatment for certain types of squints, particularly effective in adults.</p>
                    </div>
                    
                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Glasses or Prisms</h3>
                      <p className="text-gray-700">Correct refractive errors contributing to squint and manage double vision.</p>
                    </div>
                    
                    <div>
                      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Vision Therapy / Eye Exercises</h3>
                      <p className="text-gray-700">Improves coordination between the eyes through specialized training.</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-700">
                    Your doctor will recommend the most suitable option after a detailed eye examination.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4" style={{ color: '#4169E1' }}>
                    Types of Squint
                  </h2>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Squint can vary based on the direction in which the affected eye turns. Understanding the different types is essential for proper diagnosis and treatment:
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-lg mb-2">Convergent Squint (Esotropia)</h4>
                      <p className="text-gray-700">
                        In this type, one eye turns inward, focusing toward the nose while the other eye looks straight ahead. Esotropia is one of the most common forms of squint.
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-lg mb-2">Divergent Squint (Exotropia)</h4>
                      <p className="text-gray-700">
                        This occurs when one eye turns outward, away from the nose, while the other remains focused. Exotropia is often noticed when a person is tired or looking at distant objects.
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-lg mb-2">Vertical Squint (Hypertropia / Hypotropia)</h4>
                      <p className="text-gray-700">
                        Vertical squints involve an upward (hypertropia) or downward (hypotropia) deviation of one eye, affecting depth perception and overall vision alignment.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4" style={{ color: '#4169E1' }}>
                    Benefits of Squint Eye Treatment
                  </h2>
                  
                  <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
                    <li><strong>Restores Proper Eye Alignment:</strong> Corrects eye positioning for better vision</li>
                    <li><strong>Improves Binocular Vision:</strong> Enhances depth perception and coordination</li>
                    <li><strong>Prevents Amblyopia:</strong> Reduces risk of lazy eye in children and adults</li>
                    <li><strong>Boosts Confidence:</strong> Improves appearance of the eyes and overall facial aesthetics</li>
                    <li><strong>Safe and Effective:</strong> Modern surgical and non-surgical techniques ensure minimal complications</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4" style={{ color: '#4169E1' }}>
                    Causes of Squint
                  </h2>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    The exact cause of squint in many children is often unclear. In most cases, it results from the brain having difficulty coordinating the eye muscles to move together properly. It's important to note that this isn't a problem with the eye muscles themselves but rather with the way the brain controls them.
                  </p>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Other factors that can lead to squint include:
                  </p>
                  
                  <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                    <li>Refractive Errors: Hypermetropia (long-sightedness), myopia (short-sightedness), or astigmatism</li>
                    <li>Unequal Refractive Error: Significant difference in the refractive power of each eye</li>
                    <li>Trauma: Head injury or certain brain conditions</li>
                    <li>Other medical conditions: Myasthenia Gravis, Sixth Cranial Nerve Palsy, Thyroid Eye Disease</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4" style={{ color: '#4169E1' }}>
                    How to Prepare for Squint Treatment
                  </h2>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Proper preparation ensures smooth treatment and recovery:
                  </p>
                  
                  <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                    <li><strong>Comprehensive Eye Check-up:</strong> Includes vision assessment, eye alignment tests, and muscle evaluation</li>
                    <li><strong>Discuss Medications:</strong> Inform your doctor about all medications and allergies</li>
                    <li><strong>Pre-Treatment Instructions:</strong> Follow guidelines for surgery or other procedures</li>
                    <li><strong>Arrange Assistance:</strong> Plan for someone to accompany you on the day of treatment</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4" style={{ color: '#4169E1' }}>
                    Cost of Squint Eye Treatment in Mumbai
                  </h2>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    The cost depends on factors such as:
                  </p>
                  
                  <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                    <li>Type of treatment (surgery, Botox, or therapy)</li>
                    <li>Severity and complexity of squint</li>
                    <li>Technology and surgical approach used</li>
                    <li>Post-treatment follow-up and care requirements</li>
                  </ul>
                  
                  <p className="text-gray-700">
                    Your eye specialist will provide a customized plan and cost estimate based on your specific needs.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4" style={{ color: '#4169E1' }}>
                    Early Diagnosis is Key
                  </h2>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Early diagnosis is critical for successful squint treatment. If the proper visual signals are not sent to the brain in the early months after birth, the child may develop amblyopia (lazy eye) and lose the ability to perceive depth (3D or binocular vision).
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4" style={{ color: '#4169E1' }}>
                    Why Choose Bhalanetra Eye Hospital for Squint Treatment in Mumbai?
                  </h2>
                  
                  <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                    <li>Experienced squint specialists with advanced surgical expertise</li>
                    <li>State-of-the-art diagnostic tools and treatment technology</li>
                    <li>Personalized treatment plans for every patient</li>
                    <li>Commitment to safe, precise, and long-lasting results</li>
                    <li>Comprehensive post-treatment care and regular monitoring</li>
                    <li>Specialized care for both children and adults</li>
                    <li>Advanced surgical and non-surgical treatment options</li>
                  </ul>
                  
                  <p className="text-gray-700 mt-4">
                    At Bhalanetra Eye Hospital, we provide compassionate care and cutting-edge solutions to correct squint, helping patients achieve better eye alignment, improved vision, and a higher quality of life.
                  </p>
                </div>

                {/* CLEAR FLOAT */}
                <div className="clear-both" />

                {/* FAQ Section */}
                <div>
                  <h2 className="text-2xl font-bold mb-6" style={{ color: '#4169E1' }}>
                    Frequently Asked Questions - Squint Treatment in Mumbai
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
                    Book Your Squint Treatment Consultation Today
                  </h2>
                  <p className="text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                    If you or your child have a squint or misaligned eyes, don't delay treatment. Book a consultation with our eye specialists today to learn more about <strong>squint treatment in Mumbai</strong> and restore proper eye alignment and vision.
                  </p>
                  <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                    <strong>Contact us to schedule your appointment and take the first step toward better eye alignment and improved vision.</strong>
                  </p>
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

export default SquintPaediatric;