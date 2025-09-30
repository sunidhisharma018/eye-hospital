import React, { useState } from 'react';

const Keratoconus = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What is keratoconus, and how does it affect vision?",
      answer: "Keratoconus is a progressive eye disease that causes the normally round cornea to thin and gradually bulge into a cone shape. This change in shape alters how light enters the eye, leading to distorted and blurry vision as it reaches the retina."
    },
    {
      question: "What are the common signs of keratoconus?",
      answer: "Common signs include frequent prescription changes, blurry and distorted vision, light sensitivity and glare (especially at night), eye irritation, and in advanced cases, corneal scarring that can lead to further vision loss."
    },
    {
      question: "How is keratoconus diagnosed?",
      answer: "Keratoconus is diagnosed through specialized eye tests including retinoscopy, slit lamp examination, topography and Pentacam scans to measure corneal curvature, and pachymetry to measure corneal thickness."
    },
    {
      question: "Can keratoconus be treated without surgery?",
      answer: "Yes, in early stages keratoconus can be managed with specially designed glasses and contact lenses. The revolutionary C3R (Corneal Collagen Crosslinking) treatment can strengthen the cornea and prevent progression without invasive surgery."
    },
    {
      question: "When is a corneal transplant needed for keratoconus?",
      answer: "A corneal transplant (keratoplasty) is needed when other treatments are no longer effective in restoring clear vision, or when the cornea has become too thin or scarred. This is typically considered in advanced cases."
    },
    {
      question: "What is C3R treatment and how effective is it?",
      answer: "C3R (Corneal Collagen Crosslinking with Riboflavin) strengthens the cornea by increasing natural collagen cross-links. It can increase corneal strength by up to 300% and effectively slow or stop keratoconus progression in most patients."
    },
    {
      question: "What causes keratoconus?",
      answer: "While the exact cause is unclear, factors include genetic influence (family history), frequent eye rubbing, underlying medical conditions like asthma or connective tissue disorders, environmental factors, and hormonal changes."
    },
    {
      question: "How long does C3R treatment take?",
      answer: "C3R is an in-office procedure that typically takes about 60 minutes. During treatment, riboflavin eye drops are applied to the cornea, which is then exposed to controlled UV light to trigger the cross-linking process."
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
                  Corneal Treatments
                </h3>
                <ul className="space-y-3">
                 
                  <li>
                    <a href="/services/keratoconus" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Keratoconus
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
                  
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div id="understanding-keratoconus" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  UNDERSTANDING KERATOCONUS - CORNEAL CHANGES, CAUSES, AND TREATMENT
                </h1>
                
                {/* Content with integrated image - matching original layout */}
                <div className="flex flex-col lg:flex-row gap-6 items-start mb-6">
                  <div className="lg:w-2/3">
                    <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Keratoconus is a progressive eye disease that causes the normally round cornea to thin and gradually bulge into a cone shape. This change in shape alters how light enters the eye, leading to distorted and blurry vision as it reaches the retina. It often develops during adolescence or early adulthood and can worsen over time. In advanced cases, specialized contact lenses or surgical procedures may be required to improve vision and stabilize the cornea.
                    </p>
                   
                  </div>
                 <div className="float-right ml-6 mb-4 max-w-sm">
                  <img 
                    src="/images/keratoconus-right.webp" 
                    alt="Corneal Transplant Steps" 
                    className="w-full h-auto object-cover rounded-lg shadow-lg"
                  />
                </div>
                </div>
                 <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                      This condition is non-inflammatory, meaning it doesn't involve swelling or redness, but it is a long-term issue that can worsen over time. As the cornea becomes thinner and steeper, the patient may experience a significant loss of vision, which can range from mild to severe depending on how much the cornea is affected.
                    </p>
         
              </div>

              <div id="early-stages" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  EARLY STAGES - SPECTACLES AND CONTACT LENSES
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  In the early stages, vision can often be corrected with glasses, which help to focus light more accurately on the retina. However, as keratoconus progresses and the cornea becomes more irregular, glasses may no longer be effective, and rigid contact lenses become necessary.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  These lenses provide a smoother, more regular refracting surface, improving vision. However, regular use can sometimes cause corneal scarring, so patients should be made aware of this possibility.
                </p>
              </div>

              <div id="causes-of-keratoconus" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  CAUSES OF KERATOCONUS
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Keratoconus is a complex corneal condition, and while the exact cause remains unclear, several factors are believed to increase the risk:
                </p>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Genetic Influence</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Keratoconus often runs in families, suggesting a genetic link. If a parent or sibling has keratoconus, the likelihood of developing the condition is higher.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Eye Rubbing</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Frequent or aggressive eye rubbing has been linked to keratoconus, as it can weaken the cornea over time. This is particularly common in people with allergies or chronic eye irritation.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Underlying Medical Conditions</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Certain medical conditions, like asthma, Down syndrome, Ehlers-Danlos syndrome, and other connective tissue disorders, are associated with a higher risk of developing keratoconus.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Environmental Factors</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Exposure to UV rays, eye allergies, and long-term eye irritation may also contribute to the weakening of the cornea, potentially leading to keratoconus.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Hormonal Changes</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Some studies suggest that hormonal fluctuations during puberty and pregnancy might influence the onset or progression of keratoconus.</p>
                  </div>
                </div>
                
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Advanced keratoconus treatment in Mumbai at Bhalanetra Eye hospital includes procedures like C3R which can slow down the disease progression.
                </p>
              </div>

              <div id="symptoms-of-keratoconus" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  SYMPTOMS OF KERATOCONUS
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Keratoconus can significantly impact your vision, often starting with subtle changes that become more noticeable over time. Recognizing the early signs can help ensure timely diagnosis and treatment.
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Frequent Prescription Changes:</strong> If you find yourself needing to update your glasses or contact lens prescriptions more often than usual, it could be a sign of keratoconus.</li>
                  <li><strong>Blurry and Distorted Vision:</strong> As the cornea thins and changes shape, it can cause blurry, distorted, or double vision.</li>
                  <li><strong>Light Sensitivity and Glare:</strong> Many patients with keratoconus experience increased sensitivity to light, along with halos or glare, especially at night.</li>
                  <li><strong>Eye Irritation:</strong> Some people may notice discomfort, dryness, or a gritty sensation in their eyes.</li>
                  <li><strong>Corneal Scarring:</strong> In advanced cases, the cornea can develop scars, leading to further vision loss and the potential need for a corneal transplant.</li>
                </ul>
                
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  If you notice these symptoms and are considering keratoconus treatment in Mumbai, we can help you explore effective options to preserve your vision and improve your quality of life.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  EARLY DETECTION AND DIAGNOSIS
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Early detection is essential for managing keratoconus effectively. Diagnosing the condition in its early stages allows for better control over its progression and can help prevent severe vision loss.
                </p>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Keratoconus is typically diagnosed through a series of specialized eye tests, including:
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Retinoscopy:</strong> A simple test to check how light reflects from the retina.</li>
                  <li><strong>Slit Lamp Examination:</strong> A detailed assessment of the front structures of the eye, including the cornea.</li>
                  <li><strong>Topography and Pentacam Scans:</strong> These advanced imaging tests measure the curvature and shape of the cornea, providing a precise map of its surface.</li>
                  <li><strong>Pachymetry:</strong> This test measures the thickness of the cornea, which is critical for detecting early thinning.</li>
                </ul>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  In the advanced stages of keratoconus, standard glasses often fail to correct vision effectively, and patients may need hard or semi-soft contact lenses. These lenses help create a smoother refracting surface, improving vision. However, a proper fit is crucial, as poorly fitting lenses can cause discomfort, corneal abrasions, scarring, or even infections.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  TREATMENT OPTIONS
                </h2>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                 Bhalanetra Eye hospital offers comprehensive treatment options for keratoconus:
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Glasses and Contact Lenses:</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>In the early stages, specially designed lenses can help improve vision by providing a more regular surface over the irregular cornea.</p>
                  </div>

                  <div className="float-right ml-6 mb-4 max-w-[220px]">
  <img 
    src="/images/keratoconus-img2.webp" 
    alt="Corneal Transplant Steps" 
    className="w-full h-auto object-cover rounded-lg shadow-lg"
  />
</div>

                  
                  <div>
                    <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>Corneal Collagen Cross-Linking (C3R):</h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>This advanced procedure strengthens the cornea by increasing the natural collagen cross-links, which helps stabilize the cornea and prevent further progression.</p>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Corneal Strengthening – Collagen Cross-Linking (C3R) with Riboflavin - It is a non-invasive treatment for keratoconus. It works by strengthening the collagen fibers that form the structure of the cornea, helping to stabilize its shape and prevent further thinning. This in-office procedure typically takes about 60 minutes. During the treatment, riboflavin (Vitamin B2) eye drops are applied to the cornea, which is then exposed to controlled ultraviolet (UV) light. This combination triggers the cross-linking process, increasing the strength of the corneal tissue by up to 300%, reducing the risk of further bulging and slowing the progression of keratoconus.
                </p>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  In more severe cases, C3R can be combined with Intacs, which are small, crescent-shaped plastic rings placed within the cornea. These rings help flatten the cone shape, improving vision by making the cornea more regular, while the C3R treatment strengthens the overall structure to prevent further progression. This approach can be highly effective in stabilizing the condition, reducing the need for more invasive procedures like corneal transplants.
                </p>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>INTACS:</strong> These are tiny implants that can be placed in the cornea to flatten its shape and improve vision, reducing the need for corneal transplant surgery.</li>
                </ul>
                
                <div className="clear-both"></div>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  When the cornea becomes too thin or scarred, a transplant is often the only option for restoring useful vision.
                </p>
                
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#000' }}>
                  What to Expect with Keratoplasty:
                </h3>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Access to <strong>keratoconus treatment near me</strong> means you can get timely care and personalized treatment.
                </p>
                
                <div className="float-right ml-6 mb-4 max-w-[220px]">
  <img 
    src="/images/corneal-img.webp" 
    alt="Corneal Transplant Steps" 
    className="w-full h-auto object-cover rounded-lg shadow-lg"
  />
</div>
                
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li>It is an intraocular surgery, meaning it involves the inside of the eye.</li>
                  <li>Recovery can take several months, and patients need long-term follow-up to monitor healing and prevent complications.</li>
                  <li>The success of the surgery depends on proper care, regular check-ups, and a commitment to following your eye specialist's advice.</li>
                </ul>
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

export default Keratoconus;