


// import React, { useState, useRef, useEffect } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { motion } from 'framer-motion'

// import { BookAppointmentModal } from './FloatingContact';

// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isServicesOpen, setIsServicesOpen] = useState(false);
//   const [isProceduresOpen, setIsProceduresOpen] = useState(false);
//   const [isGalleryOpen, setIsGalleryOpen] = useState(false);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   // Mobile-specific states
//   const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
//   const [mobileProceduresOpen, setMobileProceduresOpen] = useState(false);
//   const [mobileGalleryOpen, setMobileGalleryOpen] = useState(false);
  
//   const dropdownRef = useRef(null);
//   const proceduresDropdownRef = useRef(null);
//   const galleryDropdownRef = useRef(null);
//   const timeoutRef = useRef(null);
//   const proceduresTimeoutRef = useRef(null);
//   const galleryTimeoutRef = useRef(null);
//   const location = useLocation();

//   const navItems = [
//     { name: 'HOME', path: '/' },
//     { name: 'ABOUT', path: '/about' },
//     { name: 'SERVICES', path: '/services', hasDropdown: true },
//     { name: 'PROCEDURE', path: '/procedures', hasDropdown: true, preventNavigation: true },
//     { name: 'GALLERY', path: '/gallery', hasDropdown: true, preventNavigation: true },
//     { name: 'BLOG', path: '/blog' },
//     { name: 'INSURANCE', path: '/insurance' },
//     { name: 'CONTACT', path: '/contact' }
//   ];

//   const servicesItems = [
//     { name: 'LASIK', path: '/services/lasik' },
//     { name: 'CATARACT CLINIC', path: '/services/cataract-clinic' },
//     { name: 'CORNEA CLINIC', path: '/services/cornea-dsaek' },
//     { name: 'ICL', path: '/services/icl' },
//     { name: 'SQUINT AND PAEDIATRIC', path: '/services/squint-and-paediatric' },
//     { name: 'GLAUCOMA CLINIC', path: '/services/glaucoma-clinic' },
//     { name: 'RETINA CLINIC', path: '/services/retina-clinic' },
//     { name: 'KERATOCONUS CLINIC', path: '/services/keratoconus-clinic' },
//     { name: 'OCULOPLASTY CLINIC', path: '/services/oculoplastic-clinic' },
//   ];

//   const proceduresItems = [
//     { name: 'PENTACAM HR', path: '/procedures/pentacam-hr' },
//     { name: 'OPD SCAN - III', path: '/procedures/opd-scan-iii' },
//     { name: 'IOL MASTER', path: '/procedures/iol-master' },
//     { name: 'VERION (IMAGE GUIDED CATARACT SURGERY)', path: '/procedures/verion' },
//     { name: 'YAG LASER', path: '/procedures/yag-laser' },
//     { name: 'FUNDUS FLUROSCEIN ANGIOGRAPHY', path: '/procedures/fundus-fluroscein-angiography' },
//     { name: 'RETINAL LASER', path: '/procedures/retinal-laser' },
//     { name: 'ANTERION', path: '/procedures/anterion' },
//     { name: 'VISUAL FIELD ANALYSIS', path: '/procedures/visual-field-analysis' },
//     { name: 'CORVIS-ST', path: '/procedures/corvis-st' },
//     { name: 'ME-CHECK / SBM (DRY EYES)', path: '/procedures/me-check-sbm' },
//     { name: 'OCT', path: '/procedures/oct' },
//   ];

//   const galleryItems = [
//     { name: 'HOSPITAL GALLERY', path: '/gallery/hospital' },
//     { name: 'LATEST EQUIPMENTS', path: '/gallery/equipments' },
//     { name: 'OPTICS', path: '/gallery/optics' },
//   ];

//   // Close all dropdowns function
//   const closeAllDropdowns = () => {
//     setIsServicesOpen(false);
//     setIsProceduresOpen(false);
//     setIsGalleryOpen(false);
//   };

//   // Close all mobile dropdowns
//   const closeAllMobileDropdowns = () => {
//     setMobileServicesOpen(false);
//     setMobileProceduresOpen(false);
//     setMobileGalleryOpen(false);
//   };

//   // Handle services dropdown
//   const handleServicesMouseEnter = () => {
//     clearTimeout(timeoutRef.current);
//     clearTimeout(proceduresTimeoutRef.current);
//     clearTimeout(galleryTimeoutRef.current);
//     setIsServicesOpen(true);
//     setIsProceduresOpen(false);
//     setIsGalleryOpen(false);
//   };

//   const handleServicesMouseLeave = () => {
//     timeoutRef.current = setTimeout(() => {
//       setIsServicesOpen(false);
//     }, 200);
//   };

//   // Handle procedures dropdown
//   const handleProceduresMouseEnter = () => {
//     clearTimeout(timeoutRef.current);
//     clearTimeout(proceduresTimeoutRef.current);
//     clearTimeout(galleryTimeoutRef.current);
//     setIsProceduresOpen(true);
//     setIsServicesOpen(false);
//     setIsGalleryOpen(false);
//   };

//   const handleProceduresMouseLeave = () => {
//     proceduresTimeoutRef.current = setTimeout(() => {
//       setIsProceduresOpen(false);
//     }, 200);
//   };

//   // Handle gallery dropdown
//   const handleGalleryMouseEnter = () => {
//     clearTimeout(timeoutRef.current);
//     clearTimeout(proceduresTimeoutRef.current);
//     clearTimeout(galleryTimeoutRef.current);
//     setIsGalleryOpen(true);
//     setIsServicesOpen(false);
//     setIsProceduresOpen(false);
//   };

//   const handleGalleryMouseLeave = () => {
//     galleryTimeoutRef.current = setTimeout(() => {
//       setIsGalleryOpen(false);
//     }, 200);
//   };

//   // Handle mobile dropdown toggles
//   const handleMobileDropdownToggle = (dropdownType) => {
//     if (dropdownType === 'SERVICES') {
//       setMobileServicesOpen(!mobileServicesOpen);
//       setMobileProceduresOpen(false);
//       setMobileGalleryOpen(false);
//     } else if (dropdownType === 'PROCEDURE') {
//       setMobileProceduresOpen(!mobileProceduresOpen);
//       setMobileServicesOpen(false);
//       setMobileGalleryOpen(false);
//     } else if (dropdownType === 'GALLERY') {
//       setMobileGalleryOpen(!mobileGalleryOpen);
//       setMobileServicesOpen(false);
//       setMobileProceduresOpen(false);
//     }
//   };

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsServicesOpen(false);
//       }
//       if (proceduresDropdownRef.current && !proceduresDropdownRef.current.contains(event.target)) {
//         setIsProceduresOpen(false);
//       }
//       if (galleryDropdownRef.current && !galleryDropdownRef.current.contains(event.target)) {
//         setIsGalleryOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//       clearTimeout(timeoutRef.current);
//       clearTimeout(proceduresTimeoutRef.current);
//       clearTimeout(galleryTimeoutRef.current);
//     };
//   }, []);

//   // Close mobile menu and dropdowns when route changes
//   useEffect(() => {
//     setIsMenuOpen(false);
//     closeAllMobileDropdowns();
//   }, [location.pathname]);

//   return (
//     <>
//       <header className="fixed top-0 left-0 right-0 z-50 ">
//         {/* Top Contact Bar */}
//         <div className="text-white py-2" style={{ backgroundColor: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
//           <div className="container mx-auto px-4 flex flex-wrap justify-between items-center text-sm">
//             <div className="flex items-center space-x-6">
//               <span className="flex items-center">📞 +91-9833976577</span>
//               <span className="flex items-center">✉️ bhalanetraeyehospital@gmail.com</span>
//             </div>
//             <button
//               className="bg-white px-3 py-1 rounded font-semibold hover:bg-gray-100 transition duration-300"
//               style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}
//               onClick={() => setIsModalOpen(true)}
//             >
//               Book An Eye Test
//             </button>
//           </div>
//         </div>

//         {/* Main Navigation */}
//         <nav className="bg-white shadow-md" style={{ fontFamily: 'Muli, sans-serif' }}>
//           <div className="container mx-auto px-4 py-3">
//             <div className="flex items-center">

//               {/* Logo */}
//               <Link to="/" className="flex flex-col items-center mr-12 cursor-pointer ml-12">
//                 {/* Logo Image */}
//                 <motion.img
//                   src="/images/logo.png"
//                   alt="Bhalanetra Eye Hospital"
//                   className="h-24 w-26"
//                   initial={{ scale: 0, opacity: 0 }}
//                   animate={{ scale: 1, opacity: 1 }}
//                   transition={{ type: 'spring', stiffness: 150, damping: 12 }}
//                 />
//               </Link>

//               {/* Desktop Navigation */}
//               <div className="hidden lg:flex items-center space-x-8 flex-1 justify-end">
//                 {navItems.map((item, index) => (
//                   <div key={`${item.name}-${index}`} className="relative">
//                     {item.hasDropdown ? (
//                       <div
//                         ref={
//                           item.name === 'SERVICES' ? dropdownRef :
//                             item.name === 'PROCEDURE' ? proceduresDropdownRef :
//                               item.name === 'GALLERY' ? galleryDropdownRef : null
//                         }
//                         className="relative"
//                         onMouseEnter={
//                           item.name === 'SERVICES' ? handleServicesMouseEnter :
//                             item.name === 'PROCEDURE' ? handleProceduresMouseEnter :
//                               item.name === 'GALLERY' ? handleGalleryMouseEnter : undefined
//                         }
//                         onMouseLeave={
//                           item.name === 'SERVICES' ? handleServicesMouseLeave :
//                             item.name === 'PROCEDURE' ? handleProceduresMouseLeave :
//                               item.name === 'GALLERY' ? handleGalleryMouseLeave : undefined
//                         }
//                       >
//                         {item.preventNavigation ? (
//                           <span
//                             className={`text-gray-700 hover:text-blue-600 font-medium transition duration-300 flex items-center py-2 cursor-pointer ${(location.pathname.startsWith('/procedures') && item.name === 'PROCEDURE') ||
//                               (location.pathname.startsWith('/gallery') && item.name === 'GALLERY')
//                               ? 'text-blue-600 border-b-2 border-blue-600' : ''
//                               }`}
//                             style={{ fontFamily: 'Muli, sans-serif' }}
//                           >
//                             {item.name}
//                             <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                             </svg>
//                           </span>
//                         ) : (
//                           <Link
//                             to={item.path}
//                             className={`text-gray-700 hover:text-blue-600 font-medium transition duration-300 flex items-center py-2 ${location.pathname.startsWith('/services') && item.name === 'SERVICES'
//                               ? 'text-blue-600 border-b-2 border-blue-600' : ''
//                               }`}
//                             style={{ fontFamily: 'Muli, sans-serif' }}
//                             onClick={closeAllDropdowns}
//                           >
//                             {item.name}
//                             <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                             </svg>
//                           </Link>
//                         )}

//                         {/* Services Dropdown */}
//                         {item.name === 'SERVICES' && isServicesOpen && (
//                           <div
//                             className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 shadow-xl rounded-md z-[999] max-h-96 overflow-y-auto"
//                             onMouseEnter={handleServicesMouseEnter}
//                             onMouseLeave={handleServicesMouseLeave}
//                             style={{ fontFamily: 'Muli, sans-serif' }}
//                           >
//                             <div className="py-2">
//                               {servicesItems.map((service, serviceIndex) => (
//                                 <Link
//                                   key={`service-${serviceIndex}`}
//                                   to={service.path}
//                                   className={`block px-4 py-3 text-sm transition-colors border-b border-gray-100 last:border-b-0 text-gray-700 hover:bg-blue-600 hover:text-white font-medium ${location.pathname === service.path ? 'bg-blue-600 text-white' : ''
//                                     }`}
//                                   style={{ fontFamily: 'Muli, sans-serif' }}
//                                   onClick={closeAllDropdowns}
//                                 >
//                                   {service.name}
//                                 </Link>
//                               ))}
//                             </div>
//                           </div>
//                         )}

//                         {/* Procedures Dropdown */}
//                         {item.name === 'PROCEDURE' && isProceduresOpen && (
//                           <div
//                             className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 shadow-xl rounded-md z-[999] max-h-96 overflow-y-auto"
//                             onMouseEnter={handleProceduresMouseEnter}
//                             onMouseLeave={handleProceduresMouseLeave}
//                             style={{ fontFamily: 'Muli, sans-serif' }}
//                           >
//                             <div className="py-2">
//                               {proceduresItems.map((procedure, procedureIndex) => (
//                                 <Link
//                                   key={`procedure-${procedureIndex}`}
//                                   to={procedure.path}
//                                   className={`block px-4 py-3 text-sm transition-colors border-b border-gray-100 last:border-b-0 text-gray-700 hover:bg-blue-600 hover:text-white font-medium ${location.pathname === procedure.path ? 'bg-blue-600 text-white' : ''
//                                     }`}
//                                   style={{ fontFamily: 'Muli, sans-serif' }}
//                                   onClick={closeAllDropdowns}
//                                 >
//                                   {procedure.name}
//                                 </Link>
//                               ))}
//                             </div>
//                           </div>
//                         )}

//                         {/* Gallery Dropdown */}
//                         {item.name === 'GALLERY' && isGalleryOpen && (
//                           <div
//                             className="absolute top-full left-0 mt-1 w-60 bg-white border border-gray-200 shadow-xl rounded-md z-[999]"
//                             onMouseEnter={handleGalleryMouseEnter}
//                             onMouseLeave={handleGalleryMouseLeave}
//                             style={{ fontFamily: 'Muli, sans-serif' }}
//                           >
//                             <div className="py-2">
//                               {galleryItems.map((gallery, galleryIndex) => (
//                                 <Link
//                                   key={`gallery-${galleryIndex}`}
//                                   to={gallery.path}
//                                   className={`block px-4 py-3 text-sm transition-colors border-b border-gray-100 last:border-b-0 text-gray-700 hover:bg-blue-600 hover:text-white font-medium ${location.pathname === gallery.path ? 'bg-blue-600 text-white' : ''
//                                     }`}
//                                   style={{ fontFamily: 'Muli, sans-serif' }}
//                                   onClick={closeAllDropdowns}
//                                 >
//                                   {gallery.name}
//                                 </Link>
//                               ))}
//                             </div>
//                           </div>
//                         )}
//                       </div>
//                     ) : (
//                       <Link
//                         to={item.path}
//                         className={`text-gray-700 hover:text-blue-600 font-medium transition duration-300 py-2 ${location.pathname === item.path ? 'text-blue-600 border-b-2 border-blue-600' : ''
//                           }`}
//                         style={{ fontFamily: 'Muli, sans-serif' }}
//                         onClick={closeAllDropdowns}
//                       >
//                         {item.name}
//                       </Link>
//                     )}
//                   </div>
//                 ))}
//               </div>

