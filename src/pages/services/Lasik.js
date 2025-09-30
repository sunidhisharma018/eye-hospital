


// import React, { useState } from 'react';

// const Lasik = () => {
//   const [openFAQ, setOpenFAQ] = useState(null);
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     mobile: '',
//     message: ''
//   });

//   const faqs = [
//     {
//       question: "Am I a good candidate for LASIK?",
//       answer: "Good candidates for LASIK are over 18 years old, have stable vision for at least one year, have healthy eyes with no diseases, and have realistic expectations. A comprehensive eye exam will determine your candidacy."
//     },
//     {
//       question: "Is LASIK surgery painful?",
//       answer: "LASIK surgery is virtually painless. We use numbing eye drops before the procedure, so you won't feel any pain during surgery. Some patients may experience mild discomfort for a few hours after the procedure."
//     },
//     {
//       question: "How long does LASIK take and when will I see results?",
//       answer: "The LASIK procedure typically takes 10-15 minutes for both eyes. Most patients notice improved vision within 24-48 hours, with optimal results achieved within a few weeks."
//     },
//     {
//       question: "How long is the recovery period?",
//       answer: "Recovery is quick with most patients returning to work the next day. Complete healing takes about 3-6 months, though vision improvement is noticeable within the first few days."
//     },
//     {
//       question: "Will I still need reading glasses later?",
//       answer: "LASIK corrects distance vision, but presbyopia (age-related reading difficulties) may still develop after age 40. However, we offer multifocal LASIK options for patients who want to address both distance and near vision."
//     },
//     {
//       question: "What are the side effects or risks?",
//       answer: "LASIK is very safe, but like any surgery, there are minimal risks including dry eyes, glare, halos, or under/over-correction. These side effects are typically temporary and resolve within a few months."
//     },
//     {
//       question: "Can LASIK correct astigmatism?",
//       answer: "Yes, LASIK can effectively correct astigmatism along with nearsightedness and farsightedness. Our advanced laser technology can reshape the cornea to correct various refractive errors."
//     },
//     {
//       question: "How often do I need enhancements?",
//       answer: "Enhancement procedures are rarely needed. Less than 5% of patients require a touch-up procedure, and LASIK results are typically permanent for most patients."
//     }
//   ];

//   const toggleFAQ = (index) => {
//     setOpenFAQ(openFAQ === index ? null : index);
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Form submitted:', formData);
//     // Handle form submission here
//     alert('Thank you for your inquiry! We will contact you soon.');
//     setFormData({ name: '', email: '', mobile: '', message: '' });
//   };

//   return (
//     <div>
      
// <div 
//   className="h-64 bg-cover bg-center bg-no-repeat relative"
//   style={{ 
//       backgroundImage: 'url(/images/services.webp)',
//     marginTop: '140px',
//     backgroundSize: 'cover',
//     backgroundPosition: 'center center'
//   }}
// >
  

// </div>

//       {/* Main Content */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
//             {/* Left Sidebar Navigation */}
//             <div className="lg:col-span-1">
//               <div className="bg-gray-50 rounded-lg p-6 sticky top-8">
//                 <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                   More About LASIK
//                 </h3>
//                 <ul className="space-y-3">
//                   <li>
//                     <a href="/services/lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
//                       What is Lasik ?
//                     </a>
//                   </li>
//                   <li>
//                     <a href="/services/types-of-lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
//                       Types of Lasik
//                     </a>
//                   </li>
//                   <li>
//                     <a href="/services/femtolasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
//                       What is Femtolasik ?
//                     </a>
//                   </li>
//                   <li>
//                     <a href="/services/custom-lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
//                       Custom Lasik
//                     </a>
//                   </li>
//                   <li>
//                     <a href="/services/am-i-suitable-for-lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
//                       Am I Suitable for Lasik ?
//                     </a>
//                   </li>
//                 </ul>
//               </div>
//             </div>

