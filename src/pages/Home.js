



// import React, { useState, useEffect } from 'react';
// import { ChevronDown, ChevronUp, Phone, Calendar } from 'lucide-react';
// import { Link, useNavigate } from 'react-router-dom';

// const Home = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [openFAQ, setOpenFAQ] = useState(null);
//   const navigate = useNavigate();

//   const heroSlides = [
//     {
//       image: 'https://images.unsplash.com/photo-1715634430473-c5891ff16103?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
//       title: 'Advanced Eye Care',
//       subtitle: 'Expert Vision Solutions',
//       description: 'Experience world-class eye care with cutting-edge technology and compassionate treatment at Mumbai\'s premier eye hospital.',
//       buttonText: 'Book Consultation'
//     },
//     {
//       image: 'https://media.istockphoto.com/id/2102535106/photo/mature-woman-undergoing-an-eye-surgery-at-ophthalmology-clinic.jpg?s=612x612&w=0&k=20&c=YcZTFHbqovEgRC3Inj_0aCCREe6x7AVmGdagS7rQ7Sc=',
//       title: 'LASIK & Refractive Surgery',
//       subtitle: 'Clear Vision, Better Life',
//       description: 'Transform your vision with our advanced LASIK procedures. Experience freedom from glasses and contact lenses with our expert surgeons.',
//       buttonText: 'Learn More'
//     },
//     {
//       image: 'https://images.unsplash.com/photo-1612277795421-9bc7706a4a34?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
//       title: 'Comprehensive Eye Exams',
//       subtitle: 'Prevention is the Best Medicine',
//       description: 'Regular eye examinations help detect problems early. Our comprehensive eye exams ensure your vision stays healthy for life.',
//       buttonText: 'Schedule Exam'
//     }
//   ];

//   const faqs = [
//     {
//       question: "What eye treatments do you offer?",
//       answer: "We offer comprehensive eye care services including LASIK surgery, cataract surgery, cornea treatments, ICL implantation, glaucoma treatment, squint and pediatric eye care, retina services, and general eye examinations."
//     },
//     {
//       question: "Is LASIK surgery painful, and how long is the recovery?",
//       answer: "LASIK surgery is virtually painless. We use numbing eye drops during the procedure. Most patients experience minimal discomfort and return to normal activities within 24-48 hours. Complete healing typically occurs within a few weeks."
//     },
//     {
//       question: "When should I consider cataract surgery?",
//       answer: "Cataract surgery should be considered when cataracts interfere with your daily activities such as reading, driving, or working. We use advanced image-guided technology and femtosecond laser for precise, bladeless surgery."
//     },
//     {
//       question: "Do you treat children with eye issues?",
//       answer: "Yes, we have specialized pediatric ophthalmologists who treat children for various eye conditions including squint, lazy eye, refractive errors, and other pediatric eye disorders with child-friendly approaches."
//     },
//     {
//       question: "How can I book an appointment?",
//       answer: "You can book an appointment by calling +91 75064 99962, filling out our online form, or visiting our hospital directly at Santacruz (W), Mumbai. We also offer emergency consultations."
//     }
//   ];

//    const blogPosts = [
//     {
//       id: 1,
//       title: "Managing Digital Eye Strain in the Summer: Expert Tips",
//       excerpt: "As the summer season heats up, many of us find ourselves spending more time in front of screens, whether for work, entertainment, or staying connected with loved ones. However, prolonged screen time can lead to digital eye strain, a common condition characterized by symptoms such as dryness, eye fatigue, and headaches.",
//       route: "/blog/digital-eye-strain"
//     },
//     {
//       id: 2,
//       title: "IS LASIK WORTH IN YOUR 40S, 50S AND BEYOND?",
//       excerpt: "When it comes to vision correction, lasik has long been celebrated for its ability to free people from glasses and contact lenses. The procedure offers quick recovery, high success rates, and lasting results,making it one of the most trusted choices worldwide,lasik has become even safer and more precise, giving patients improved comfort and confidence in the outcome.",
//       route: "/blog/lasik-after-40"

//     },
//     {
//       id: 3,
//       title: "CONTOURA LASIK SURGERY - EXPERIENCE FROM PREP TO PERFECTION",
//       excerpt: "Thinking about ditching your glasses, but not sure if LASIK is right for you? Contoura LASIK Surgery might just be the game changer you have been looking for.",
//      route: "/blog/contoura-lasik"