//               {/* Mobile Menu Button */}
//               <button
//                 className="lg:hidden ml-auto"
//                 style={{ color: '#4169E1' }}
//                 onClick={() => {
//                   setIsMenuOpen(!isMenuOpen);
//                   // Close all mobile dropdowns when toggling main menu
//                   if (!isMenuOpen) {
//                     closeAllMobileDropdowns();
//                   }
//                 }}
//               >
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                 </svg>
//               </button>
//             </div>
//           </div>

//           {/* Mobile Navigation */}
//           {isMenuOpen && (
//             <div className="lg:hidden bg-white border-t shadow-lg" style={{ fontFamily: 'Muli, sans-serif' }}>
//               <div className="py-2">
//                 {navItems.map((item, mobileIndex) => (
//                   <div key={`mobile-${item.name}-${mobileIndex}`}>
//                     {item.hasDropdown ? (
//                       <div>
//                         <button
//                           className="w-full text-left py-3 px-4 text-gray-700 hover:text-blue-600 flex items-center justify-between font-medium"
//                           style={{ fontFamily: 'Muli, sans-serif' }}
//                           onClick={() => handleMobileDropdownToggle(item.name)}
//                         >
//                           {item.name}
//                           <svg
//                             className={`w-4 h-4 transform transition-transform duration-200 ${(item.name === 'SERVICES' && mobileServicesOpen) ||
//                               (item.name === 'PROCEDURE' && mobileProceduresOpen) ||
//                               (item.name === 'GALLERY' && mobileGalleryOpen)
//                               ? 'rotate-180' : ''
//                               }`}
//                             fill="none"
//                             stroke="currentColor"
//                             viewBox="0 0 24 24"
//                           >
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                           </svg>
//                         </button>

//                         {/* Mobile Services Dropdown */}
//                         {item.name === 'SERVICES' && mobileServicesOpen && (
//                           <div className="bg-gray-50 max-h-64 overflow-y-auto border-t border-gray-200">
//                             {servicesItems.map((service, serviceMobileIndex) => (
//                               <Link
//                                 key={`mobile-service-${serviceMobileIndex}`}
//                                 to={service.path}
//                                 className={`block py-3 px-8 text-sm border-b border-gray-200 last:border-b-0 transition-colors text-gray-700 hover:text-blue-600 hover:bg-gray-100 font-medium ${location.pathname === service.path ? 'text-blue-600 bg-blue-50' : ''
//                                   }`}
//                                 style={{ fontFamily: 'Muli, sans-serif' }}
//                                 onClick={() => {
//                                   setIsMenuOpen(false);
//                                   closeAllMobileDropdowns();
//                                 }}
//                               >
//                                 {service.name}
//                               </Link>
//                             ))}
//                           </div>
//                         )}

//                         {/* Mobile Procedures Dropdown */}
//                         {item.name === 'PROCEDURE' && mobileProceduresOpen && (
//                           <div className="bg-gray-50 max-h-64 overflow-y-auto border-t border-gray-200">
//                             {proceduresItems.map((procedure, procedureMobileIndex) => (
//                               <Link
//                                 key={`mobile-procedure-${procedureMobileIndex}`}
//                                 to={procedure.path}
//                                 className={`block py-3 px-8 text-sm border-b border-gray-200 last:border-b-0 transition-colors text-gray-700 hover:text-blue-600 hover:bg-gray-100 font-medium ${location.pathname === procedure.path ? 'text-blue-600 bg-blue-50' : ''
//                                   }`}
//                                 style={{ fontFamily: 'Muli, sans-serif' }}
//                                 onClick={() => {
//                                   setIsMenuOpen(false);
//                                   closeAllMobileDropdowns();
//                                 }}
//                               >
//                                 {procedure.name}
//                               </Link>
//                             ))}
//                           </div>
//                         )}