//             {/* Main Content */}
//             <div className="lg:col-span-2">
//               <div id="what-is-lasik" className="mb-8">
//                 <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                   WHAT IS LASIK SURGERY?
//                 </h1>
//                 <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   LASIK is a popular and painless laser procedure used to correct vision problems like nearsightedness (myopia), farsightedness (hyperopia), and astigmatism. It works by gently reshaping the front surface of your eye (the cornea) so that light can focus properly on the retina, helping you see clearly, often without glasses or contact lenses.
//                 </p>
//                 <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   At Kenia Eye Hospital, we use advanced bladeless LASIK and customized laser technology to ensure safe, accurate, and quick results. In most cases, the entire procedure takes less than 15 minutes, and you can return to your normal routine in just a day or two.
//                 </p>
//                 <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   Whether you're exploring Lasik Laser Eye Surgery or searching for Lasik Eye Treatment in Mumbai, our experienced eye specialists will guide you every step of the way with personalized care and state-of-the-art equipment.
//                 </p>
//               </div>

//               <div id="types-of-lasik" className="mb-8">
//                 <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                   DIFFERENT TYPES OF LASIK SURGERY OPTIONS
//                 </h2>
//                 <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   We understand that every eye is unique. That's why we offer a range of LASIK laser eye surgery options tailored to your specific vision needs. Here's a quick look at the different types available:
//                 </p>
                
//                 <div className="space-y-6">
//                   <div>
//                     <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>1. Traditional LASIK</h3>
//                     <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Gives you clear vision quickly with a short recovery time. Great for common issues like blurry distance or near vision.</p>
//                   </div>
                  
//                   <div>
//                     <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>2. Bladeless LASIK (FemtoLASIK)</h3>
//                     <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>A safer and more comfortable version of LASIK. No blades involved, which means smoother healing and less risk. It offers greater safety and accuracy.</p>
//                   </div>
                  
//                   <div>
//                     <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>3. Wavefront Guided LASIK</h3>
//                     <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>It helps in reducing glare, night vision problems, and halos around lights. A good option if you want sharper and more natural vision.</p>
//                   </div>
                  
//                   <div>
//                     <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>4. Topography Guided LASIK</h3>
//                     <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>This option improves overall and reduces distortion clarity if your eyes have small surface irregularities. It offers better results for people who were not ideal LASIK candidates before.</p>
//                   </div>
                  
//                   <div>
//                     <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>5. Multifocal LASIK</h3>
//                     <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>This technique helps you see both near and far without glasses. Perfect if you are over 40 and struggle with reading or switching focus.</p>
//                   </div>
                  
//                   <div>
//                     <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>6. Custom LASIK</h3>
//                     <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Custom LASIK is designed especially for your eyes. Offers better focus, clarity, and long-term results because it's tailored to your unique eye shape.</p>
//                   </div>
                  
//                   <div>
//                     <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>7. ReLEx SMILE</h3>
//                     <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>A gentle and modern alternative to LASIK. It uses a small opening to fix your vision, so you heal faster and may have less dryness after surgery.</p>
//                   </div>
                  
//                   <div>
//                     <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>8. Flapless LASIK (CLEAR)</h3>
//                     <p className="text-gray-700 mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>A next-generation, flap-free vision correction procedure that uses a femtosecond laser to reshape the cornea through a tiny incision, no corneal flap creation required. This approach:</p>
//                     <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4" style={{ fontFamily: 'Muli, sans-serif' }}>
//                       <li>Preserves corneal strength by keeping the surface intact.</li>
//                       <li>Minimises dryness by protecting more corneal nerves.</li>
//                       <li>Speeds up healing with less tissue disruption.</li>
//                       <li>Eliminates flap-related risks like displacement or wrinkles.</li>
//                       <li>Supports active lifestyles, making it a preferred choice for athletes and defence personnel.</li>
//                       <li>Offers precise correction for myopia and astigmatism with minimal discomfort.</li>
//                     </ul>
//                   </div>
//                 </div>
                
//                 <p className="text-gray-700 mt-4" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   Not sure which one is right for you? Our experts will guide you through a simple screening process to find the right Lasik Treatment in Mumbai for your eyes.
//                 </p>
//               </div>

//               <div className="mb-8">
//                 <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                   STEP-BY-STEP LASIK SURGERY PROCEDURE
//                 </h2>
//                 <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   Every step of our Lasik Laser Eye Surgery is designed to give you safe, accurate results with faster healing and long-term visual freedom.
//                 </p>
                
//                 <div className="space-y-6">
//                   <div>
//                     <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>1. Eye Preparation</h3>
//                     <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>The doctor starts by applying anesthetic eye drops to numb your eye completely. This ensures you feel no pain during the procedure.</p>
//                   </div>
                  
//                   <div>
//                     <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>2. Corneal Flap Creation</h3>
//                     <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Using a femtosecond laser or microkeratome, the surgeon carefully creates a thin flap on the surface of your eye. They then lift the flap to reach the inner layer of the cornea.</p>
//                   </div>
                  
//                   <div>
//                     <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>3. Vision Correction</h3>
//                     <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Next, the surgeon uses a precise excimer laser to gently reshape the cornea. This step corrects your vision by addressing issues like nearsightedness (myopia), farsightedness (hyperopia), or astigmatism.</p>
//                   </div>
                  
//                   <div>
//                     <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>4. Flap Repositioning</h3>
//                     <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>After reshaping, the surgeon gently places the flap back into position. It naturally settles without stitches, and your healing process begins immediately.</p>
//                   </div>
//                 </div>
//               </div>

//               <div className="mb-8">
//                 <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                   BENEFITS OF LASIK SURGERY
//                 </h2>
//                 <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   From clearer vision to a more active lifestyle, Lasik Laser Eye Surgery offers life-changing benefits for your eyes:
//                 </p>
//                 <ul className="list-disc list-inside space-y-2 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   <li><strong>Clear vision without glasses:</strong> Most patients enjoy sharp, natural vision and no longer need glasses or contact lenses for everyday life.</li>
//                   <li><strong>Fast results:</strong> Many people notice an improvement in their vision within just 24 to 48 hours after the procedure.</li>
//                   <li><strong>Quick and painless:</strong> The treatment takes only a few minutes and is completely painless, thanks to numbing eye drops used before the procedure.</li>
//                   <li><strong>Permanent improvement:</strong> The results of Lasik Laser Eye Surgery are long-lasting. Once your vision is corrected, it usually stays that way for years.</li>
//                   <li><strong>Safe and proven:</strong> LASIK is a trusted and widely performed procedure around the world, with a high success rate and predictable results.</li>
//                   <li><strong>Comfortable recovery:</strong> Recovery is quick, with most patients returning to work or normal activities the very next day.</li>
//                   <li><strong>Freedom to live actively:</strong> Whether it's driving, working on screens, or enjoying sports, LASIK gives you the freedom to live without visual limits.</li>
//                 </ul>
//                 <p className="text-gray-700 mt-4" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   If you are searching for safe and effective Lasik Treatment in Mumbai, our expert eye surgeons are here to guide you every step of the way from screening to recovery.
//                 </p>
//               </div>

//               <div className="mb-8">
//                 <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                   HOW TO PREPARE FOR LASIK SURGERY?
//                 </h2>
//                 <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   Getting ready for your Lasik Laser Eye Surgery is simple, but following these steps carefully will help ensure a smooth procedure and better results:
//                 </p>
//                 <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   <li>Stop wearing contact lenses at least 10 to 14 days before your surgery. Contact lenses can temporarily change the shape of your cornea, which affects your eye measurements.</li>
//                   <li>Book a detailed eye exam with our specialists. We'll check your corneal thickness, overall eye health, and see if you are a good candidate for LASIK.</li>
//                   <li>Avoid eye makeup, lotions, or creams on the day of your procedure. This helps in reducing the risk of infection and keeps the area clean.</li>
//                   <li>Follow your doctor's advice closely. This includes any instructions on eye drops, medications, or pupil dilation requirements before surgery.</li>
//                 </ul>
//                 <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   Proper preparation ensures the best outcome from your Lasik Eye Treatment in Mumbai. If you have any questions, our team is here to guide you every step of the way.
//                 </p>
//               </div>

//               {/* FAQ Section */}
//               <div className="mb-8">
//                 <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                   FAQs
//                 </h2>
//                 <div className="space-y-1">
//                   {faqs.map((faq, index) => (
//                     <div key={index} className="border border-gray-300 overflow-hidden">
//                       <button
//                         onClick={() => toggleFAQ(index)}
//                         className={`w-full px-6 py-4 text-left transition-colors flex justify-between items-center ${
//                           openFAQ === index 
//                             ? 'text-white' 
//                             : 'bg-gray-50 hover:bg-gray-100 text-gray-800'
//                         }`}
//                         style={{ 
//                           backgroundColor: openFAQ === index ? '#4169E1' : undefined,
//                           fontFamily: 'Muli, sans-serif'
//                         }}
//                       >
//                         <span className="font-semibold text-base">
//                           {faq.question}
//                         </span>
//                         <svg 
//                           className={`w-5 h-5 transform transition-transform ${openFAQ === index ? 'rotate-180' : ''}`} 
//                           fill="none" 
//                           stroke="currentColor" 
//                           viewBox="0 0 24 24"
//                         >
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                         </svg>
//                       </button>
//                       {openFAQ === index && (
//                         <div className="px-6 py-4 bg-white border-t border-gray-200">
//                           <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                             {faq.answer}
//                           </p>
//                         </div>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Right Sidebar - Contact Form */}
//             <div className="lg:col-span-1">
//               <div className="bg-blue-50 rounded-lg p-6 sticky top-8">
//                 <h3 className="text-xl font-bold mb-4 text-center" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                   Get A Callback
//                 </h3>
//                 <div className="space-y-4">
//                   <input
//                     type="text"
//                     name="name"
//                     placeholder="Name"
//                     value={formData.name}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
//                     style={{ fontFamily: 'Muli, sans-serif' }}
//                   />
//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="Email"
//                     value={formData.email}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
//                     style={{ fontFamily: 'Muli, sans-serif' }}
//                   />
//                   <input
//                     type="tel"
//                     name="mobile"
//                     placeholder="Mobile No"
//                     value={formData.mobile}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
//                     style={{ fontFamily: 'Muli, sans-serif' }}
//                   />
//                   <textarea
//                     name="message"
//                     placeholder="Message"
//                     rows="4"
//                     value={formData.message}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 resize-none"
//                     style={{ fontFamily: 'Muli, sans-serif' }}
//                   ></textarea>
//                   <button
//                     onClick={handleSubmit}
//                     className="w-full text-white py-2 px-4 rounded font-bold hover:opacity-90 transition-colors"
//                     style={{ backgroundColor: '#4169E1', fontFamily: 'Muli, sans-serif' }}
//                   >
//                     Submit
//                   </button>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Lasik;


import React, { useState } from 'react';