//     },
//     {
//       id: 4,
//       title: "BEST CATARACT SURGERY TO CORRECT CLOUDY VISION",
//       excerpt: "Cloudy vision making everyday tasks difficult and frustrating every single day? Cataracts are often the culprit behind this blurred or foggy eyesight.",
//         route: "/blog/cataract-surgery"
//     },
//   ]


//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
//     }, 6000);
//     return () => clearInterval(timer);
//   }, [heroSlides.length]);

//   const toggleFAQ = (index) => {
//     setOpenFAQ(openFAQ === index ? null : index);
//   };

//   const handleReadMore = (post) => {
//     if (post.route) {
//       navigate(post.route);
//     }
//   };

//   return (
//     <div style={{ fontFamily: 'Muli, sans-serif' }}>
//       {/* Hero Section */}
//       <section className="relative h-screen overflow-hidden">
//         {heroSlides.map((slide, index) => (
//           <div
//             key={index}
//             className={`absolute inset-0 transition-opacity duration-1000 ${
//               index === currentSlide ? 'opacity-100' : 'opacity-0'
//             }`}
//           >
//             {/* Background Image */}
//             <img 
//   src={slide.image}
//   alt={slide.title}
//   className="absolute inset-0 w-full h-full object-cover"
// />


//             {/* Overlay */}
//             <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>

//             {/* Content */}
//             <div className="absolute inset-0 flex items-center justify-center">
//               <div className="container mx-auto px-4">
//                 <div className="text-center text-white">
//                   <div className="mb-6">
//                     <span 
//                       className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4"
//                       style={{ backgroundColor: '#4169E1' }}
//                     >
//                       {slide.subtitle}
//                     </span>
//                   </div>

//                   <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Muli, sans-serif' }}>
//                     {slide.title}
//                   </h1>

//                   <p className="text-lg md:text-xl leading-relaxed text-gray-200 max-w-3xl mx-auto" style={{ fontFamily: 'Muli, sans-serif' }}>
//                     {slide.description}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}

//         {/* Slide Indicators */}
//         <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
//           {heroSlides.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentSlide(index)}
//               className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                 index === currentSlide ? 'w-8' : ''
//               }`}
//               style={{ 
//                 backgroundColor: index === currentSlide ? '#4169E1' : 'rgba(255,255,255,0.5)' 
//               }}
//             />
//           ))}
//         </div>

//         {/* Navigation Arrows */}
//         <button
//           onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
//           className="absolute left-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300"
//         >
//           <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//           </svg>
//         </button>

//         <button
//           onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
//           className="absolute right-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300"
//         >
//           <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//           </svg>
//         </button>
//       </section>

//       {/* About Section */}
//       <section className="py-12 bg-white">
//         <div className="max-w-6xl mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//             <div>
//               <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                 KENIA EYE HOSPITAL
//               </h2>
//               <p className="text-lg text-black mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                 Kenia Eye Hospital, recognized as the best eye hospital in Mumbai, is a multi 
//                 super speciality centre offering comprehensive eye care under one roof. 
//                 Located in the heart of Santacruz (W), Mumbai.
//               </p>
//               <p className="text-lg text-black mb-8 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                 We are among the first few centres in India to introduce next-generation image-
//                 guided cataract surgery using Verion and advanced bladeless Femto tech.
//               </p>
//               <Link 
//                 to="/about"
//                 className="inline-flex items-center font-semibold hover:opacity-80 transition-colors text-lg"
//                 style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}
//               >
//                 Read More 
//                 <span className="ml-2 text-xl">→</span>
//               </Link>
//             </div>
//             <div>
//               <img 
//                 src="/images/about-home.webp" 
//                 alt="Surgery Room" 
//                 className="w-full h-[500px] object-cover rounded-lg shadow-lg"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Services Section */}
//       <section className="py-12 bg-gray-100 relative overflow-hidden">
//         {/* Left side decorative pattern */}
//         <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-200 to-transparent opacity-30">
//           <div className="h-full flex flex-col justify-center items-center space-y-8">
//             <div className="w-16 h-16 border-4 rounded-full opacity-50" style={{ borderColor: '#4169E1' }}></div>
//             <div className="w-8 h-32 rounded-full opacity-30" style={{ backgroundColor: '#4169E1' }}></div>
//             <div className="w-12 h-12 bg-gray-400 rounded-full opacity-40"></div>
//             <div className="w-6 h-24 rounded-full opacity-25" style={{ backgroundColor: '#4169E1' }}></div>
//           </div>
//         </div>

