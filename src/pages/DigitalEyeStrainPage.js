import React from 'react';

const DigitalEyeStrainPage = () => {
  const handlePreviousPage = () => {
    // Navigate to previous blog post (when available)
    // window.location.href = '/blog/previous-article';
  };

  const handleNextPage = () => {
    // Navigate to next blog post
    window.location.href = '/blog/lasik-after-40';
  };

  return (
    <div>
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

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div style={{ fontFamily: 'Muli, sans-serif' }}>
            
            <h1 className="text-4xl font-bold mb-8 text-center" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
              Managing Digital Eye Strain in the Summer: Expert Tips
            </h1>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              
              <p>
                As the summer season heats up, many of us find ourselves spending more time in front of screens, whether for work, entertainment, or staying connected with loved ones. However, prolonged screen time can lead to digital eye strain, a common condition characterized by symptoms such as dryness, eye fatigue, and headaches. At Bhalanetra Eye hospital, recognized as one of the best eye hospitals in Mumbai, we understand the impact of digital eye strain on eye health, especially during the summer months. Here are some expert tips to help you manage digital eye strain and enjoy screen time without discomfort.
              </p>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  1. Take Regular Breaks:
                </h2>
                <p>
                  One of the most effective ways to reduce digital eye strain is to take regular breaks from screens. Follow the 20-20-20 rule: every 20 minutes, take a 20-second break, and look at something 20 feet away. This allows your eyes to relax and refocus, reducing strain and fatigue.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  2. Adjust Screen Settings:
                </h2>
                <p>
                  Optimize your screen settings to reduce eye strain. Adjust the brightness, contrast, and font size to ensure comfortable viewing. Consider using blue light filters or installing apps that adjust the color temperature of your screen to minimize exposure to harmful blue light, which can contribute to eye fatigue.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  3. Position Your Screen Properly:
                </h2>
                <p>
                  Position your screen at eye level and maintain a comfortable viewing distance of about arm's length away. Avoid glare by positioning your screen away from windows or using anti-glare filters. Additionally, ensure proper lighting in the room to reduce contrast between the screen and its surroundings.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  4. Practice Blinking Exercises:
                </h2>
                <p>
                  Blinking helps lubricate the eyes and prevent dryness, which is common during prolonged screen time. Make a conscious effort to blink regularly while using screens or try blinking exercises to keep your eyes moist and comfortable.
                </p>
              </div>

              {/* Image insertion between sections */}
              <div className="my-8 text-center">
                <img 
                  src="/images/artificial-tears.jpg" 
                  alt="Artificial tears for digital eye strain relief"
                  className="mx-auto rounded-lg shadow-md max-w-full h-auto"
                  style={{ maxWidth: '500px' }}
                />
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  5. Use Artificial Tears:
                </h2>
                <p>
                  If you experience dryness or irritation, consider using lubricating eye drops or artificial tears to provide relief. Choose preservative-free drops and use them as needed to keep your eyes hydrated and comfortable throughout the day.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  6. Schedule Regular Eye Exams:
                </h2>
                <p>
                  Regular eye exams are essential for detecting any underlying vision problems or eye conditions that may contribute to digital eye strain. Visit Bhalanetra Eye hospital for comprehensive eye exams and personalized care tailored to your needs. Our experienced eye care professionals will assess your eye health and provide recommendations for managing digital eye strain.
                </p>
              </div>

              <div className="mt-8">
                <p className="mb-4">
                  By following these expert tips, you can minimize digital eye strain and enjoy screen time without discomfort, even during the summer months. Trust Bhalanetra Eye hospital, the best eye hospital in Mumbai, for expert care and guidance on maintaining healthy eyes in the digital age.
                </p>
                <p className="font-semibold" style={{ color: '#4169E1' }}>
                  Stay comfortable, stay focused, and keep your eyes happy and healthy this summer!
                </p>
              </div>

              {/* Navigation */}
              <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-300">
                <span className="text-gray-500" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Previous Post Coming Soon
                </span>
                
                <button 
                  onClick={handleNextPage}
                  className="flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors"
                  style={{ fontFamily: 'Muli, sans-serif' }}
                >
                  Next Post
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DigitalEyeStrainPage;