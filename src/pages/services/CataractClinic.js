import React, { useState } from 'react';

const CataractClinic = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "How do I know when I have a cataract in Mumbai?",
      answer: "Common signs include blurry or cloudy vision, sensitivity to bright lights, needing more light to read, frequent changes in eyeglass prescription, double vision in one eye, fading or yellowing of colors, and poor night vision. These symptoms usually develop gradually and painlessly. At Bhalanetra Eye Hospital, we provide comprehensive eye examinations to diagnose cataracts early."
    },
    {
      question: "Can I have any other treatment for cataract besides surgery?",
      answer: "In early stages, vision changes can be managed with updated glasses or brighter lighting. However, once cataracts significantly affect your daily activities, surgery is the only effective treatment to restore clear vision. Bhalanetra Eye Hospital offers advanced cataract surgery options in Mumbai."
    },
    {
      question: "When should I consider cataract surgery in Mumbai?",
      answer: "Surgery should be considered when cataracts interfere with your daily activities like reading, driving, or working. You don't need to wait until the cataract is 'ripe' - modern surgery can be performed whenever your vision affects your quality of life."
    },
    {
      question: "Should I wait till the cataract advances or matures?",
      answer: "No, you don't need to wait. This is an outdated concept. Modern cataract surgery at Bhalanetra Eye Hospital can be performed safely at any stage when your vision is affected. In fact, waiting too long can make surgery more complex and recovery longer."
    },
    {
      question: "Which is the best technique for cataract surgery in Mumbai?",
      answer: "Phacoemulsification (ultrasonic cataract removal) is the gold standard technique. It involves making a small incision, using ultrasound to break up the cataract, and inserting a new artificial lens. At Bhalanetra Eye Hospital, we also offer laser cataract surgery for even more precision."
    },
    {
      question: "Which is the best lens for cataract surgery?",
      answer: "The choice depends on your lifestyle and visual needs. Options include monofocal lenses (for distance or near vision), multifocal lenses (for both distance and near), and toric lenses (for astigmatism correction). Our specialists at Bhalanetra Eye Hospital will recommend the best option for you."
    },
    {
      question: "What is the cost of cataract surgery in Mumbai?",
      answer: "The cost depends on the type of procedure, technology used, and choice of intraocular lens (IOL). At Bhalanetra Eye Hospital, we ensure affordable cataract surgery in Mumbai without compromising safety, technology, or care. We offer customized treatment plans for every budget."
    },
    {
      question: "What precautions should I take after cataract surgery?",
      answer: "Avoid heavy lifting, bending over, swimming, and getting water in your eyes for the first week. Don't rub your eyes, wear makeup around the eyes initially, and use prescribed eye drops as directed. Follow all post-operative instructions from your Bhalanetra Eye Hospital specialist carefully."
    },
    {
      question: "Will I require glasses after cataract surgery in Mumbai?",
      answer: "This depends on the type of lens implanted. With standard monofocal lenses, you may need glasses for reading or distance. With premium multifocal or accommodating lenses available at Bhalanetra Eye Hospital, you may have reduced dependence on glasses for most activities."
    },
    {
      question: "When can I resume daily routine after cataract surgery?",
      answer: "Most patients can resume light activities the next day and return to work within a few days. Full recovery typically takes 4-6 weeks. Your doctor at Bhalanetra Eye Hospital will provide specific guidelines based on your healing progress and type of work."
    },
    {
      question: "What is After-cataract or secondary cataract?",
      answer: "After-cataract (posterior capsule opacification) occurs when the membrane behind the artificial lens becomes cloudy months or years after surgery. It's easily treated with a quick, painless laser procedure called YAG laser capsulotomy, available at Bhalanetra Eye Hospital."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div>
      {/* Header Banner */}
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
                  Cataract Surgery in Mumbai
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="#what-is-cataract" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is Cataract?
                    </a>
                  </li>
                  <li>
                    <a href="/services/phacoemulsification" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Phacoemulsification
                    </a>
                  </li>
                  <li>
                    <a href="/services/laser-cataract-surgery" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Laser Cataract Surgery
                    </a>
                  </li>
                  <li>
                    <a href="/services/premium-iol-surgery" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Premium IOL Surgery
                    </a>
                  </li>
                  <li>
                    <a href="/services/intra-ocular-lenses" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Intraocular Lenses
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div id="what-is-cataract" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Cataract Surgery in Mumbai
                </h1>
                
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  What is Cataract?
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  A cataract is a common age-related eye condition where the natural lens of the eye becomes cloudy, leading to blurred or hazy vision. It can make reading, driving, or even recognizing faces difficult. If left untreated, cataracts can cause severe vision loss.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  The good news is that <strong>cataract surgery is one of the safest and most effective treatments worldwide</strong>. At <strong>Bhalanetra Eye Hospital</strong>, we specialize in <strong>advanced cataract surgery in Mumbai</strong> using modern technology and premium intraocular lenses (IOLs) for crystal-clear vision. The surgery usually takes less than an hour, and patients go home the same day and can resume daily activities like reading or watching TV the very next day.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Types of Cataract Surgery We Offer
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Every eye is unique, and we provide a range of surgical options to suit your vision needs and lifestyle:
                </p>
                
                <div className="space-y-6 mb-6">
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>1. Phacoemulsification (Phaco Surgery)</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>The most common and advanced method. A small incision is made, the cloudy lens is broken using ultrasound waves, and replaced with an artificial lens. Recovery is fast and stitches are not required.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>2. Laser Cataract Surgery (Femtosecond Laser)</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>A bladeless and highly precise procedure. The laser makes incisions and softens the cataract, allowing for a smoother and more accurate lens replacement. It offers enhanced safety and faster healing.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>3. Micro-Incision Cataract Surgery (MICS)</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Performed through an even smaller incision than phaco surgery, ensuring minimal discomfort, quicker recovery, and stable long-term results.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>4. Premium IOL Cataract Surgery</h3>
                    <p className="text-gray-700 mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Apart from removing cataracts, patients can choose advanced intraocular lenses like:</p>
                    <ul className="list-disc list-inside ml-4 space-y-1 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li><strong>Multifocal IOLs</strong> — Clear vision for both near and far distances</li>
                      <li><strong>Toric IOLs</strong> — Corrects astigmatism along with cataracts</li>
                      <li><strong>Accommodating IOLs</strong> — Mimics the natural focusing ability of the eye</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  What Causes Cataract?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  A cataract occurs when the clear lens of the eye gradually becomes cloudy, leading to blurred or dull vision. This lens, located just behind the iris, plays a key role in focusing light onto the retina and contributes about 33% of the eye's focusing power.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  At birth, the lens is soft and flexible, almost jelly-like. But with age, it begins to harden and loses its ability to change shape. This is why many people need reading glasses in their mid-forties, a condition known as presbyopia. Over time, the proteins in the lens start to break down or clump together, forming cloudy patches that lead to cataracts.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  In most cases, cataracts develop slowly as part of the natural aging process. However, they can also occur earlier due to inherited conditions, eye injuries, previous eye surgeries, or long-term inflammation. At Bhalanetra Eye Hospital, we offer the best cataract treatment in Mumbai, combining expert diagnosis with compassionate care.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Benefits of Cataract Surgery
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Cataract surgery doesn't just restore clarity—it improves quality of life.
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Clear, sharp vision</strong> within days</li>
                  <li><strong>Quick, painless, and safe procedure</strong></li>
                  <li><strong>Freedom from cloudy or blurred eyesight</strong></li>
                  <li><strong>Improved night vision</strong> and reduced glare</li>
                  <li><strong>Fast recovery</strong>—most patients resume daily activities within a few days</li>
                  <li><strong>Permanent solution</strong>—cataracts do not return after surgery</li>
                  <li><strong>Better quality of life</strong> for work, reading, and outdoor activities</li>
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  What are the Symptoms of Cataracts?
                </h2>
                
                {/* Cataract Image */}
                <div className="mb-6">
                  <img 
                    src="/images/cataract2.webp" 
                    alt="Cataract symptoms - Bhalanetra Eye Hospital Mumbai" 
                    className="w-full max-w-md mx-auto rounded-lg shadow-lg"
                  />
                </div>

                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Cataracts usually develop slowly and painlessly. The most common sign is a gradual decrease in clear vision. In early stages, the clouding of the lens might be mild, but over time, it can make daily activities like reading or driving difficult.
                </p>
                
                <h3 className="text-lg font-semibold mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>Common cataract symptoms include:</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Blurry or cloudy vision</li>
                  <li>Sensitivity to bright lights or glare</li>
                  <li>Needing more light to read</li>
                  <li>Frequent changes in eyeglass prescription</li>
                  <li>Double vision in one eye</li>
                  <li>Fading or yellowing of colors</li>
                  <li>Poor night vision</li>
                </ul>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  You might not notice these changes right away. Sometimes, cataracts are found during a routine eye exam before symptoms appear. While early vision changes can be managed with glasses or brighter lighting, surgery becomes necessary once your vision is noticeably affected.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Cataract Surgery Cost in Mumbai
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  The cost of cataract surgery depends on the type of procedure, technology used, and the choice of intraocular lens (IOL). At <strong>Bhalanetra Eye Hospital</strong>, we ensure <strong>affordable cataract surgery in Mumbai</strong> without compromising safety, technology, or care.
                </p>
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Our team will guide you through the available options and help you choose the most suitable and cost-effective treatment plan for your specific needs and budget.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  How to Prepare for Cataract Surgery?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  To get the best results, follow these simple steps before surgery:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Complete eye evaluation</strong> — Our specialists will measure your eye, corneal shape, and recommend the right IOL</li>
                  <li><strong>Stop wearing contact lenses</strong> a few days before surgery (if advised)</li>
                  <li><strong>Avoid heavy meals</strong> just before the surgery</li>
                  <li><strong>Inform your doctor</strong> about existing health conditions and medications</li>
                  <li><strong>Arrange for someone to accompany you</strong>, as you won't be able to drive home post-surgery</li>
                </ol>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Common Cataract Risk Factors
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Common risk factors for cataract include:
                </p>
                <ul className="space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Age:</strong> Cataracts are more common in people over 60</li>
                  <li><strong>Medical conditions:</strong> Diabetes, glaucoma, and other health issues can lead to cataracts, but managing these conditions can help reduce the risk</li>
                  <li><strong>Eye injuries:</strong> Injuries from accidents, chemicals, extreme temperatures, or radiation can cause traumatic cataracts</li>
                  <li><strong>Sunlight exposure:</strong> Too much UV light from the sun can speed up cataract formation. Wearing sunglasses with UV protection helps</li>
                  <li><strong>Smoking:</strong> Smokers have a higher chance of developing cataracts. Quitting smoking lowers your risk</li>
                </ul>
                <p className="text-gray-700 mt-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  If you are noticing vision changes or just want peace of mind, it's a good idea to seek immediate care from experienced specialists like those at Bhalanetra Eye Hospital.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Aftercare: What to Do After Cataract Surgery?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Recovery after cataract surgery is usually smooth and quick. Follow these steps for best healing:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Use prescribed eye drops</strong> to prevent infection and speed recovery</li>
                  <li><strong>Avoid rubbing your eyes</strong> or applying pressure</li>
                  <li><strong>Wear protective sunglasses</strong> outdoors to protect from dust and sunlight</li>
                  <li><strong>Avoid swimming, heavy lifting, and strenuous activity</strong> for 2–3 weeks</li>
                  <li><strong>Limit screen time</strong> in the first few days</li>
                  <li><strong>Attend follow-up visits</strong> so your doctor can monitor healing</li>
                </ul>
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Most patients notice a dramatic improvement in their vision within just a few days.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Why Choose Bhalanetra Eye Hospital for Cataract Surgery in Mumbai?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  At <strong>Bhalanetra Eye Hospital</strong>, we are committed to providing the <strong>best cataract surgery in Mumbai</strong> with a focus on safety, comfort, and advanced care.
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Experienced cataract surgeons with years of expertise</li>
                  <li>Advanced phaco and laser cataract technology</li>
                  <li>Wide range of premium intraocular lenses (IOLs)</li>
                  <li>Affordable cataract treatment options for every patient</li>
                  <li>High safety standards and personalized care</li>
                  <li>Quick recovery with lasting results</li>
                </ul>
              </div>

              {/* FAQ Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Frequently Asked Questions - Cataract Surgery in Mumbai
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
                  Book Your Cataract Surgery Consultation Today
                </h2>
                <p className="text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Don't let cataracts affect your lifestyle. At <strong>Bhalanetra Eye Hospital</strong>, we provide <strong>safe, advanced, and affordable cataract surgery in Mumbai</strong> with expert care at every step.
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
                    type="submit"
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

export default CataractClinic;