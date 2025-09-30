import React, { useState } from 'react';

const CustomLasik = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What makes Custom LASIK different from regular LASIK?",
      answer: "Custom LASIK uses Wavefront-guided technology to create a personalized 'vision map' of your eyes, correcting even the smallest imperfections that regular LASIK cannot address. This results in sharper, more precise vision correction tailored specifically to your unique eye characteristics."
    },
    {
      question: "How long does Custom LASIK take and what's the recovery like?",
      answer: "The Custom LASIK procedure takes about 15 minutes for both eyes. Most patients notice clearer vision within 24 hours and can return to normal activities within 24-48 hours. Complete healing and vision stability typically occurs within 3 months."
    },
    {
      question: "Can Custom LASIK improve my night vision?",
      answer: "Yes, Custom LASIK is specifically designed to reduce glare and halos around lights, especially beneficial for night driving. The Wavefront-guided technology corrects higher-order aberrations that often cause night vision problems."
    },
    {
      question: "Is Custom LASIK safer than traditional LASIK?",
      answer: "Custom LASIK uses blade-free IntraLase femtosecond laser technology and advanced eye-tracking systems that monitor eye position 200 times per second. This makes it safer and more precise than traditional blade-based LASIK procedures."
    },
    {
      question: "Who is the best candidate for Custom LASIK?",
      answer: "Ideal candidates are 18+ years old with stable vision for at least one year, have common refractive errors (myopia, hyperopia, astigmatism), want freedom from glasses/contacts, and especially those seeking improved night vision and reduced glare."
    },
    {
      question: "Will I need to stop wearing contact lenses before Custom LASIK?",
      answer: "Yes, you'll need to stop wearing contact lenses 1-2 weeks before surgery (soft lenses) or 3-4 weeks (hard lenses). This allows your cornea to return to its natural shape for accurate pre-surgical measurements."
    },
    {
      question: "Can Custom LASIK correct astigmatism and high prescriptions?",
      answer: "Yes, Custom LASIK is excellent for correcting astigmatism and can handle a wide range of prescriptions. The Wavefront-guided technology is particularly effective for complex vision errors that standard LASIK may not fully address."
    },
    {
      question: "What should I expect during Custom LASIK recovery?",
      answer: "You'll use prescribed eye drops, avoid rubbing your eyes, limit screen time initially, and attend follow-up visits. Most patients return to work within 1-2 days, but complete healing takes up to 3 months for optimal results."
    },
    {
      question: "Are the results of Custom LASIK permanent?",
      answer: "Custom LASIK provides long-lasting results designed to last for years. The precise correction and advanced technology ensure excellent vision stability. However, natural age-related changes like presbyopia may still occur after age 40."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div>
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
                  More About LASIK
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/services/lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is Lasik ?
                    </a>
                  </li>
                  <li>
                    <a href="/services/types-of-lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Types of Lasik
                    </a>
                  </li>
                  <li>
                    <a href="/services/femtolasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is Femtolasik ?
                    </a>
                  </li>
                  <li>
                    <a href="/services/custom-lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Custom Lasik
                    </a>
                  </li>
                  <li>
                    <a href="/services/am-i-suitable-for-lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Am I Suitable for Lasik ?
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div id="custom-lasik" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  CUSTOM LASIK
                </h1>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Custom LASIK is an advanced type of Lasik Laser Eye Surgery that corrects your vision with a level of accuracy standard LASIK cannot match. Using Wavefront-guided LASIK technology, our specialists create a personalized "vision map" of your eyes during your Pre-LASIK evaluation. This map captures even the smallest imperfections in how your eyes focus light, allowing us to plan a treatment unique to you.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  We perform Blade-free LASIK using the IntraLase femtosecond laser, a laser system that creates a precise corneal flap without using a blade. This makes the procedure safer, more comfortable, and more consistent.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  WHO SHOULD CONSIDER CUSTOM LASIK ?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Custom LASIK is designed for people who want clear, sharp vision without depending on glasses or contact lenses. You may be a good candidate if you:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Are 18 years or older with stable vision</strong> – Your prescription should not have changed in the past year.</li>
                  <li><strong>Have common refractive errors</strong> – This includes:
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-6 mt-2">
                      <li>Myopia (nearsightedness) – difficulty seeing far objects clearly.</li>
                      <li>Hyperopia (farsightedness) – difficulty seeing near objects clearly.</li>
                      <li>Astigmatism – blurred or distorted vision caused by an irregularly shaped cornea.</li>
                    </ul>
                  </li>
                  <li><strong>Want freedom from visual aids</strong> – Enjoy daily life, sports, travel, and social activities without glasses or contact lenses.</li>
                  <li><strong>Are looking for improved night vision and reduced glare</strong> – Wavefront-guided LASIK can help minimise halos and glare around lights, especially while driving at night.</li>
                </ul>
                <p className="text-gray-700 mt-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  A Pre-LASIK evaluation at Bhalanetra Eye hospital will confirm if your eyes are healthy and suitable for this procedure.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  BENEFITS OF CUSTOM LASIK
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  At Bhalanetra Eye hospital, Custom LASIK isn't a one-size-fits-all procedure. It's a personalised vision correction plan built around the exact measurements, shape, and needs of your eyes for the clearest results possible:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Sharper, clearer vision</strong> – Most patients see as clearly after Custom LASIK as someone with perfect natural eyesight, often without needing glasses or contact lenses.</li>
                  <li><strong>Better night driving</strong> – Reduced glare and halos, which are rings or bursts of light that can appear around headlights or streetlights at night.</li>
                  <li><strong>Quick recovery</strong> – The procedure takes only 15 minutes for both eyes, and most people can return to normal activities within 24 hours.</li>
                  <li><strong>Long-term vision stability</strong> – Results are designed to last for years, due to precise correction and advanced Wavefront-guided LASIK technology.</li>
                  <li><strong>Freedom from glasses and contact lenses</strong> – Enjoy everyday activities without the hassle of visual aids.</li>
                  <li><strong>Advanced correction for unique vision errors</strong> – Treats higher-order aberrations (subtle focusing errors that standard LASIK may not fix) for crisper, more natural vision.</li>
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  STEP-BY-STEP CUSTOM LASIK PROCEDURE
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Here's a clear breakdown of each stage in your Custom LASIK procedure, so you know exactly what will happen on the day of your treatment.
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Step 1: Comprehensive Pre-LASIK Evaluation</h3>
                    <p className="text-gray-700 mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>We start with a complete eye check-up to see if you are a good candidate. This includes:</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li>A corneal scan to check the shape and surface of your eye.</li>
                      <li>A thickness check to make sure your cornea is suitable for Custom LASIK.</li>
                      <li>A vision map to find even the smallest focusing errors.</li>
                      <li>A tear film check to ensure your eyes stay moist and healthy after surgery.</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Step 2: Blade-Free Flap Creation</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Using a femtosecond laser, a computer-guided laser light, we gently create a thin flap on the surface of your eye. No blades are used, this makes the process safer, more precise, and more comfortable.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Step 3: Custom Laser Reshaping</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>A second laser, called an excimer laser, reshapes your cornea based on your personal vision map. This step corrects your eyesight, and an eye-tracking system keeps the laser perfectly aligned even if your eye moves slightly.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Step 4: Flap Repositioning & Healing</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>We gently place the flap back in position, where it naturally seals without stitches. Your eyes then start to heal right away.</p>
                  </div>
                </div>
                
                <p className="text-gray-700 mt-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  It takes around 15 minutes for both eyes, the procedure is painless, and most patients notice clearer vision within 24 hours.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Is Custom LASIK Safe?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Yes. At Bhalanetra Eye hospital, every Custom LASIK treatment is designed with your safety and comfort as the top priority. We combine advanced Blade-free LASIK technology with careful planning to ensure the best possible results.
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Eye-tracking LASIK</strong> – A tracking system monitors your eye position 200 times per second during the procedure. If your eye moves, the laser adjusts instantly to stay perfectly aligned.</li>
                  <li><strong>Precise laser calibration</strong> – Before your surgery, the excimer laser is carefully tested and adjusted to deliver the exact correction your eyes require, reducing the risk of overcorrection or undercorrection.</li>
                  <li><strong>Blade-free technology</strong> – The IntraLase femtosecond laser creates a thin flap without using a blade, lowering the chance of flap-related complications and making the process more comfortable.</li>
                  <li><strong>Post-LASIK care plan</strong> – You will receive clear aftercare instructions and regular follow-up visits to minimise side effects like dry eye after LASIK or post-LASIK halos (rings of light that may appear around bright objects at night).</li>
                </ul>
                <p className="text-gray-700 mt-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  By combining precise technology with experienced surgical care, we make Custom LASIK a safe, reliable, and life-changing vision correction option.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  CUSTOM LASIK RECOVERY & AFTERCARE
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Healing after Custom LASIK is usually quick, but following the right aftercare steps will help you get the best possible results and avoid complications.
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Follow your eye drop regimen after LASIK</strong> – You will be given special antibiotic drops to prevent infection and anti-inflammatory drops to reduce swelling and promote healing. Use them exactly as instructed.</li>
                  <li><strong>Protect your eyes</strong> – Avoid rubbing your eyes, swimming, heavy workouts, or being in dusty or smoky environments for a few weeks. This prevents irritation and helps the LASIK flap heal properly.</li>
                  <li><strong>Limit screen time</strong> – Reduce computer, phone, and TV use for the first couple of days to avoid eye strain and dryness.</li>
                  <li><strong>Attend all follow-up visits after LASIK</strong> – These check-ups let your surgeon monitor healing and ensure your vision is improving as expected.</li>
                  <li><strong>Expect a quick recovery</strong> – Most patients notice clearer vision within 24-48 hours, but complete healing and long-term vision stability can take up to 3 months.</li>
                </ul>
                <p className="text-gray-700 mt-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  By following these simple aftercare steps, you can enjoy your new, sharper vision for years to come.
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

export default CustomLasik;