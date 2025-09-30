import React, { useState } from 'react';

const IntraOcularLenses = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "What are the main differences between monofocal and multifocal IOLs?",
      answer: "Monofocal IOLs provide excellent vision at one distance (usually far), requiring glasses for near tasks. Multifocal IOLs have multiple zones that allow clear vision at distance, intermediate, and near ranges, potentially eliminating the need for glasses for most activities."
    },
    {
      question: "How long do intraocular lenses last?",
      answer: "IOLs are designed to last a lifetime. They're made from biocompatible materials that don't degrade over time. Once properly implanted, your IOL should provide clear vision permanently without needing replacement or maintenance."
    },
    {
      question: "What is the advantage of aspheric design in IOLs?",
      answer: "Aspheric IOLs reduce spherical aberrations that occur with traditional spherical lenses. This results in sharper vision, better contrast sensitivity, improved night vision, and enhanced visual quality in low-light conditions compared to standard spherical IOLs."
    },
    {
      question: "Can toric IOLs completely eliminate astigmatism?",
      answer: "Toric IOLs are specifically designed to correct corneal astigmatism and can significantly reduce or eliminate the need for glasses in patients with pre-existing astigmatism. They provide spectacle-free distance vision even for patients who had astigmatism before surgery."
    },
    {
      question: "What are the benefits of square-edge design in IOLs?",
      answer: "Square-edge IOLs help prevent posterior capsule opacification (PCO) or 'after-cataract' by inhibiting lens epithelial cell migration across the capsule. This reduces the likelihood of developing cloudiness behind the IOL that would require YAG laser treatment."
    },
    {
      question: "Are there any side effects with multifocal IOLs?",
      answer: "Some patients may initially experience halos, glare, or reduced contrast sensitivity, especially at night. These effects typically diminish as the brain adapts to the multifocal optics. Most patients find the benefits of spectacle independence outweigh these minor visual phenomena."
    },
    {
      question: "How do I choose the right IOL for my lifestyle?",
      answer: "The choice depends on your visual needs, lifestyle, and expectations. Active individuals who want glasses independence may prefer multifocal IOLs. Those prioritizing optimal distance vision and don't mind reading glasses may choose monofocal IOLs. Your surgeon will help determine the best option."
    },
    {
      question: "What is multifocal toric IOL and who needs it?",
      answer: "Multifocal toric IOLs combine the benefits of correcting astigmatism (toric) with providing vision at multiple distances (multifocal). They're ideal for patients with both cataracts and significant astigmatism who want spectacle-free vision at all ranges."
    },
    {
      question: "Can IOLs be exchanged if I'm not satisfied with the results?",
      answer: "While IOL exchange is technically possible, it's a more complex procedure with higher risks than the initial surgery. This is why thorough pre-operative evaluation and careful IOL selection are crucial. Most patients are very satisfied with properly chosen IOLs."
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
                  More About Cataract
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/services/cataract-clinic" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is Cataract ?
                    </a>
                  </li>
                  <li>
                    <a href="/services/phacoemulsification" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Phacoemulsification
                    </a>
                  </li>
                  <li>
                    <a href="/services/full-stop-surgery" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Full Stop Surgery
                    </a>
                  </li>
                  <li>
                    <a href="/services/evolution-cataract-surgery" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Evolution Cataract Surgery
                    </a>
                  </li>
                  <li>
                    <a href="#intra-ocular-lenses" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Intra Ocular Lenses
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div id="intra-ocular-lenses" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  INTRA OCULAR LENSES
                </h1>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  It is an artificial lens that is implanted during cataract surgery. It is made up of acrylic material and can be folded and inserted into the eye. Once inside the eye, the IOL unfolds to its original size and shape.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  SPECIAL FEATURES OF ADVANCED OPTIC LENSES
                </h2>
                
                <div className="space-y-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>Aspheric Design</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Most lenses have spherical surfaces which induce spherical aberration. Aspherical lenses ensure aberration free image which gives better vision and enhances contrast sensitivity, thus better night vision and under low light conditions.</p>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>Square Edges</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>These lenses have square edges which prevent the lens capsule from thickening, thus reducing the chances of after cataract or Charri.</p>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>Anti-Glare Technology</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Reflections and excessive light in the eye are reduced which helps to reduce glare in the eye.</p>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Types of Intraocular Lenses
                </h2>
                
                <div className="space-y-6">
                  <div className="border-l-4 border-blue-600 pl-4">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>Monofocal IOL</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Distant vision becomes clear but have to wear spectacles for near vision. These are standard IOLs implanted in the eye after cataract surgery for correction of distance vision only.</p>
                  </div>
                  
                  <div className="border-l-4 border-blue-600 pl-4">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>Monofocal Aspheric IOL</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Improves contrast and image becomes more sharp and bright. Also better quality of vision in dim light.</p>
                  </div>
                  
                  <div className="border-l-4 border-blue-600 pl-4">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>Toric IOL</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>It corrects corneal astigmatism so it improves quality of vision in patient with high astigmatism (Cylinder power). These are monofocal IOLs implanted in patients with pre-existing astigmatism and cataract. Provides spectacle free vision even when patients had astigmatism before surgery. Most commonly used is the Toric IOL.</p>
                  </div>
                  
                  <div className="border-l-4 border-blue-600 pl-4">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>Multifocal IOL</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>It improves distant intermediate & near vision. Specialized IOLs. Patients are totally free of glasses for distance, intermediate and near vision for all routine purposes.</p>
                  </div>
                  
                  <div className="border-l-4 border-blue-600 pl-4">
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>Multifocal Toric IOL</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Combine advantages of multifocal & Toric IOL. As the name suggests, these Toric IOLs are implanted in patients with pre-existing astigmatism and cataract. They provide spectacle-free vision at all ranges of work, distance, near and intermediate.</p>
                  </div>
                </div>
              </div>

              {/* IOL Image */}
              <div className="mb-8 text-center">
                <img 
                  src="/images/IntraOcularLenses-img.jpg" 
                  alt="Intra Ocular Lenses" 
                  className="mx-auto rounded-lg shadow-lg max-w-full h-auto"
                />
                <p className="text-sm text-gray-600 mt-2" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Various types of Intraocular Lenses (IOLs) available for cataract surgery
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

export default IntraOcularLenses;