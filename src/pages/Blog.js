

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BlogPage = () => {
  const [selectedGalleryImage, setSelectedGalleryImage] = useState(null);
  const navigate = useNavigate();

  const blogPosts = [
    {
      id: 1,
      title: "Managing Digital Eye Strain in the Summer: Expert Tips",
      excerpt: "As the summer season heats up, many of us find ourselves spending more time in front of screens,  entertainment, or staying connected with loved ones. However, prolonged screen time can lead to digital eye strain, a common condition characterized by symptoms such as  eye fatigue, and headaches.",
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
    {
      id: 5,
      title: "SIGNS AND SYMPTOMS OF GLAUCOMA :KNOW THE SIGNS TO PROTECT YOUR VISION",
      excerpt: "Glaucoma can damage your vision before you realize anything is wrong. You may not feel pain or see obvious symptoms at first. But while your eyes seem fine, glaucoma can quietly damage the optic nerve and lead to permanent vision loss.",
      route: "/blog/glaucoma-signs"
    },
    {
      id: 6,
      title: "LASIK SURGERY AFTERCARE GUIDE: TIPS AND RECOVERY STEPS",
      excerpt: "LASIK is a truly life-changing procedure that offers freedom from glasses and contact lenses. However, successful results depend not just on the surgery itself, but also on how well you care for your eyes afterward.",
      route: "/blog/lasik-aftercare"

     
    }
  ];

  

  const insurancePlans = [
    {
      name: "CGHS (Central Government Health Scheme)",
      coverage: "Comprehensive eye care including surgeries",
      features: ["Cashless Treatment", "Pre-authorization Available", "All Procedures Covered", "No Age Limit"]
    },
    {
      name: "ESIC (Employee State Insurance)",
      coverage: "Complete eye treatment for insured employees",
      features: ["Direct Billing", "Family Coverage", "Emergency Services", "Specialist Consultations"]
    },
    {
      name: "Private Insurance Plans",
      coverage: "Major insurance companies accepted",
      features: ["TPA Tie-ups", "Quick Approvals", "Minimal Documentation", "Nationwide Coverage"]
    },
    {
      name: "Corporate Health Plans",
      coverage: "Customized packages for organizations",
      features: ["Volume Discounts", "On-site Screenings", "Executive Health Checks", "Preventive Care"]
    }
  ];

  const galleryImages = [
    {
      id: 1,
      title: "Advanced LASIK Suite",
      image: "/images/gallery10.jpeg",
      category: "Surgical Suite"
    },
    {
      id: 2,
      title: "Femto Laser Cataract Surgery",
      image: "/images/gallery8.jpeg",
      category: "Technology"
    },
    {
      id: 3,
      title: "Patient Consultation Room",
      image: "/images/gallery16.jpeg",
      category: "Facilities"
    },
    {
      id: 4,
      title: "Retinal Diagnostic Center",
      image: "/images/gallery17.jpeg",
      category: "Diagnostics"
    },
    {
      id: 5,
      title: "Pediatric Eye Care Unit",
      image: "/images/gallery11.jpeg",
      category: "Specialized Care"
    },
    {
      id: 6,
      title: "Recovery Lounge",
      image: "/images/gallery13.jpeg",
      category: "Patient Care"
    }
  ];

  const handleReadMore = (post) => {
    console.log('Button clicked for post:', post.title);
    console.log('Route:', post.route);
    if (post.route) {
      navigate(post.route);
    }
  };

  return (
    <div style={{ fontFamily: 'Muli, sans-serif' }}>
      {/* Hero Section */}
      <div 
        className="h-64 bg-cover bg-center bg-no-repeat relative"
        style={{ 
          backgroundImage: 'url(/images/blogs.jpg)',
          marginTop: '140px',
          backgroundSize: 'cover',
          backgroundPosition: 'center center'
        }}
      />

      {/* Blog Posts Section */}
      <section className="py-12 bg-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 
              className="text-4xl font-bold mb-2" 
              style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}
            >
              BLOG
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogPosts.map((post) => (
              <div 
                key={post.id} 
                className="bg-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="p-4 md:p-6"> 
                  <h3 
                    className="text-lg md:text-xl font-bold mb-3 leading-snug" 
                    style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}
                  >
                    {post.title}
                  </h3>

                  <p 
                    className="text-gray-700 mb-4 text-sm md:text-base leading-relaxed" 
                    style={{ fontFamily: 'Muli, sans-serif' }}
                  >
                    {post.excerpt}
                  </p>

                  <button 
                    className="inline-flex items-center font-bold text-white px-3 py-1.5 text-sm rounded-md hover:opacity-90 transition-colors" 
                    style={{ fontFamily: 'Muli, sans-serif', backgroundColor: '#4169E1' }}
                    onClick={() => handleReadMore(post)}
                  >
                    Read More
                    <span className="ml-2">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      

      {/* Gallery Section */}
      <section className="py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
              HOSPITAL GALLERY
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto" style={{ fontFamily: 'Muli, sans-serif' }}>
              Take a virtual tour of our state-of-the-art facilities, advanced surgical suites, and patient-friendly environment designed for optimal care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galleryImages.map((image) => (
              <div 
                key={image.id} 
                className="relative group cursor-pointer overflow-hidden rounded-lg hover:shadow-lg transition-all duration-300"
                onClick={() => setSelectedGalleryImage(image)}
              >
                <img 
                  src={image.image} 
                  alt={image.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                  <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>
                      {image.title}
                    </h3>
                    <span className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: '#4169E1' }}>
                      {image.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Modal */}
      {selectedGalleryImage && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-75" onClick={() => setSelectedGalleryImage(null)}>
          <div className="relative max-w-4xl mx-4">
            <img 
              src={selectedGalleryImage.image} 
              alt={selectedGalleryImage.title}
              className="w-full h-auto rounded-lg"
            />
            <button
              onClick={() => setSelectedGalleryImage(null)}
              className="absolute top-4 right-4 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="text-2xl font-bold mb-1" style={{ fontFamily: 'Muli, sans-serif' }}>
                {selectedGalleryImage.title}
              </h3>
              <span className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: '#4169E1' }}>
                {selectedGalleryImage.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogPage;