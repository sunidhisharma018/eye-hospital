import React from 'react';

const LasikAftercarePage = () => {
  const handlePreviousPage = () => {
    // Navigate to previous blog post
    window.location.href = '/blog/glaucoma-signs';
  };

  const handleNextPage = () => {
    // Navigate to next blog post when available
    // window.location.href = '/blog/next-article';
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
              LASIK Surgery Aftercare Guide: Tips and Recovery Steps
            </h1>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              
              <p>
                LASIK is a life-changing procedure that offers freedom from glasses and contact lenses. However, successful results depend not just on the surgery itself, but on how well you care for your eyes afterward.
              </p>

              <p>
                A recent study shows that over 80% of LASIK patients experience noticeably sharper vision within 24 hours but only those who follow proper aftercare retain those results for years to come.
              </p>

              <p>
                India's demand for LASIK is rising quickly, and Mumbai is emerging as a leading hub for cutting-edge procedures. Many patients now prefer flapless LASIK in Mumbai, a safer, more precise technique that skips the traditional corneal flap, allowing for quicker healing and less discomfort.
              </p>

              <p>
                This LASIK Surgery Aftercare Guide will walk you through everything you need to know whether you've just had the procedure or are planning to get LASIK eye surgery in Mumbai soon.
              </p>

              {/* Image insertion */}
              <div className="my-8 text-center">
                <img 
                  src="https://keniaeyehospital.com/images/map.jpg" 
                  alt="LASIK aftercare and recovery guide"
                  className="mx-auto rounded-lg shadow-md max-w-full h-auto"
                  style={{ maxWidth: '500px' }}
                />
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  LASIK Surgery Aftercare Guide and Recovery Steps
                </h2>
                <p className="mb-4">
                  Follow these LASIK Surgery Aftercare Tips to take control of your recovery, protect your eyes, and get the best results from your LASIK surgery.
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Immediately After Surgery
                    </h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li><strong>Rest Your Eyes:</strong> Go home and rest. Keep your eyes closed as much as possible for the first few hours.</li>
                      <li><strong>Avoid Rubbing Your Eyes:</strong> Rubbing can dislodge the corneal flap created during surgery.</li>
                      <li><strong>Wear Protective Eyewear:</strong> Use the eye shields or goggles provided, especially while sleeping, to avoid accidental eye contact.</li>
                      <li><strong>Use Prescribed Eye Drops:</strong> Follow the doctor's instructions for antibiotic and anti-inflammatory drops to prevent infection and inflammation.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Within First 24–48 Hours
                    </h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li><strong>Mild Discomfort Is Normal:</strong> Expect dryness, light sensitivity, glare, or a gritty sensation. These should improve within a couple of days.</li>
                      <li><strong>Avoid Screens and Reading:</strong> Give your eyes a break from screens, books, and intense visual activity.</li>
                      <li><strong>No Makeup or Creams Around the Eyes:</strong> Avoid using any eye makeup or lotions near your eyes.</li>
                      <li><strong>No Driving:</strong> Do not drive until your doctor confirms your vision is safe for it.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      In the First Week
                    </h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li><strong>Limit Physical Activity:</strong> Avoid strenuous exercise, swimming, or contact sports that might put your eyes at risk.</li>
                      <li><strong>Stay Away from Dusty or Smoky Environments:</strong> These can irritate healing eyes.</li>
                      <li><strong>Continue Using Eye Drops:</strong> Use artificial tears to prevent dryness even if your eyes feel fine.</li>
                      <li><strong>Attend Follow-Up Appointments:</strong> Your doctor will check the healing progress and vision clarity.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Between 1–4 Weeks - Resuming Life with Caution
                    </h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li><strong>Gradually Resume Activities:</strong> You can slowly reintroduce activities like light exercise or short screen use.</li>
                      <li><strong>Avoid Pools and Hot Tubs:</strong> To prevent potential infections, skip chlorinated water until your doctor clears you.</li>
                      <li><strong>Wear Sunglasses Outdoors:</strong> Protect your eyes from UV rays to aid healing and comfort.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      During 2-6 Months - Long-Term Care
                    </h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li><strong>Use Sunglasses Regularly:</strong> Continued UV protection helps prevent long-term damage.</li>
                      <li><strong>Stay Hydrated and Rested:</strong> General wellness supports eye health.</li>
                      <li><strong>Report Unusual Symptoms:</strong> Any sudden changes in vision, intense pain, or signs of infection (e.g., discharge, severe redness) require immediate medical attention.</li>
                      <li><strong>Maintain Regular Eye Exams:</strong> Even after LASIK, routine checkups are essential for overall eye health.</li>
                    </ul>
                  </div>
                </div>

                <p className="mt-4 font-semibold">
                  Follow these LASIK Surgery Aftercare Steps carefully to avoid complications and speed up your recovery.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  Bonus Lasik Surgery Tips
                </h2>
                <ul className="list-disc list-inside space-y-2">
                  <li><strong>Keep a Recovery Journal:</strong> Track symptoms and improvements to share with your doctor.</li>
                  <li><strong>Create a Drop Schedule:</strong> Set phone reminders to avoid missing any medication.</li>
                  <li><strong>Prepare Ahead:</strong> Arrange transportation and assistance at home for the first day or two post-surgery.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  Why You Should Take Aftercare Seriously
                </h2>
                <ul className="list-disc list-inside space-y-2">
                  <li>The eye takes up to 3 months to fully heal, even if you feel fine after a few days.</li>
                  <li>Simple mistakes like rubbing your eyes or skipping drops can impact your recovery.</li>
                  <li>A well-planned recovery can reduce discomfort, prevent complications, and speed up results.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  Why Choose Bhalanetra Eye hospital for LASIK Surgery in Mumbai?
                </h2>
                <p className="mb-4">
                  A 10-minute procedure. A lifetime of clearer vision. Experience safe, painless, and personalized lasik surgery in Mumbai at Bhalanetra Eye hospital.
                </p>

                <ul className="list-disc list-inside space-y-2">
                  <li><strong>Premier Eye Hospital in Santacruz</strong> - Located in the heart of Mumbai, Bhalanetra Eye hospital offers advanced super speciality eye care with all services under one roof.</li>
                  <li><strong>1 Lakh+ Successful LASIK Surgeries</strong> - With a strong track record of success, our surgeons have helped thousands achieve clear and lasting vision.</li>
                  <li><strong>25+ Years of Experience</strong> - Led by Dr. Vaishal Kenia, a trusted name in ophthalmology, our team brings decades of hands-on expertise to every procedure.</li>
                  <li><strong>4.9 Google Rating from Over 3100 Reviews</strong> - Consistent patient satisfaction and trust are reflected in our outstanding online reviews.</li>
                  <li><strong>Advanced, Flapless & Bladeless LASIK Technology</strong> - We use the latest wavefront-guided and flapless laser systems that offer greater safety, precision, and comfort.</li>
                  <li><strong>All-In-One Eye Care Facility</strong> - From diagnosis to treatment and follow-ups, everything is provided in one place for your convenience and peace of mind.</li>
                  <li><strong>Affordable & Transparent Pricing</strong> - Our LASIK packages are competitively priced, with no hidden costs and flexible payment options available.</li>
                  <li><strong>Flexible Appointments</strong> - We offer convenient appointment slots, including evenings and weekends, to suit your schedule.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  Final Thoughts
                </h2>
                <p className="mb-4">
                  Healing after LASIK is straightforward when you follow the right care plan. Stick to these LASIK Surgery Aftercare Tips and take the steps that protect your vision long after the procedure.
                </p>

                <p className="mb-4">
                  At Bhalanetra Eye hospital, we combine advanced technology, expert surgeons, and personalised aftercare to give you the confidence and clarity you deserve.
                </p>

                <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  Ready to See the World Clearly?
                </h3>
                <p>
                  Book your consultation today and experience the best LASIK eye surgery in Mumbai where your recovery begins with expert care and ends with lasting results.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  FAQs
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Q1. When can I wash my face normally?
                    </h3>
                    <p>Use a damp cloth to gently clean around the eyes during the first week. Avoid splashing water directly for 7–10 days.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Q2. How soon can I resume work?
                    </h3>
                    <p>Most patients return to non-strenuous work within 2–3 days, depending on your recovery.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Q3. Is it safe to use a phone or computer?
                    </h3>
                    <p>Short, limited use is fine after Day 2. Use artificial tears to avoid digital eye strain.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Q4. When can I wear makeup again?
                    </h3>
                    <p>Wait at least 10–14 days before using any eye makeup.</p>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-300">
                <button 
                  onClick={handlePreviousPage}
                  className="flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors"
                  style={{ fontFamily: 'Muli, sans-serif' }}
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous Post
                </button>
                
               
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LasikAftercarePage;