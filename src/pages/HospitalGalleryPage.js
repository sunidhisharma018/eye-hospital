// import React, { useState } from 'react';

// const HospitalGalleryPage = () => {
//   const [selectedImage, setSelectedImage] = useState(null);

//   // Hospital gallery images from Unsplash
//   const galleryImages = [
//     {
//       id: 1,
//       src: "/images/gallery1.jpeg",
      
//     },
//     {
//       id: 2,
//       src: "/images/gallery2.jpeg",
      
//     },
//     {
//       id: 3,
//       src: "/images/gallery3.jpeg",
      
//     },
//     {
//       id: 4,
//       src: "/images/gallery4.jpeg",
      
//     },
//     {
//       id: 5,
//       src: "/images/gallery5.jpeg",
     
//     },
//     {
//       id: 6,
//       src: "/images/gallery6.jpeg",
   
//     },
//     {
//       id: 7,
//       src: "/images/gallery7.jpeg",
      
//     },
//     {
//       id: 8,
//       src: "/images/gallery8.jpeg",
      
//     },
//     {
//       id: 9,
//       src: "/images/gallery9.jpeg",
      
//     },
//     {
//       id: 10,
//       src: "/images/gallery10.jpeg",
      
//     },
//     {
//       id: 11,
//       src: "/images/gallery11.jpeg",
     
//     },
//     {
//       id: 12,
//       src: "/images/gallery12.jpeg",
     
//     },
//      {
//       id: 13,
//       src: "/images/gallery13.jpeg",
     
//     },
//      {
//       id: 14,
//       src: "/images/gallery14.jpeg",
     
//     },
//      {
//       id: 15,
//       src: "/images/gallery15.jpeg",
     
//     },
//      {
//       id: 16,
//       src: "/images/gallery16.jpeg",
     
//     },
//      {
//       id: 17,
//       src: "/images/gallery17.jpeg",
     
//     },
//      {
//       id: 18,
//       src: "/images/gallery18.jpeg",
     
//     }
//   ];

//   const openModal = (image) => {
//     setSelectedImage(image);
//   };

//   const closeModal = () => {
//     setSelectedImage(null);
//   };

//   const nextImage = () => {
//     const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
//     const nextIndex = (currentIndex + 1) % galleryImages.length;
//     setSelectedImage(galleryImages[nextIndex]);
//   };

//   const prevImage = () => {
//     const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
//     const prevIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
//     setSelectedImage(galleryImages[prevIndex]);
//   };

//   return (
//     <div style={{ backgroundColor: '#e5e7eb', minHeight: '100vh' }}>
//       {/* Hero Section */}
//       <div 
//         className="h-64 bg-cover bg-center bg-no-repeat relative"
//         style={{ 
//           backgroundImage: 'url(/images/gallery.jpg)',
//           marginTop: '140px',
//           backgroundSize: 'cover',
//           backgroundPosition: 'center center'
//         }}
//       >
      
//       </div>

//       {/* Main Content */}
//       <section className="py-16">
//         <div className="max-w-7xl mx-auto px-6">
          
//           {/* Page Header */}
//           <div className="text-center mb-12">
//             <h2 className="text-4xl font-bold mb-6" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
//               Explore Our State-of-the-Art Facility
//             </h2>
//             <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//               Take a virtual tour of Bhalanetra Eye hospital and discover our modern infrastructure, 
//               advanced medical equipment, and comfortable patient care facilities.
//             </p>
//           </div>

//           {/* Gallery Grid - Clean 3 column layout */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {galleryImages.map((image) => (
//               <div 
//                 key={image.id}
//                 className="bg-white rounded-xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
//                 style={{ 
//                   boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
//                   border: '1px solid rgba(255, 255, 255, 0.2)'
//                 }}
//                 onClick={() => openModal(image)}
//               >
//                 <div className="relative overflow-hidden">
//                   <img
//                     src={image.src}
//                     alt=""
//                     className="w-full h-72 object-cover transition-transform duration-300 hover:scale-110"
//                     onError={(e) => {
//                       e.target.src = 'https://via.placeholder.com/400x300/4169E1/white?text=Hospital+Image';
//                     }}
//                   />
//                   <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
//                     <svg className="w-12 h-12 text-white opacity-0 hover:opacity-100 transition-opacity duration-300" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zm10-4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1zm0 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* Modal for Image Preview */}
//       {selectedImage && (
//         <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
//           <div className="relative max-w-4xl max-h-full">
//             {/* Close Button */}
//             <button
//               onClick={closeModal}
//               className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
//             >
//               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>

//             {/* Previous Button */}
//             <button
//               onClick={prevImage}
//               className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300"
//             >
//               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//               </svg>
//             </button>

//             {/* Next Button */}
//             <button
//               onClick={nextImage}
//               className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300"
//             >
//               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//               </svg>
//             </button>

//             {/* Image */}
//             <img
//               src={selectedImage.src}
//               alt=""
//               className="max-w-full max-h-full object-contain"
//               onError={(e) => {
//                 e.target.src = 'https://via.placeholder.com/800x600/4169E1/white?text=Hospital+Image';
//               }}
//             />
//           </div>
//         </div>
//       )}

//       {/* Call to Action Section */}
     
//     </div>
//   );
// };

// export default HospitalGalleryPage;


import React, { useState } from 'react';

const HospitalGalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  // Hospital gallery images from Unsplash
  const galleryImages = [
    {
      id: 1,
      src: "/images/gallery1.jpeg",
      
    },
    {
      id: 2,
      src: "/images/gallery17.jpeg",
      
    },
    {
      id: 3,
      src: "/images/gallery3.jpeg",
      
    },
    {
      id: 4,
      src: "/images/gallery10.jpeg",
      
    },
    {
      id: 5,
      src: "/images/gallery5.jpeg",
     
    },
    {
      id: 6,
      src: "/images/gallery6.jpeg",
   
    },
    {
      id: 7,
      src: "/images/gallery7.jpeg",
      
    },
    {
      id: 8,
      src: "/images/gallery8.jpeg",
      
    },
    {
      id: 9,
      src: "/images/gallery9.jpeg",
      
    },
    {
      id: 10,
      src: "/images/gallery4.jpeg",
      
    },
    {
      id: 11,
      src: "/images/gallery11.jpeg",
     
    },
    {
      id: 12,
      src: "/images/gallery12.jpeg",
     
    },
     {
      id: 13,
      src: "/images/gallery13.jpeg",
     
    },
     {
      id: 14,
      src: "/images/gallery14.jpeg",
     
    },
     {
      id: 15,
      src: "/images/gallery15.jpeg",
     
    },
     {
      id: 16,
      src: "/images/gallery16.jpeg",
     
    },
     {
      id: 17,
      src: "/images/gallery2.jpeg",
     
    },
     {
      id: 18,
      src: "/images/gallery18.jpeg",
     
    }
  ];

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % galleryImages.length;
    setSelectedImage(galleryImages[nextIndex]);
  };

  const prevImage = () => {
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
    const prevIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    setSelectedImage(galleryImages[prevIndex]);
  };

  // Handle keyboard navigation
  React.useEffect(() => {
    const handleKeyPress = (e) => {
      if (!selectedImage) return;
      
      if (e.key === 'Escape') {
        closeModal();
      } else if (e.key === 'ArrowLeft') {
        prevImage();
      } else if (e.key === 'ArrowRight') {
        nextImage();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedImage]);

  return (
    <div style={{ backgroundColor: '#e5e7eb', minHeight: '100vh' }}>
      {/* Hero Section */}
      <div 
        className="h-64 bg-cover bg-center bg-no-repeat relative"
        style={{ 
          backgroundImage: 'url(/images/gallery.jpg)',
          marginTop: '140px',
          backgroundSize: 'cover',
          backgroundPosition: 'center center'
        }}
      >
      
      </div>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Page Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
              Explore Our State-of-the-Art Facility
            </h2>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
              Take a virtual tour of Bhalanetra Eye hospital and discover our modern infrastructure, 
              advanced medical equipment, and comfortable patient care facilities.
            </p>
          </div>

          {/* Gallery Grid - Fixed aspect ratio layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image) => (
              <div 
                key={image.id}
                className="relative rounded-xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl group"
                style={{ 
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
                  aspectRatio: '4/3' // Fixed aspect ratio to eliminate white space
                }}
                onClick={() => openModal(image)}
              >
                <img
                  src={image.src}
                  alt="Hospital facility"
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                  style={{ 
                    objectPosition: 'center center' // Center the image content
                  }}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300/4169E1/white?text=Hospital+Image';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 transform scale-0 group-hover:scale-100 transition-transform duration-300">
                    <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Enhanced Modal for Image Preview */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
          {/* Backdrop overlay */}
          <div 
            className="absolute inset-0 cursor-pointer"
            onClick={closeModal}
          />
          
          <div className="relative max-w-6xl max-h-full flex items-center justify-center">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-20 text-white hover:text-red-400 bg-black/50 hover:bg-black/70 rounded-full p-2 transition-all duration-200"
              title="Close (Esc)"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Previous Button */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 text-white hover:text-blue-400 bg-black/50 hover:bg-black/70 rounded-full p-3 transition-all duration-200"
              title="Previous (←)"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Next Button */}
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 text-white hover:text-blue-400 bg-black/50 hover:bg-black/70 rounded-full p-3 transition-all duration-200"
              title="Next (→)"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Image Container */}
            <div className="relative max-w-full max-h-full flex items-center justify-center">
              <img
                src={selectedImage.src}
                alt="Hospital facility - enlarged view"
                className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                style={{
                  filter: 'drop-shadow(0 25px 25px rgba(0, 0, 0, 0.5))'
                }}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800x600/4169E1/white?text=Hospital+Image';
                }}
              />
              
              {/* Image counter */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
                {galleryImages.findIndex(img => img.id === selectedImage.id) + 1} of {galleryImages.length}
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="absolute bottom-6 left-6 text-white/70 text-sm hidden sm:block">
            Use arrow keys to navigate • ESC to close
          </div>
        </div>
      )}

      {/* Call to Action Section */}
     
    </div>
  );
};

export default HospitalGalleryPage;