//         {/* Right side decorative pattern */}
//         <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-200 to-transparent opacity-30">
//           <div className="h-full flex flex-col justify-center items-center space-y-8">
//             <div className="w-12 h-12 bg-gray-400 rounded-full opacity-40"></div>
//             <div className="w-6 h-24 rounded-full opacity-25" style={{ backgroundColor: '#4169E1' }}></div>
//             <div className="w-16 h-16 border-4 rounded-full opacity-50" style={{ borderColor: '#4169E1' }}></div>
//             <div className="w-8 h-32 rounded-full opacity-30" style={{ backgroundColor: '#4169E1' }}></div>
//           </div>
//         </div>

//         <div className="max-w-6xl mx-auto px-4 relative z-10">
//           <div className="text-center mb-12">
//             <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//               SERVICES
//             </h2>
//           </div>

//           {/* Services Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
//             <Link to="/services/lasik" className="text-center">
//               <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
//                 <img 
//                   src="/images/lasik.jpg" 
//                   alt="LASIK" 
//                   className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
//                 />
//                 <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                   LASIK
//                 </h3>
//               </div>
//             </Link>

//             <Link to="/services/cataract-clinic" className="text-center">
//               <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
//                 <img 
//                   src="/images/cataract.jpg" 
//                   alt="Cataract Clinic" 
//                   className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
//                 />
//                 <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                   CATARACT CLINIC
//                 </h3>
//               </div>
//             </Link>

//             <Link to="/services/cornea-dsaek" className="text-center">
//               <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
//                 <img 
//                   src="/images/cornea.jpg" 
//                   alt="Cornea Clinic" 
//                   className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
//                 />
//                 <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                   CORNEA CLINIC
//                 </h3>
//               </div>
//             </Link>

//             <Link to="/services/icl" className="text-center">
//               <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
//                 <img 
//                   src="/images/refractive-surgery.jpg" 
//                   alt="ICL" 
//                   className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
//                 />
//                 <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                   ICL
//                 </h3>
//               </div>
//             </Link>

//             <Link to="/services/squint-and-paediatric" className="text-center">
//               <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
//                 <img 
//                   src="/images/squint.jpg" 
//                   alt="Squint and Paediatric" 
//                   className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
//                 />
//                 <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                   SQUINT AND PAEDIATRIC
//                 </h3>
//               </div>
//             </Link>

//             <Link to="/services/glaucoma-clinic" className="text-center">
//               <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
//                 <img 
//                   src="/images/glaucoma.jpg" 
//                   alt="Glaucoma Clinic" 
//                   className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
//                 />
//                 <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                   GLAUCOMA CLINIC
//                 </h3>
//               </div>
//             </Link>
//           </div>

//           {/* View All Services Button */}
//           <div className="text-center">
//             <Link 
//               to="/services"
//               className="inline-flex items-center text-white px-8 py-4 font-bold text-lg rounded-lg hover:opacity-90 transition-colors"
//               style={{ fontFamily: 'Muli, sans-serif', backgroundColor: '#4169E1' }}
//             >
//               View All Services 
//               <span className="ml-2">→</span>
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Book Appointment Section */}
//       <section className="py-12 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             {/* Left Side - Content and Form */}
//             <div className="space-y-8">
//               <div>
//                 <h2 className="text-2xl font-bold text-gray-800 mb-4 leading-tight" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   Visionary Eye Care Hospital Near Me
//                 </h2>
//                 <p className="text-2xl text-gray-800 mb-2 leading-tight" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   Your Journey Begins with the <span className="font-bold" style={{ color: '#4169E1' }}>Best Eye Hospital in Mumbai</span>
//                 </p>
//               </div>