const Lasik = () => {
  const [openFAQ, setOpenFAQ] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    message: ''
  });

  const faqs = [
    {
      question: "Am I a good candidate for LASIK surgery in Mumbai?",
      answer: "Good candidates for LASIK are over 18 years old, have stable vision for at least one year, have healthy eyes with no diseases, and have realistic expectations. A comprehensive eye exam at Bhalanetra Eye Hospital will determine your candidacy for LASIK surgery in Mumbai."
    },
    {
      question: "Is LASIK surgery painful?",
      answer: "LASIK surgery is virtually painless. We use numbing eye drops before the procedure, so you won't feel any pain during surgery. Some patients may experience mild discomfort for a few hours after the procedure."
    },
    {
      question: "How long does LASIK take and when will I see results?",
      answer: "The LASIK procedure typically takes 10-15 minutes for both eyes. Most patients notice improved vision within 24-48 hours, with optimal results achieved within a few weeks."
    },
    {
      question: "How long is the recovery period after LASIK surgery?",
      answer: "Recovery is quick with most patients returning to work the next day. Complete healing takes about 3-6 months, though vision improvement is noticeable within the first few days."
    },
    {
      question: "Will I still need reading glasses after LASIK?",
      answer: "LASIK corrects distance vision, but presbyopia (age-related reading difficulties) may still develop after age 40. However, we offer multifocal LASIK options for patients who want to address both distance and near vision."
    },
    {
      question: "What are the side effects or risks of LASIK surgery?",
      answer: "LASIK is very safe, but like any surgery, there are minimal risks including dry eyes, glare, halos, or under/over-correction. These side effects are typically temporary and resolve within a few months."
    },
    {
      question: "Can LASIK correct astigmatism?",
      answer: "Yes, LASIK can effectively correct astigmatism along with nearsightedness and farsightedness. Our advanced laser technology can reshape the cornea to correct various refractive errors."
    },
    {
      question: "What is the cost of LASIK surgery in Mumbai?",
      answer: "The cost of LASIK surgery varies depending on the type of procedure and technology used. At Bhalanetra Eye Hospital, we provide affordable LASIK surgery in Mumbai with the highest standards of care without compromising on safety or quality."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
    alert('Thank you for your inquiry! We will contact you soon.');
    setFormData({ name: '', email: '', mobile: '', message: '' });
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
                  LASIK Surgery in Mumbai
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/services/lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is LASIK Surgery?
                    </a>
                  </li>
                  <li>
                    <a href="/services/types-of-lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Types of LASIK Surgery
                    </a>
                  </li>
                  <li>
                    <a href="/services/femtolasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      What is FemtoLASIK?
                    </a>
                  </li>
                  <li>
                    <a href="/services/custom-lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Custom LASIK
                    </a>
                  </li>
                  <li>
                    <a href="/services/am-i-suitable-for-lasik" className="block py-2 px-3 text-gray-700 hover:bg-blue-100 rounded transition-colors border-b-2 border-blue-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Am I Suitable for LASIK?
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div id="what-is-lasik" className="mb-8">
                <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  LASIK Eye Surgery in Mumbai
                </h1>
                
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  What is LASIK Surgery?
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <strong>LASIK (Laser-Assisted In Situ Keratomileusis)</strong> is a safe, quick, and painless laser procedure designed to correct common vision problems such as <strong>nearsightedness (myopia), farsightedness (hyperopia), and astigmatism</strong>. By gently reshaping the cornea (the clear front surface of your eye), LASIK allows light to focus correctly on the retina, giving you sharper, clearer vision—often without the need for glasses or contact lenses.
                </p>
                
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  At <strong>Bhalanetra Eye Hospital</strong>, we use <strong>advanced bladeless LASIK and customized laser technology</strong> to deliver safe, precise, and long-lasting results. The procedure usually takes less than 15 minutes, and most patients can resume daily activities within a day or two.
                </p>
                
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  If you're searching for <strong>LASIK eye surgery in Mumbai</strong>, our experienced eye specialists are here to guide you every step of the way.
                </p>
              </div>

              <div id="types-of-lasik" className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Different Types of LASIK Surgery in Mumbai
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Every eye is unique, which is why we offer a wide range of <strong>LASIK surgery options</strong> to match your vision needs. Our specialists recommend the best procedure after a detailed screening.
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>1. Traditional LASIK</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Quick recovery and clear vision, ideal for correcting common vision issues like blurred near or distance vision.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>2. Bladeless LASIK (FemtoLASIK)</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Uses femtosecond laser technology for flap creation, making it safer, more precise, and more comfortable than traditional LASIK.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>3. Wavefront-Guided LASIK</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Customized to your unique eye structure, it helps reduce glare, halos, and night vision problems while improving visual clarity.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>4. Topography-Guided LASIK</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Best for patients with corneal irregularities, providing sharper results and improved visual quality.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>5. Multifocal LASIK</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Corrects both near and distance vision, especially helpful for patients above 40 struggling with presbyopia or reading difficulties.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>6. Custom LASIK</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>Tailored treatment for individual eye shapes, offering sharper focus, improved clarity, and more accurate long-term results.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>7. ReLEx SMILE</h3>
                    <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>A flapless, minimally invasive laser vision correction option. Patients often experience less dryness and faster recovery.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>8. Flapless LASIK (CLEAR)</h3>
                    <p className="text-gray-700 mb-3" style={{ fontFamily: 'Muli, sans-serif' }}>A next-generation flap-free procedure that:</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                      <li>Preserves corneal strength</li>
                      <li>Minimizes dryness</li>
                      <li>Speeds up recovery</li>
                      <li>Reduces flap-related risks</li>
                      <li>Is ideal for active lifestyles, athletes, and defense personnel</li>
                    </ul>
                  </div>
                </div>
                
                <p className="text-gray-700 mt-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Not sure which LASIK procedure is right for you? Our doctors will perform a comprehensive eye check-up to recommend the best <strong>LASIK eye treatment in Mumbai</strong> for your eyes.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Benefits of LASIK Surgery
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  LASIK is one of the most trusted and widely performed vision correction procedures worldwide. Here are the key benefits:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Clear Vision Without Glasses or Contacts</strong> — Most patients achieve 20/20 vision or better.</li>
                  <li><strong>Quick Results</strong> — Noticeable improvement within 24–48 hours.</li>
                  <li><strong>Safe & Painless</strong> — Performed under numbing eye drops, with no stitches required.</li>
                  <li><strong>Permanent Vision Correction</strong> — Long-lasting results that rarely need touch-ups.</li>
                  <li><strong>Short Recovery Time</strong> — Resume daily activities within a day or two.</li>
                  <li><strong>Improved Lifestyle</strong> — Greater freedom for sports, outdoor activities, and digital work.</li>
                  <li><strong>High Success Rate</strong> — Proven, reliable, and recommended by eye specialists worldwide.</li>
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  How to Prepare for LASIK Surgery?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Proper preparation ensures smooth treatment and better results. Here's how to get ready:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Stop wearing contact lenses</strong> — Discontinue soft lenses 7–10 days before surgery (hard lenses may need longer).</li>
                  <li><strong>Schedule a detailed eye exam</strong> — Our specialists will check corneal thickness, eye health, and suitability for LASIK.</li>
                  <li><strong>Avoid eye makeup and creams</strong> — On the day of surgery, keep your eyes and face clean to reduce infection risk.</li>
                  <li><strong>Arrange transport</strong> — You won't be able to drive immediately after surgery, so plan ahead.</li>
                  <li><strong>Follow doctor's advice</strong> — Use prescribed drops and follow pre-surgery guidelines carefully.</li>
                </ol>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Cost of LASIK Surgery in Mumbai
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  The cost of LASIK surgery varies depending on the type of procedure, technology used, and individual eye condition. At <strong>Bhalanetra Eye Hospital</strong>, we provide <strong>affordable LASIK surgery in Mumbai</strong> with the highest standards of care, ensuring you get the best value for your treatment without compromising on safety or quality.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Why Choose Bhalanetra Eye Hospital for LASIK Surgery in Mumbai?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  At <strong>Bhalanetra Eye Hospital</strong>, we are dedicated to offering the <strong>best LASIK surgery in Mumbai</strong> with a patient-first approach. Here's why thousands trust us:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Expert LASIK Surgeons</strong> with years of experience in advanced refractive surgeries</li>
                  <li><strong>State-of-the-art bladeless LASIK technology</strong> for precision and safety</li>
                  <li><strong>Customized treatment plans</strong> based on your unique eye condition</li>
                  <li><strong>Affordable LASIK surgery packages</strong> without compromising quality</li>
                  <li><strong>Fast recovery and lasting results</strong> so you can enjoy freedom from glasses and lenses</li>
                </ul>
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  We are committed to making clear vision accessible to everyone by providing <strong>safe, advanced, and affordable LASIK surgery in Mumbai</strong>.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  What to Do After LASIK Surgery?
                </h2>
                <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Post-surgery care is crucial for smooth healing and long-term results. Here are some aftercare tips:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <li><strong>Use prescribed eye drops</strong> — Prevent dryness, infection, and speed up recovery.</li>
                  <li><strong>Avoid rubbing your eyes</strong> — It may dislodge the corneal flap in the early healing stage.</li>
                  <li><strong>Protect your eyes</strong> — Wear sunglasses outdoors to avoid UV rays and dust.</li>
                  <li><strong>Rest your eyes</strong> — Limit screen time for the first 24–48 hours.</li>
                  <li><strong>Avoid swimming, saunas, and dusty areas</strong> — For at least 2–3 weeks.</li>
                  <li><strong>Attend follow-up visits</strong> — Regular check-ups ensure proper healing and stable vision.</li>
                  <li><strong>Resume normal activities</strong> — Most patients can return to work the next day but avoid strenuous exercise for a week.</li>
                </ul>
              </div>

              {/* FAQ Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Frequently Asked Questions - LASIK Surgery in Mumbai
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
                  Book Your LASIK Consultation Today
                </h2>
                <p className="text-gray-700 mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
                  If you are considering <strong>LASIK eye surgery in Mumbai</strong>, schedule your appointment at <strong>Bhalanetra Eye Hospital</strong> today. Our experts will guide you through the screening, procedure, and recovery—ensuring you enjoy a lifetime of clearer vision.
                </p>
                <p className="text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <strong>Call us to take the first step toward visual freedom.</strong>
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
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    style={{ fontFamily: 'Muli, sans-serif' }}
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    style={{ fontFamily: 'Muli, sans-serif' }}
                  />
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile No"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                    style={{ fontFamily: 'Muli, sans-serif' }}
                  />
                  <textarea
                    name="message"
                    placeholder="Message"
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 resize-none"
                    style={{ fontFamily: 'Muli, sans-serif' }}
                  ></textarea>
                  <button
                    onClick={handleSubmit}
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

export default Lasik;