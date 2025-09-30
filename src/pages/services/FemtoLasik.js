import React, { useState } from 'react';

const FemtoLasik = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What is the difference between FemtoLASIK and SMILE eye surgery?",
      answer: "FemtoLASIK creates a flap and uses an excimer laser to reshape the cornea, while SMILE creates a small incision and removes a lens-shaped piece of tissue. FemtoLASIK can treat a wider range of prescriptions and has a longer track record, while SMILE is minimally invasive with potentially less dry eye risk."
    },
    {
      question: "Is FemtoLASIK better than PRK or LASEK?",
      answer: "FemtoLASIK offers faster recovery and less discomfort compared to PRK/LASEK. However, PRK may be better for patients with very thin corneas or those involved in contact sports. Your surgeon will recommend the best option based on your specific eye characteristics and lifestyle."
    },
    {
      question: "How long do FemtoLASIK results last?",
      answer: "FemtoLASIK results are permanent for your current prescription. However, natural age-related changes like presbyopia (reading difficulties after 40) may still occur. The vast majority of patients maintain their improved vision for decades."
    },
    {
      question: "Can FemtoLASIK be repeated if my vision changes later?",
      answer: "Enhancement procedures are possible if needed, though they're rarely required. Less than 5% of patients need touch-ups. Any enhancement would depend on corneal thickness and overall eye health at the time."
    },
    {
      question: "What if I blink or move my eye during the surgery?",
      answer: "Modern laser systems have sophisticated eye tracking technology that follows your eye movements. If you blink or move significantly, the laser automatically pauses and resumes when your eye is properly positioned, ensuring precise treatment."
    },
    {
      question: "Is FemtoLASIK suitable for people with dry eyes?",
      answer: "FemtoLASIK actually has a lower risk of causing dry eyes compared to traditional LASIK. However, existing dry eye conditions should be treated before surgery. Our team will evaluate and optimize your eye surface health prior to the procedure."
    },
    {
      question: "Will I need to stop wearing contact lenses before FemtoLASIK?",
      answer: "Yes, you'll need to stop wearing contact lenses 1-2 weeks before surgery (soft lenses) or 3-4 weeks (hard lenses). This allows your cornea to return to its natural shape for accurate measurements and better surgical outcomes."
    },
    {
      question: "How soon can I return to work or drive after FemtoLASIK?",
      answer: "Most patients can return to work and drive within 24-48 hours after FemtoLASIK. You'll have a follow-up appointment the day after surgery to confirm your vision meets driving requirements before resuming these activities."
    },
    {
      question: "Are there any long-term risks with FemtoLASIK?",
      answer: "FemtoLASIK has an excellent long-term safety profile. Serious complications are rare (less than 1%). The most common long-term considerations are natural aging changes to vision and the potential need for reading glasses after age 40-45."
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
              <div id="femtolasik" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  What is FEMTOLASIK?
                </h1>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  FemtoLASIK, also known as bladeless LASIK or Z-LASIK is an advanced type of Lasik Laser Eye Surgery that uses a laser instead of a blade to create a flap in the cornea, the clear front part of your eye.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  This laser called a femtosecond laser is performed with extreme precision and safety, making the procedure gentler and faster to heal. FemtoLASIK is especially suitable for people with thin corneas, high eye power (myopia), or those who are nervous about blades near the eye.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  HOW DOES FEMTOLASIK WORK?
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  FemtoLASIK uses two types of lasers, a femtosecond laser and an excimer laser to correct your vision. Here's how the Z-LASIK or FemtoLASIK procedure works from start to finish:
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>1. Pre-LASIK Evaluation</h3>
                    <p className="text-gray-700 mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>Before surgery, we do a complete eye analysis to check:</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li>Your corneal thickness.</li>
                      <li>Shape and curvature (via topography and tomography).</li>
                      <li>Power and vision stability.</li>
                      <li>Any signs of dryness or eye disease.</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>2. Flap Creation – Femtosecond Laser</h3>
                    <p className="text-gray-700 mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>Instead of using a blade, the femtosecond laser creates a precise, ultra-thin flap on the outer layer of your cornea.</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li>This takes just a few seconds.</li>
                      <li>It's completely painless, you may feel only light pressure.</li>
                      <li>The flap edges are clean and vertical, which ensures it fits back perfectly.</li>
                    </ul>
                    <p className="text-gray-700 mt-3" style={{ fontFamily: 'Muli, sans-serif' }}>This step makes FemtoLASIK blade-free, and Z-LASIK even more advanced by using a dual-scan system for more control and smoother flap lift.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>3. Vision Correction – Excimer Laser</h3>
                    <p className="text-gray-700 mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>After lifting the flap, a second laser (excimer laser) is used to gently reshape the cornea based on your exact eye prescription.</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li>This corrects myopia (nearsightedness), hyperopia (farsightedness), or astigmatism.</li>
                      <li>The reshaping changes how light focuses inside your eye, giving you clear vision without glasses.</li>
                    </ul>
                    <p className="text-gray-700 mt-3" style={{ fontFamily: 'Muli, sans-serif' }}>The excimer laser is guided by detailed measurements from your pre-LASIK scans including corneal topography, tomography, and wavefront analysis to ensure every pulse is placed with micron-level precision for your unique eye.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>4. Flap Repositioning and Healing</h3>
                    <p className="text-gray-700 mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>Once the reshaping is done:</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li>The flap is gently placed back like a manhole cover.</li>
                      <li>No stitches are needed, the flap stays in place naturally.</li>
                      <li>Eye drops are applied to prevent infection and dryness.</li>
                    </ul>
                    <p className="text-gray-700 mt-3" style={{ fontFamily: 'Muli, sans-serif' }}>The laser time is 30 seconds per eye, and the whole surgery lasts only for 10-15 minutes. You will rest for a short while and then head home. Vision typically improves within hours.</p>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  BENEFITS OF FEMTOLASIK (Z-LASIK)
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Wondering why so many patients are choosing FemtoLASIK over traditional LASIK? These benefits will help you understand why:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>100% Blade-Free Surgery:</strong> No cutting tools or blades are used at any point. This significantly reduces surgical risks and makes the entire procedure more controlled, predictable, and reassuring for patients.</li>
                  <li><strong>Quick and Painless:</strong> 10 to 15 minutes per eye, and numbing eye drops are used to keep you completely comfortable. Most patients feel only light pressure or a moment of mild discomfort but no pain during or after the procedure.</li>
                  <li><strong>Safe for Thin Corneas:</strong> If you were told you are not a candidate for regular LASIK due to thin corneas, FemtoLASIK may still be a safe option. It creates an ultra-thin, uniform flap that preserves more of your natural corneal strength.</li>
                  <li><strong>High Precision with Even Flap Thickness:</strong> Unlike blade-created flaps that can be uneven or unpredictable, the femtosecond laser produces a flap with the same thickness across the eye. This reduces complications and supports smoother healing and more stable vision.</li>
                  <li><strong>Faster Healing Time:</strong> Most patients begin to see clearly within a few hours, and are back to regular routines within 24 to 48 hours. Less trauma to the eye means a faster and more comfortable recovery.</li>
                  <li><strong>Reduced Risk of Side Effects:</strong> FemtoLASIK lowers the chance of issues like dry eyes, glare, halos, or night vision problems that are sometimes seen with traditional LASIK. A smoother flap and more accurate treatment zone reduce these effects significantly.</li>
                  <li><strong>Better Night Vision & Contrast Sensitivity:</strong> Many patients report sharper vision in dim lighting, such as when driving at night or reading in low light. Z-LASIK's smooth flap profile helps your eyes handle different lighting conditions more naturally.</li>
                  <li><strong>High-Definition Visual Clarity:</strong> FemtoLASIK often delivers 20/20 vision or better and in some cases, even 20/15. That means your vision after surgery may be sharper than what you achieved with glasses or contact lenses.</li>
                  <li><strong>Lower Risk of Ectasia:</strong> Ectasia is a rare complication where the cornea weakens and bulges after LASIK. With FemtoLASIK, the laser creates a flap that preserves more corneal tissue, reducing the risk and providing better long-term stability.</li>
                  <li><strong>Customized Flap Placement:</strong> With advanced technology, the surgeon can digitally preview and adjust the flap's position before it's created. This ensures that the flap is centered precisely, which is not possible when using a manual blade.</li>
                  <li><strong>Minimal Inflammation:</strong> The Ziemer FEMTO LDV laser uses very low energy to create the flap, which means less disturbance to the eye tissue. This reduces inflammation, irritation, and speeds up healing after the procedure.</li>
                  <li><strong>Smooth Flap Lift:</strong> The flap made by the laser lifts smoothly and fits back like a perfect lid. This tight, even fit reduces the chances of flap wrinkles, healing problems, or cells growing under the flap (epithelial ingrowth).</li>
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  FEMTOLASIK vs TRADITIONAL LASIK (BLADE LASIK)
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300" style={{ fontFamily: 'Muli, sans-serif' }}>
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-2 text-left font-bold">Feature</th>
                        <th className="border border-gray-300 px-4 py-2 text-left font-bold">FemtoLASIK (Blade-Free)</th>
                        <th className="border border-gray-300 px-4 py-2 text-left font-bold">Traditional LASIK (Blade-Based)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 px-4 py-2 font-semibold">Flap creation method</td>
                        <td className="border border-gray-300 px-4 py-2">Laser (Femtosecond laser), no blade used</td>
                        <td className="border border-gray-300 px-4 py-2">Mechanical blade (Microkeratome)</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-4 py-2 font-semibold">Flap precision</td>
                        <td className="border border-gray-300 px-4 py-2">Highly precise, flap has even thickness for better safety and accuracy</td>
                        <td className="border border-gray-300 px-4 py-2">May be uneven, blade-created flaps can vary in thickness</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 px-4 py-2 font-semibold">Safety</td>
                        <td className="border border-gray-300 px-4 py-2">Fewer complications, lower risk of flap-related issues</td>
                        <td className="border border-gray-300 px-4 py-2">Higher risk of flap irregularities and related problems</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-4 py-2 font-semibold">Suitable for thin cornea</td>
                        <td className="border border-gray-300 px-4 py-2">Yes, ideal for thin or irregular corneas</td>
                        <td className="border border-gray-300 px-4 py-2">Not recommended for patients with thin corneas</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 px-4 py-2 font-semibold">Recovery time</td>
                        <td className="border border-gray-300 px-4 py-2">Quick, most patients resume normal activities in 24-48 hours</td>
                        <td className="border border-gray-300 px-4 py-2">Slightly longer recovery and healing period</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-4 py-2 font-semibold">Visual outcomes</td>
                        <td className="border border-gray-300 px-4 py-2">More stable vision, better night vision, fewer side effects</td>
                        <td className="border border-gray-300 px-4 py-2">Side effects like glare, halos, or dry eyes</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Who is FemtoLASIK Best For?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  FemtoLASIK is ideal for people who:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>Have thin corneas and may not qualify for traditional blade LASIK.</li>
                  <li>Wear high power glasses due to strong myopia or astigmatism.</li>
                  <li>Are worried about blade-based surgery and want a gentler option.</li>
                  <li>Want the safest, most advanced LASIK technology available.</li>
                  <li>Need fast recovery because of an active lifestyle or work.</li>
                  <li>Are at higher risk of dry eyes or night vision problems.</li>
                  <li>Want better precision and long-term visual clarity.</li>
                </ul>
                <p className="text-gray-700 mt-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Before the surgery, we will do a full pre-LASIK evaluation which includes corneal scans, eye power checks, and dryness assessment. This helps us confirm if FemtoLASIK is the best and safest choice for your eyes.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Why Choose Bhalanetra Eye hospital for FemtoLASIK Treatment in Mumbai?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Choosing where to get Lasik Laser Eye Surgery is about trust, safety, and results. At Bhalanetra Eye hospital, we bring together cutting-edge technology, experienced surgeons, and personalized care to make sure you get the best possible outcome. Here's why thousands of patients choose us:
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>25+ Years of Trusted Eye Care</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>We have been transforming lives through vision correction since 1996. Our legacy is built on medical ethics, precision, and compassion.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Experts in FemtoLASIK & Z-LASIK in India</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>We were among the first to bring bladeless LASIK and Ziemer FemtoLASER technology to India, offering a safer and more advanced alternative to traditional LASIK. We continuously upgrade our techniques and technology to ensure every patient receives the most precise, comfortable, and effective treatment possible.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Offer World-Class Laser Technology</h3>
                    <p className="text-gray-700 mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>We use some of the most advanced laser systems available globally to ensure every patient gets safer treatment, faster healing, and clearer results like:</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li><strong>Ziemer FEMTO LDV laser</strong> - The world's fastest and most precise femtosecond laser. It uses gentler energy to create ultra-smooth flaps with less inflammation and quicker recovery.</li>
                      <li><strong>NIDEK Diagnostic Suite</strong> - High-precision imaging tools that scan your eye in 3D, helping us plan your treatment with micron-level accuracy. This means customized, reliable vision correction with fewer risks.</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Personalized Eye Treatment for Every Patient</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Every eye is different which is why we design a customized LASIK plan for you after a detailed pre-surgery evaluation. We treat each patient with right care, attention, and precision your eyes deserve.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Trusted by Thousands, Proven by Results</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>We've helped over 100,000 patients achieve freedom from glasses, with 97% of our FemtoLASIK patients attaining 6/6 vision or better, often sharper than with glasses or contact lens. Rated 4.5 on Practo and 4.9 on WorldClinics.net, Bhalanetra Eye hospital is trusted for not just results, but for the care and comfort patients experience at every step.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Safety, Comfort & Support at Every Step of the Way</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>From your first consultation to your final follow-up, we're by your side. Our team takes the time to explain every detail, answer your questions, and make sure you feel calm, confident, and fully cared for, never rushed, always respected.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Accredited, Ethical & Internationally Trusted</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Bhalanetra Eye hospital is NABH accredited and known for its ethical standards and clinical excellence. We're trusted by both local families and international patients, earning recognition for safe, transparent, and patient-first care.</p>
                  </div>
                </div>
                
                <p className="text-gray-700 mt-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Our FemtoLASIK services are personally led by Dr. Vaishal Kenia, one of Mumbai's most respected ophthalmologists with over 25 years of surgical experience. He has performed thousands of successful LASIK and FemtoLASIK procedures and was among the first in India to adopt Z-LASIK technology. His expertise ensures your eyes are in the safest hands.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Still Wearing Glasses? You Might Not Have To.
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Your glasses-free life could start today. Thousands have trusted Bhalanetra Eye hospital for advanced, blade-free Lasik Eye Treatment in Mumbai - now it's your turn.
                </p>
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Let's find out if you're a candidate. Book your consultation now.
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

export default FemtoLasik;