//               {/* Contact Form */}
//               <div className="bg-white rounded-2xl shadow-lg p-8">
//                 <h3 className="text-2xl font-bold text-gray-800 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   BOOK AN APPOINTMENT
//                 </h3>

//                 <div className="space-y-4">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <input
//                       type="text"
//                       placeholder="Name"
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all"
//                       style={{ focusRingColor: '#4169E1' }}
//                     />
//                     <input
//                       type="email"
//                       placeholder="Email Id"
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all"
//                       style={{ focusRingColor: '#4169E1' }}
//                     />
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <input
//                       type="tel"
//                       placeholder="Contact No"
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all"
//                       style={{ focusRingColor: '#4169E1' }}
//                     />
//                     <input
//                       type="date"
//                       placeholder="dd-mm-yyyy"
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all"
//                       style={{ focusRingColor: '#4169E1' }}
//                     />
//                   </div>

//                   <textarea
//                     placeholder="Write here..."
//                     rows="4"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all resize-none"
//                     style={{ focusRingColor: '#4169E1' }}
//                   ></textarea>

//                   <button
//                     type="submit"
//                     className="text-white px-8 py-3 rounded-lg font-bold text-lg hover:opacity-90 transition-colors duration-300 transform hover:scale-105"
//                     style={{ backgroundColor: '#4169E1' }}
//                   >
//                     SEND
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Right Side - Medical Image */}
//             <div className="relative">
//               <img
//                 src="/images/book-appointment.webp"
//                 alt="Eye Surgery Procedure"
//                 className="w-full h-[700px] object-cover rounded-2xl shadow-2xl"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Blog Section */}
//       <section className="py-12 bg-gray-200">
//         <div className="max-w-6xl mx-auto px-4">
//           <div className="text-center mb-8">
//             <h2 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//               BLOG
//             </h2>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {blogPosts.map((post, index) => (
//               <div 
//                 key={index} 
//                 className="bg-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer"
//                 onClick={() => handleReadMore(post)}
//               >
//                 <div className="p-6">
//                   <h3 className="text-xl font-bold mb-4 leading-tight" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                     {post.title}
//                   </h3>
//                   <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                     {post.excerpt}
//                   </p>
//                   <button 
//                     className="inline-flex items-center font-bold text-white px-4 py-2 text-sm rounded-lg hover:opacity-90 transition-colors" 
//                     style={{ fontFamily: 'Muli, sans-serif', backgroundColor: '#4169E1' }}
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handleReadMore(post);
//                     }}
//                   >
//                     Read More
//                     <span className="ml-2">→</span>
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* View All Blogs Button */}
//           <div className="text-center mt-8">
//             <Link 
//               to="/blog"
//               className="inline-flex items-center text-white px-4 py-2 font-bold text-base rounded-lg hover:opacity-90 transition-colors"
//               style={{ fontFamily: 'Muli, sans-serif', backgroundColor: '#4169E1' }}
//             >
//               View All Blogs
//               <span className="ml-2">→</span>
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* FAQ Section */}
//       <section className="py-12 bg-white">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//               FAQs
//             </h2>
//           </div>

//           <div className="space-y-1">
//             {faqs.map((faq, index) => (
//               <div key={index} className="border border-gray-300 overflow-hidden">
//                 <button
//                   onClick={() => toggleFAQ(index)}
//                   className={`w-full px-6 py-4 text-left transition-colors flex justify-between items-center ${
//                     openFAQ === index 
//                       ? 'text-white' 
//                       : 'bg-gray-50 hover:bg-gray-100 text-gray-800'
//                   }`}
//                   style={{ 
//                     backgroundColor: openFAQ === index ? '#4169E1' : undefined,
//                     fontFamily: 'Muli, sans-serif'
//                   }}
//                 >
//                   <span className="font-semibold text-lg">
//                     {faq.question}
//                   </span>
//                   {openFAQ === index ? (
//                     <ChevronUp className="w-5 h-5" />
//                   ) : (
//                     <ChevronDown className="w-5 h-5 text-gray-600" />
//                   )}
//                 </button>
//                 {openFAQ === index && (
//                   <div className="px-6 py-4 bg-white border-t border-gray-200">
//                     <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                       {faq.answer}
//                     </p>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Eye Donation Section */}
//       <section className="py-12 bg-gray-100">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             {/* Left Side - Image */}
//             <div>
//               <div className="relative">
//                 <img 
//                   src="https://keniaeyehospital.com/img/eye-donation.webp" 
//                   alt="Eye Donation" 
//                   className="w-full h-[500px] object-cover rounded-2xl shadow-lg"
//                 />
//                 {/* Vignetting effect - radial gradient from center to corners */}
//                 <div className="absolute inset-0 rounded-2xl" style={{
//                   background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0.4) 100%)'
//                 }}></div>
//               </div>
//             </div>

//             {/* Right Side - Content */}
//             <div className="space-y-6">
//               <h2 className="text-4xl font-bold text-black mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
//                 DONATE YOUR EYES
//               </h2>

//               <p className="text-lg text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                 Let others see through your eyes.
//               </p>

//               <p className="text-lg text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                 "Eyes are a precious gift to a person. But the same eyes bring misery when misused or when they are lost. A wise man utilizes that gift while alive and on death too".
//               </p>

//               <p className="text-right text-gray-700 mb-8" style={{ fontFamily: 'Muli, sans-serif' }}>
//                 - A famous Poet
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// };

// export default Home;


import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Phone, Calendar } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [openFAQ, setOpenFAQ] = useState(null);
  const navigate = useNavigate();

  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1715634430473-c5891ff16103?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title: 'Best Eye Hospital in Mumbai',
      subtitle: 'Advanced Eye Care',
      description: 'Get world-class eye care with advanced technology and experienced specialists. Your vision is our priority, ensuring safe and precise treatments for every patient.',
      buttonText: 'Book Consultation'
    },
    {
      image: 'https://media.istockphoto.com/id/2102535106/photo/mature-woman-undergoing-an-eye-surgery-at-ophthalmology-clinic.jpg?s=612x612&w=0&k=20&c=YcZTFHbqovEgRC3Inj_0aCCREe6x7AVmGdagS7rQ7Sc=',
      title: 'Expert Eye Specialists in Mumbai',
      subtitle: 'Personalized Care',
      description: 'Consult with highly qualified eye doctors for personalized care, accurate diagnosis, and advanced treatments to protect and restore your vision.',
      buttonText: 'Learn More'
    },
    {
      image: '/images/bannerr.webp',
      title: 'Affordable Eye Surgery in Mumbai',
      subtitle: 'Safe & Advanced Treatments',
      description: 'Experience safe, advanced, and affordable eye treatments with trusted specialists—delivering clear vision and long-lasting results for every patient.',
      buttonText: 'Schedule Exam'
    }
  ];

  const faqs = [
    {
      question: "Which is the best eye hospital in Mumbai for complete eye care?",
      answer: "Bhalanetra Eye Hospital in Bhandup, Mumbai, is recognized as one of the best eye hospitals, offering advanced treatments for cataract, LASIK, glaucoma, corneal transplants, and more under one roof."
    },
    {
      question: "What services are offered at Bhalanetra Eye Hospital?",
      answer: "We provide comprehensive eye care services including LASIK surgery, cataract surgery, glaucoma treatment, corneal transplant, retina care, and pediatric eye care."
    },
    {
      question: "How do I book an appointment at Bhalanetra Eye Hospital in Mumbai?",
      answer: "You can easily book an appointment by calling our helpline number, visiting our website, or locating us on Google Maps for directions to our Bhandup center."
    },
    {
      question: "Why is Bhalanetra Eye Hospital considered among the best in Mumbai?",
      answer: "Because we combine expert eye specialists, world-class technology, and personalized patient care—making us a trusted choice for safe, effective, and affordable eye treatments in Mumbai."
    },
    {
      question: "Does Bhalanetra Eye Hospital provide affordable eye treatments in Mumbai?",
      answer: "Yes, we are committed to offering advanced eye care and surgeries at affordable prices, ensuring high-quality treatment is accessible to everyone in Mumbai."
    }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "Managing Digital Eye Strain in the Summer: Expert Tips",
      excerpt: "As the summer season heats up, many of us find ourselves spending more time in front of screens, whether for work, entertainment, or staying connected with loved ones. However, prolonged screen time can lead to digital eye strain, a common condition characterized by symptoms such as dryness, eye fatigue, and headaches.",
      route: "/blog/digital-eye-strain"
    },
    {
      id: 2,
      title: "IS LASIK WORTH IN YOUR 40S, 50S AND BEYOND?",
      excerpt: "When it comes to vision correction, lasik has long been celebrated for its ability to free people from glasses and contact lenses. The procedure offers quick recovery, high success rates, and lasting results,making it one of the most trusted choices worldwide,lasik has become even safer and more precise, giving patients improved comfort and confidence in the outcome.",
      route: "/blog/lasik-after-40"

    },
    {
      id: 3,
      title: "CONTOURA LASIK SURGERY - EXPERIENCE FROM PREP TO PERFECTION",
      excerpt: "Thinking about ditching your glasses, but not sure if LASIK is right for you? Contoura LASIK Surgery might just be the game changer you have been looking for.",
      route: "/blog/contoura-lasik"


    },
    {
      id: 4,
      title: "BEST CATARACT SURGERY TO CORRECT CLOUDY VISION",
      excerpt: "Cloudy vision making everyday tasks difficult and frustrating every single day? Cataracts are often the culprit behind this blurred or foggy eyesight.",
      route: "/blog/cataract-surgery"
    },
  ]


  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const handleReadMore = (post) => {
    if (post.route) {
      navigate(post.route);
    }
  };

  return (
    <div style={{ fontFamily: 'Muli, sans-serif' }}>
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
          >
            {/* Background Image */}
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>

            {/* Content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="container mx-auto px-4">
                <div className="text-center text-white">
                  <div className="mb-6">
                    <span
                      className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4"
                      style={{ backgroundColor: '#4169E1' }}
                    >
                      {slide.subtitle}
                    </span>
                  </div>

                  <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Muli, sans-serif' }}>
                    {slide.title}
                  </h1>

                  <p className="text-lg md:text-xl leading-relaxed text-gray-200 max-w-3xl mx-auto" style={{ fontFamily: 'Muli, sans-serif' }}>
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-8' : ''
                }`}
              style={{
                backgroundColor: index === currentSlide ? '#4169E1' : 'rgba(255,255,255,0.5)'
              }}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300"
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300"
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </section>

      {/* About Section */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                Best Eye Hospital in Mumbai
              </h1>
              <p className="text-lg text-black mb-6 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                Bhalanetra Eye Hospital, recognized as one of the best eye hospitals in Mumbai, is a multi
                super-speciality centre offering complete eye care under one roof.
                Located in the heart of Bhandup, Mumbai, we combine advanced technology with expert specialists to provide world-class treatments for all eye conditions.
              </p>
              <p className="text-lg text-black mb-8 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                We are among the first centers in India to introduce next-generation image-guided cataract surgery using Verion, Canon Retinal Imaging, and the advanced Huvitz HOCT-1F system.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center font-semibold hover:opacity-80 transition-colors text-lg"
                style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}
              >
                Read More
                <span className="ml-2 text-xl">→</span>
              </Link>
            </div>
            <div>
              <img
                src="/images/about-home.webp"
                alt="Best Eye Hospital in Mumbai - Bhalanetra Eye Hospital"
                className="w-full h-[500px] object-cover object-left  rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 bg-gray-100 relative overflow-hidden">
        {/* Left side decorative pattern */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-200 to-transparent opacity-30">
          <div className="h-full flex flex-col justify-center items-center space-y-8">
            <div className="w-16 h-16 border-4 rounded-full opacity-50" style={{ borderColor: '#4169E1' }}></div>
            <div className="w-8 h-32 rounded-full opacity-30" style={{ backgroundColor: '#4169E1' }}></div>
            <div className="w-12 h-12 bg-gray-400 rounded-full opacity-40"></div>
            <div className="w-6 h-24 rounded-full opacity-25" style={{ backgroundColor: '#4169E1' }}></div>
          </div>
        </div>

        {/* Right side decorative pattern */}
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-200 to-transparent opacity-30">
          <div className="h-full flex flex-col justify-center items-center space-y-8">
            <div className="w-12 h-12 bg-gray-400 rounded-full opacity-40"></div>
            <div className="w-6 h-24 rounded-full opacity-25" style={{ backgroundColor: '#4169E1' }}></div>
            <div className="w-16 h-16 border-4 rounded-full opacity-50" style={{ borderColor: '#4169E1' }}></div>
            <div className="w-8 h-32 rounded-full opacity-30" style={{ backgroundColor: '#4169E1' }}></div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
              Eye Care Services in Mumbai
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto" style={{ fontFamily: 'Muli, sans-serif' }}>
              Comprehensive eye treatments and advanced surgical procedures at the best eye hospital in Mumbai
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Link to="/services/lasik" className="text-center">
              <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                <img
                  src="/images/lasik.jpg"
                  alt="LASIK Eye Surgery in Mumbai - Best Eye Hospital"
                  className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  LASIK Surgery
                </h3>
              </div>
            </Link>

            <Link to="/services/cataract-clinic" className="text-center">
              <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                <img
                  src="/images/cataract.jpg"
                  alt="Cataract Surgery in Mumbai - Advanced Eye Care"
                  className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Cataract Surgery
                </h3>
              </div>
            </Link>

            <Link to="/services/cornea-dsaek" className="text-center">
              <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                <img
                  src="/images/cornea.jpg"
                  alt="Cornea Treatment in Mumbai - Specialized Eye Care"
                  className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Cornea Treatment
                </h3>
              </div>
            </Link>

            <Link to="/services/icl" className="text-center">
              <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                <img
                  src="/images/refractive-surgery.jpg"
                  alt="ICL Surgery in Mumbai - Refractive Eye Surgery"
                  className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  ICL Surgery
                </h3>
              </div>
            </Link>

            <Link to="/services/squint-and-paediatric" className="text-center">
              <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                <img
                  src="/images/squint.jpg"
                  alt="Pediatric Eye Care in Mumbai - Squint Treatment"
                  className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Pediatric Eye Care
                </h3>
              </div>
            </Link>

            <Link to="/services/glaucoma-clinic" className="text-center">
              <div className="bg-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 h-96 transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
                <img
                  src="/images/glaucoma.jpg"
                  alt="Glaucoma Treatment in Mumbai - Advanced Eye Care"
                  className="w-full h-72 object-cover rounded-2xl transition-transform duration-300 hover:scale-110"
                />
                <h3 className="text-xl font-bold mt-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  Glaucoma Treatment
                </h3>
              </div>
            </Link>
          </div>

          {/* View All Services Button */}
          <div className="text-center">
            <Link
              to="/services"
              className="inline-flex items-center text-white px-8 py-4 font-bold text-lg rounded-lg hover:opacity-90 transition-colors"
              style={{ fontFamily: 'Muli, sans-serif', backgroundColor: '#4169E1' }}
            >
              View All Services
              <span className="ml-2">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Book Appointment Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content and Form */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 leading-tight" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Visionary Eye Care Hospital in Mumbai
                </h2>
                <p className="text-2xl text-gray-800 mb-2 leading-tight" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Begin your journey to clearer vision with <span className="font-bold" style={{ color: '#4169E1' }}>Bhalanetra Eye Hospital</span>, trusted as one of the best eye hospitals in Mumbai, delivering advanced treatments with compassionate care.
                </p>
              </div>

              {/* Contact Form */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6" style={{ fontFamily: 'Muli, sans-serif' }}>
                  BOOK AN APPOINTMENT
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all"
                      style={{ focusRingColor: '#4169E1' }}
                    />
                    <input
                      type="email"
                      placeholder="Email Id"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all"
                      style={{ focusRingColor: '#4169E1' }}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="tel"
                      placeholder="Contact No"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all"
                      style={{ focusRingColor: '#4169E1' }}
                    />
                    <input
                      type="date"
                      placeholder="dd-mm-yyyy"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all"
                      style={{ focusRingColor: '#4169E1' }}
                    />
                  </div>

                  <textarea
                    placeholder="Write here..."
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all resize-none"
                    style={{ focusRingColor: '#4169E1' }}
                  ></textarea>

                  <button
                    type="submit"
                    className="text-white px-8 py-3 rounded-lg font-bold text-lg hover:opacity-90 transition-colors duration-300 transform hover:scale-105"
                    style={{ backgroundColor: '#4169E1' }}
                  >
                    SEND
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side - Medical Image */}
            <div className="relative">
              <img
                src="/images/book-appointment.webp"
                alt="Eye Care Services in Mumbai - Bhalanetra Eye Hospital"
                className="w-full h-[700px] object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-12 bg-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
              Eye Care Blog - Expert Tips & Insights
            </h2>
            <p className="text-lg text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
              Latest updates and expert advice from Mumbai's leading eye specialists
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogPosts.map((post, index) => (
              <div
                key={index}
                className="bg-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer"
                onClick={() => handleReadMore(post)}
              >
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-4 leading-tight" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                    {post.title}
                  </h3>
                  <p className="text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                    {post.excerpt}
                  </p>
                  <button
                    className="inline-flex items-center font-bold text-white px-4 py-2 text-sm rounded-lg hover:opacity-90 transition-colors"
                    style={{ fontFamily: 'Muli, sans-serif', backgroundColor: '#4169E1' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleReadMore(post);
                    }}
                  >
                    Read More
                    <span className="ml-2">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* View All Blogs Button */}
          <div className="text-center mt-8">
            <Link
              to="/blog"
              className="inline-flex items-center text-white px-4 py-2 font-bold text-base rounded-lg hover:opacity-90 transition-colors"
              style={{ fontFamily: 'Muli, sans-serif', backgroundColor: '#4169E1' }}
            >
              View All Blogs
              <span className="ml-2">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
              Frequently Asked Questions - Best Eye Hospital in Mumbai
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto" style={{ fontFamily: 'Muli, sans-serif' }}>
              Get answers to common questions about eye care services at Bhalanetra Eye Hospital
            </p>
          </div>

          <div className="space-y-1">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-300 overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className={`w-full px-6 py-4 text-left transition-colors flex justify-between items-center ${openFAQ === index
                    ? 'text-white'
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-800'
                    }`}
                  style={{
                    backgroundColor: openFAQ === index ? '#4169E1' : undefined,
                    fontFamily: 'Muli, sans-serif'
                  }}
                >
                  <span className="font-semibold text-lg">
                    {faq.question}
                  </span>
                  {openFAQ === index ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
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
      </section>

      {/* Eye Donation Section */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Image */}
            <div>
              <div className="relative">
                <img
                  src="/images/Consulting.jpg"
                  alt="Eye Donation - Gift of Sight"
                  className="w-full h-[500px] object-cover object-left  rounded-2xl shadow-lg"
                />
                {/* Vignetting effect - radial gradient from center to corners */}
                <div className="absolute inset-0 rounded-2xl" style={{
                  background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0.4) 100%)'
                }}></div>
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="space-y-6">
              <h2
                className="text-4xl font-bold mb-6"
                style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}
              >
                Consult Dr. Indeever V. Mishra – Mumbai’s Best Ophthalmologist
              </h2>

              <p
                className="text-lg text-gray-700 mb-6 leading-relaxed"
                style={{ fontFamily: 'Muli, sans-serif' }}
              >
                When it comes to expert eye care, consulting with an experienced specialist makes
                all the difference. Dr. Indeever V. Mishra, one of <strong>Mumbai’s leading eye surgeons</strong>,
                is trusted for his advanced expertise in <strong>cataract surgery, LASIK, glaucoma treatment,
                  and comprehensive eye care solutions</strong>.
              </p>

              <p
                className="text-lg text-gray-700 mb-6 leading-relaxed"
                style={{ fontFamily: 'Muli, sans-serif' }}
              >
                With years of experience and the latest technology, Dr. Mishra ensures that every
                patient receives personalized care, accurate diagnosis, and the most effective treatment
                for long-lasting relief. His commitment to excellence has made him a preferred choice
                for those searching for <strong>the best eye doctor in Mumbai</strong>.
              </p>

              <p
                className="text-lg text-gray-700 mb-6 leading-relaxed"
                style={{ fontFamily: 'Muli, sans-serif' }}
              >
                Whether you are seeking <strong>advanced cataract solutions, corneal care, or regular eye check-ups</strong>,
                consulting Dr. Indeever V. Mishra gives you peace of mind and the assurance of world-class eye care.
              </p>

              <p
                className="text-right text-gray-700 mb-8"
                style={{ fontFamily: 'Muli, sans-serif' }}
              >
                – Trusted Eye Specialist in Mumbai
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;