//                         {/* Mobile Gallery Dropdown */}
//                         {item.name === 'GALLERY' && mobileGalleryOpen && (
//                           <div className="bg-gray-50 border-t border-gray-200">
//                             {galleryItems.map((gallery, galleryMobileIndex) => (
//                               <Link
//                                 key={`mobile-gallery-${galleryMobileIndex}`}
//                                 to={gallery.path}
//                                 className={`block py-3 px-8 text-sm border-b border-gray-200 last:border-b-0 transition-colors text-gray-700 hover:text-blue-600 hover:bg-gray-100 font-medium ${location.pathname === gallery.path ? 'text-blue-600 bg-blue-50' : ''
//                                   }`}
//                                 style={{ fontFamily: 'Muli, sans-serif' }}
//                                 onClick={() => {
//                                   setIsMenuOpen(false);
//                                   closeAllMobileDropdowns();
//                                 }}
//                               >
//                                 {gallery.name}
//                               </Link>
//                             ))}
//                           </div>
//                         )}
//                       </div>
//                     ) : (
//                       <Link
//                         to={item.path}
//                         className={`block py-3 px-4 text-gray-700 hover:text-blue-600 border-b border-gray-200 last:border-b-0 transition-colors font-medium ${location.pathname === item.path ? 'text-blue-600 bg-blue-50' : ''
//                           }`}
//                         style={{ fontFamily: 'Muli, sans-serif' }}
//                         onClick={() => {
//                           setIsMenuOpen(false);
//                           closeAllMobileDropdowns();
//                         }}
//                       >
//                         {item.name}
//                       </Link>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </nav>
//       </header>

//       {/* Use your existing modal component */}
//       <BookAppointmentModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//       />
//     </>
//   );
// };

// export default Header;


import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion'

import { BookAppointmentModal } from './FloatingContact';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isProceduresOpen, setIsProceduresOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Mobile-specific states
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileProceduresOpen, setMobileProceduresOpen] = useState(false);
  const [mobileGalleryOpen, setMobileGalleryOpen] = useState(false);
  
  const dropdownRef = useRef(null);
  const proceduresDropdownRef = useRef(null);
  const galleryDropdownRef = useRef(null);
  const timeoutRef = useRef(null);
  const proceduresTimeoutRef = useRef(null);
  const galleryTimeoutRef = useRef(null);
  const location = useLocation();

  const navItems = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'SERVICES', path: '/services', hasDropdown: true },
    { name: 'PROCEDURE', path: '/procedures', hasDropdown: true, preventNavigation: true },
    { name: 'GALLERY', path: '/gallery', hasDropdown: true, preventNavigation: true },
    { name: 'BLOG', path: '/blog' },
    { name: 'INSURANCE', path: '/insurance' },
    { name: 'CONTACT', path: '/contact' }
  ];

  const servicesItems = [
    { name: 'LASIK', path: '/services/lasik' },
    { name: 'CATARACT CLINIC', path: '/services/cataract-clinic' },
    { name: 'CORNEA CLINIC', path: '/services/cornea-dsaek' },
    { name: 'ICL', path: '/services/icl' },
    { name: 'SQUINT AND PAEDIATRIC', path: '/services/squint-and-paediatric' },
    { name: 'GLAUCOMA CLINIC', path: '/services/glaucoma-clinic' },
    { name: 'RETINA CLINIC', path: '/services/retina-clinic' },
    { name: 'KERATOCONUS CLINIC', path: '/services/keratoconus-clinic' },
    { name: 'OCULOPLASTY CLINIC', path: '/services/oculoplastic-clinic' },
  ];

  const proceduresItems = [
    { name: 'PENTACAM HR', path: '/procedures/pentacam-hr' },
    { name: 'OPD SCAN - III', path: '/procedures/opd-scan-iii' },
    { name: 'IOL MASTER', path: '/procedures/iol-master' },
    { name: 'VERION (IMAGE GUIDED CATARACT SURGERY)', path: '/procedures/verion' },
    { name: 'YAG LASER', path: '/procedures/yag-laser' },
    { name: 'FUNDUS FLUROSCEIN ANGIOGRAPHY', path: '/procedures/fundus-fluroscein-angiography' },
    { name: 'RETINAL LASER', path: '/procedures/retinal-laser' },
    { name: 'ANTERION', path: '/procedures/anterion' },
    { name: 'VISUAL FIELD ANALYSIS', path: '/procedures/visual-field-analysis' },
    { name: 'CORVIS-ST', path: '/procedures/corvis-st' },
    { name: 'ME-CHECK / SBM (DRY EYES)', path: '/procedures/me-check-sbm' },
    { name: 'OCT', path: '/procedures/oct' },
  ];

  const galleryItems = [
    { name: 'HOSPITAL GALLERY', path: '/gallery/hospital' },
    { name: 'LATEST EQUIPMENTS', path: '/gallery/equipments' },
    { name: 'OPTICS', path: '/gallery/optics' },
  ];

  // Close all dropdowns function
  const closeAllDropdowns = () => {
    setIsServicesOpen(false);
    setIsProceduresOpen(false);
    setIsGalleryOpen(false);
  };

  // Close all mobile dropdowns
  const closeAllMobileDropdowns = () => {
    setMobileServicesOpen(false);
    setMobileProceduresOpen(false);
    setMobileGalleryOpen(false);
  };

  // Handle services dropdown
  const handleServicesMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    clearTimeout(proceduresTimeoutRef.current);
    clearTimeout(galleryTimeoutRef.current);
    setIsServicesOpen(true);
    setIsProceduresOpen(false);
    setIsGalleryOpen(false);
  };

  const handleServicesMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsServicesOpen(false);
    }, 200);
  };

  // Handle procedures dropdown
  const handleProceduresMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    clearTimeout(proceduresTimeoutRef.current);
    clearTimeout(galleryTimeoutRef.current);
    setIsProceduresOpen(true);
    setIsServicesOpen(false);
    setIsGalleryOpen(false);
  };

  const handleProceduresMouseLeave = () => {
    proceduresTimeoutRef.current = setTimeout(() => {
      setIsProceduresOpen(false);
    }, 200);
  };

  // Handle gallery dropdown
  const handleGalleryMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    clearTimeout(proceduresTimeoutRef.current);
    clearTimeout(galleryTimeoutRef.current);
    setIsGalleryOpen(true);
    setIsServicesOpen(false);
    setIsProceduresOpen(false);
  };

  const handleGalleryMouseLeave = () => {
    galleryTimeoutRef.current = setTimeout(() => {
      setIsGalleryOpen(false);
    }, 200);
  };

  // Handle mobile dropdown toggles
  const handleMobileDropdownToggle = (dropdownType) => {
    if (dropdownType === 'SERVICES') {
      setMobileServicesOpen(!mobileServicesOpen);
      setMobileProceduresOpen(false);
      setMobileGalleryOpen(false);
    } else if (dropdownType === 'PROCEDURE') {
      setMobileProceduresOpen(!mobileProceduresOpen);
      setMobileServicesOpen(false);
      setMobileGalleryOpen(false);
    } else if (dropdownType === 'GALLERY') {
      setMobileGalleryOpen(!mobileGalleryOpen);
      setMobileServicesOpen(false);
      setMobileProceduresOpen(false);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsServicesOpen(false);
      }
      if (proceduresDropdownRef.current && !proceduresDropdownRef.current.contains(event.target)) {
        setIsProceduresOpen(false);
      }
      if (galleryDropdownRef.current && !galleryDropdownRef.current.contains(event.target)) {
        setIsGalleryOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      clearTimeout(timeoutRef.current);
      clearTimeout(proceduresTimeoutRef.current);
      clearTimeout(galleryTimeoutRef.current);
    };
  }, []);

  // Close mobile menu and dropdowns when route changes
  useEffect(() => {
    setIsMenuOpen(false);
    closeAllMobileDropdowns();
  }, [location.pathname]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        {/* Top Contact Bar - HIDDEN ON MOBILE/TABLET, VISIBLE ON DESKTOP */}
        <div className="text-white py-2 hidden lg:block" style={{ backgroundColor: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
          <div className="container mx-auto px-4 flex flex-wrap justify-between items-center text-sm">
            <div className="flex items-center space-x-6">
              <span className="flex items-center">📞 +91-9833976577</span>
              <span className="flex items-center">✉️ bhalanetraeyehospital@gmail.com</span>
            </div>
            <button
              className="bg-white px-3 py-1 rounded font-semibold hover:bg-gray-100 transition duration-300"
              style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}
              onClick={() => setIsModalOpen(true)}
            >
              Book An Eye Test
            </button>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="bg-white shadow-md" style={{ fontFamily: 'Muli, sans-serif' }}>
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center">

              {/* Logo */}
              <Link to="/" className="flex flex-col items-center mr-12 cursor-pointer ml-12">
                {/* Logo Image */}
                <motion.img
                  src="/images/logo.png"
                  alt="Bhalanetra Eye Hospital"
                  className="h-24 w-26"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 150, damping: 12 }}
                />
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center space-x-8 flex-1 justify-end">
                {navItems.map((item, index) => (
                  <div key={`${item.name}-${index}`} className="relative">
                    {item.hasDropdown ? (
                      <div
                        ref={
                          item.name === 'SERVICES' ? dropdownRef :
                            item.name === 'PROCEDURE' ? proceduresDropdownRef :
                              item.name === 'GALLERY' ? galleryDropdownRef : null
                        }
                        className="relative"
                        onMouseEnter={
                          item.name === 'SERVICES' ? handleServicesMouseEnter :
                            item.name === 'PROCEDURE' ? handleProceduresMouseEnter :
                              item.name === 'GALLERY' ? handleGalleryMouseEnter : undefined
                        }
                        onMouseLeave={
                          item.name === 'SERVICES' ? handleServicesMouseLeave :
                            item.name === 'PROCEDURE' ? handleProceduresMouseLeave :
                              item.name === 'GALLERY' ? handleGalleryMouseLeave : undefined
                        }
                      >
                        {item.preventNavigation ? (
                          <span
                            className={`text-gray-700 hover:text-blue-600 font-medium transition duration-300 flex items-center py-2 cursor-pointer ${(location.pathname.startsWith('/procedures') && item.name === 'PROCEDURE') ||
                              (location.pathname.startsWith('/gallery') && item.name === 'GALLERY')
                              ? 'text-blue-600 border-b-2 border-blue-600' : ''
                              }`}
                            style={{ fontFamily: 'Muli, sans-serif' }}
                          >
                            {item.name}
                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </span>
                        ) : (
                          <Link
                            to={item.path}
                            className={`text-gray-700 hover:text-blue-600 font-medium transition duration-300 flex items-center py-2 ${location.pathname.startsWith('/services') && item.name === 'SERVICES'
                              ? 'text-blue-600 border-b-2 border-blue-600' : ''
                              }`}
                            style={{ fontFamily: 'Muli, sans-serif' }}
                            onClick={closeAllDropdowns}
                          >
                            {item.name}
                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </Link>
                        )}

                        {/* Services Dropdown */}
                        {item.name === 'SERVICES' && isServicesOpen && (
                          <div
                            className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 shadow-xl rounded-md z-[999] max-h-96 overflow-y-auto"
                            onMouseEnter={handleServicesMouseEnter}
                            onMouseLeave={handleServicesMouseLeave}
                            style={{ fontFamily: 'Muli, sans-serif' }}
                          >
                            <div className="py-2">
                              {servicesItems.map((service, serviceIndex) => (
                                <Link
                                  key={`service-${serviceIndex}`}
                                  to={service.path}
                                  className={`block px-4 py-3 text-sm transition-colors border-b border-gray-100 last:border-b-0 text-gray-700 hover:bg-blue-600 hover:text-white font-medium ${location.pathname === service.path ? 'bg-blue-600 text-white' : ''
                                    }`}
                                  style={{ fontFamily: 'Muli, sans-serif' }}
                                  onClick={closeAllDropdowns}
                                >
                                  {service.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Procedures Dropdown */}
                        {item.name === 'PROCEDURE' && isProceduresOpen && (
                          <div
                            className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 shadow-xl rounded-md z-[999] max-h-96 overflow-y-auto"
                            onMouseEnter={handleProceduresMouseEnter}
                            onMouseLeave={handleProceduresMouseLeave}
                            style={{ fontFamily: 'Muli, sans-serif' }}
                          >
                            <div className="py-2">
                              {proceduresItems.map((procedure, procedureIndex) => (
                                <Link
                                  key={`procedure-${procedureIndex}`}
                                  to={procedure.path}
                                  className={`block px-4 py-3 text-sm transition-colors border-b border-gray-100 last:border-b-0 text-gray-700 hover:bg-blue-600 hover:text-white font-medium ${location.pathname === procedure.path ? 'bg-blue-600 text-white' : ''
                                    }`}
                                  style={{ fontFamily: 'Muli, sans-serif' }}
                                  onClick={closeAllDropdowns}
                                >
                                  {procedure.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Gallery Dropdown */}
                        {item.name === 'GALLERY' && isGalleryOpen && (
                          <div
                            className="absolute top-full left-0 mt-1 w-60 bg-white border border-gray-200 shadow-xl rounded-md z-[999]"
                            onMouseEnter={handleGalleryMouseEnter}
                            onMouseLeave={handleGalleryMouseLeave}
                            style={{ fontFamily: 'Muli, sans-serif' }}
                          >
                            <div className="py-2">
                              {galleryItems.map((gallery, galleryIndex) => (
                                <Link
                                  key={`gallery-${galleryIndex}`}
                                  to={gallery.path}
                                  className={`block px-4 py-3 text-sm transition-colors border-b border-gray-100 last:border-b-0 text-gray-700 hover:bg-blue-600 hover:text-white font-medium ${location.pathname === gallery.path ? 'bg-blue-600 text-white' : ''
                                    }`}
                                  style={{ fontFamily: 'Muli, sans-serif' }}
                                  onClick={closeAllDropdowns}
                                >
                                  {gallery.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        to={item.path}
                        className={`text-gray-700 hover:text-blue-600 font-medium transition duration-300 py-2 ${location.pathname === item.path ? 'text-blue-600 border-b-2 border-blue-600' : ''
                          }`}
                        style={{ fontFamily: 'Muli, sans-serif' }}
                        onClick={closeAllDropdowns}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
              </div>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden ml-auto"
                style={{ color: '#4169E1' }}
                onClick={() => {
                  setIsMenuOpen(!isMenuOpen);
                  // Close all mobile dropdowns when toggling main menu
                  if (!isMenuOpen) {
                    closeAllMobileDropdowns();
                  }
                }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden bg-white border-t shadow-lg" style={{ fontFamily: 'Muli, sans-serif' }}>
              <div className="py-2">
                {navItems.map((item, mobileIndex) => (
                  <div key={`mobile-${item.name}-${mobileIndex}`}>
                    {item.hasDropdown ? (
                      <div>
                        <button
                          className="w-full text-left py-3 px-4 text-gray-700 hover:text-blue-600 flex items-center justify-between font-medium"
                          style={{ fontFamily: 'Muli, sans-serif' }}
                          onClick={() => handleMobileDropdownToggle(item.name)}
                        >
                          {item.name}
                          <svg
                            className={`w-4 h-4 transform transition-transform duration-200 ${(item.name === 'SERVICES' && mobileServicesOpen) ||
                              (item.name === 'PROCEDURE' && mobileProceduresOpen) ||
                              (item.name === 'GALLERY' && mobileGalleryOpen)
                              ? 'rotate-180' : ''
                              }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>

                        {/* Mobile Services Dropdown */}
                        {item.name === 'SERVICES' && mobileServicesOpen && (
                          <div className="bg-gray-50 max-h-64 overflow-y-auto border-t border-gray-200">
                            {servicesItems.map((service, serviceMobileIndex) => (
                              <Link
                                key={`mobile-service-${serviceMobileIndex}`}
                                to={service.path}
                                className={`block py-3 px-8 text-sm border-b border-gray-200 last:border-b-0 transition-colors text-gray-700 hover:text-blue-600 hover:bg-gray-100 font-medium ${location.pathname === service.path ? 'text-blue-600 bg-blue-50' : ''
                                  }`}
                                style={{ fontFamily: 'Muli, sans-serif' }}
                                onClick={() => {
                                  setIsMenuOpen(false);
                                  closeAllMobileDropdowns();
                                }}
                              >
                                {service.name}
                              </Link>
                            ))}
                          </div>
                        )}

                        {/* Mobile Procedures Dropdown */}
                        {item.name === 'PROCEDURE' && mobileProceduresOpen && (
                          <div className="bg-gray-50 max-h-64 overflow-y-auto border-t border-gray-200">
                            {proceduresItems.map((procedure, procedureMobileIndex) => (
                              <Link
                                key={`mobile-procedure-${procedureMobileIndex}`}
                                to={procedure.path}
                                className={`block py-3 px-8 text-sm border-b border-gray-200 last:border-b-0 transition-colors text-gray-700 hover:text-blue-600 hover:bg-gray-100 font-medium ${location.pathname === procedure.path ? 'text-blue-600 bg-blue-50' : ''
                                  }`}
                                style={{ fontFamily: 'Muli, sans-serif' }}
                                onClick={() => {
                                  setIsMenuOpen(false);
                                  closeAllMobileDropdowns();
                                }}
                              >
                                {procedure.name}
                              </Link>
                            ))}
                          </div>
                        )}

                        {/* Mobile Gallery Dropdown */}
                        {item.name === 'GALLERY' && mobileGalleryOpen && (
                          <div className="bg-gray-50 border-t border-gray-200">
                            {galleryItems.map((gallery, galleryMobileIndex) => (
                              <Link
                                key={`mobile-gallery-${galleryMobileIndex}`}
                                to={gallery.path}
                                className={`block py-3 px-8 text-sm border-b border-gray-200 last:border-b-0 transition-colors text-gray-700 hover:text-blue-600 hover:bg-gray-100 font-medium ${location.pathname === gallery.path ? 'text-blue-600 bg-blue-50' : ''
                                  }`}
                                style={{ fontFamily: 'Muli, sans-serif' }}
                                onClick={() => {
                                  setIsMenuOpen(false);
                                  closeAllMobileDropdowns();
                                }}
                              >
                                {gallery.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        to={item.path}
                        className={`block py-3 px-4 text-gray-700 hover:text-blue-600 border-b border-gray-200 last:border-b-0 transition-colors font-medium ${location.pathname === item.path ? 'text-blue-600 bg-blue-50' : ''
                          }`}
                        style={{ fontFamily: 'Muli, sans-serif' }}
                        onClick={() => {
                          setIsMenuOpen(false);
                          closeAllMobileDropdowns();
                        }}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Use your existing modal component */}
      <BookAppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default Header;