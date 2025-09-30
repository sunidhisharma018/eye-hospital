import React from 'react';
import { useNavigate } from 'react-router-dom';

const GlaucomaSignsPage = () => {
  const navigate = useNavigate();

  const handlePreviousPage = () => {
    navigate('/blog/cataract-surgery');
  };

  const handleNextPage = () => {
    navigate('/blog/lasik-aftercare');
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
              Early Signs and Symptoms of Glaucoma | Know the Warning Signs to Protect Your Vision
            </h1>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              
              <p>
                Glaucoma can damage your vision before you realize anything is wrong. You may not feel pain or see obvious symptoms at first. But while your eyes seem fine, glaucoma can quietly damage the optic nerve and lead to permanent vision loss.
              </p>

              <p>
                Many people ignore small changes in their vision. By the time they seek help, the damage is often advanced. That's why spotting the earliest signs of glaucoma is so important.
              </p>

              <p>
                At Bhalanetra Eye hospital, we help patients protect their vision through early glaucoma diagnosis and expert care. Our trusted glaucoma specialists use modern testing and a patient-first approach. It's the reason many people trust us as their choice for the best eye hospital in Mumbai.
              </p>

              <p>
                Curious about what these glaucoma early signs look like? Keep reading to learn how to spot the first symptoms of glaucoma, what they mean, and how early action can make all the difference.
              </p>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  Signs and Symptoms of Glaucoma That Deserve Your Attention
                </h2>
                <p className="mb-4">
                  Glaucoma symptoms can be slow and subtle. The changes may not feel alarming at first, but they can be indicators of something deeper happening in your eyes. Here are the critical clues to be aware of:
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      1. A Gradual Change in Side Vision
                    </h3>
                    <p>This is often the first and most telling sign of open-angle glaucoma. You might find it difficult to notice things to the side or bump into objects more frequently. A visual field test during a routine eye exam can detect this loss long before you do.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      2. Slight Blurriness or Hazy Vision
                    </h3>
                    <p>Your vision may become slightly foggy, particularly when focusing on screens or reading. This can feel minor at first but may be an early symptom of optic nerve damage.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      3. Halos or Rings Around Lights
                    </h3>
                    <p>You may see faint rings or glow around lights, especially at night. This can be a sign of rising intraocular pressure.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      4. A Mild Ache, Discomfort or Pressure in the Eyes
                    </h3>
                    <p>A mild, dull ache around your eyes or forehead may suggest ocular hypertension, a key risk factor for glaucoma.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      5. Redness or Irritation
                    </h3>
                    <p>While redness can happen for many reasons, if it's persistent or accompanied by other symptoms, it could point to glaucoma.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      6. Nausea or Headache with Eye Pain
                    </h3>
                    <p>These symptoms are more commonly seen in angle-closure glaucoma, which can develop suddenly and may require immediate treatment.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      7. Frequent Changes in Your Glasses Prescription
                    </h3>
                    <p>Needing new glasses more often than usual could be a clue that your optic nerve is under stress.</p>
                  </div>
                </div>

                <p className="mt-4">
                  If you are noticing any of these clues or even just feeling unsure it's always worth getting your eyes checked. Understanding the glaucoma causes early is the first step to protecting your vision.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  Types of Glaucoma and How They Differ
                </h2>
                <p className="mb-4">
                  Not all glaucoma is the same. Different types affect the eye in different ways, and the symptoms can vary depending on how quickly the pressure builds up and how sensitive your optic nerve is.
                </p>
                <p className="mb-4">Here are the main types of glaucoma you should know:</p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Open-Angle Glaucoma
                    </h3>
                    <p>This is the most common type. It develops slowly over time and often shows no obvious symptoms in the beginning. The drainage angle remains open, but the fluid doesn't flow out properly, which raises eye pressure. Many people don't realize they have it until peripheral vision starts to fade.</p>
                  </div>
       
                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Angle-Closure Glaucoma
                    </h3>
                    <p>This type comes on more suddenly. The drainage angle in the eye becomes blocked, causing a rapid rise in eye pressure. It can cause symptoms like severe eye pain, blurred vision, redness, and even nausea. This is a medical emergency and needs immediate treatment.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Normal-Tension Glaucoma
                    </h3>
                    <p>Even when eye pressure is within the normal range, optic nerve damage can still occur. Experts believe poor blood flow to the optic nerve or other underlying factors may contribute. This type is harder to detect without regular screening.</p>
                  </div>
                  
            
                    <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Congenital Glaucoma
                    </h3>
                    <p>This rare form appears at birth or early in life. It's caused by an abnormal development of the eye's drainage system. Symptoms can include cloudy eyes, light sensitivity, and excessive tearing. Early diagnosis and treatment are essential.</p>
                  </div>
                </div>

                <p className="mt-4">
                  Each type of glaucoma progresses differently, so understanding these differences helps guide the right glaucoma treatment and testing approach.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  How Glaucoma Is Diagnosed?
                </h2>
                <p className="mb-4">
                  The only way to catch glaucoma early is with a detailed eye exam. At Bhalanetra Eye hospital, we use advanced diagnostic techniques to detect even the smallest changes before vision is affected.
                </p>
                <p className="mb-4">Here are some of the key tests we perform:</p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Tonometry
                    </h3>
                    <p>This test measures the pressure inside your eye (intraocular pressure), which is one of the most common glaucoma risk factors.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Visual Field Testing
                    </h3>
                    <p>We check for blind spots or subtle changes in your side (peripheral) vision that may indicate early optic nerve damage.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      OCT (Optical Coherence Tomography)
                    </h3>
                    <p>This scan provides a high-resolution image of your optic nerve, allowing us to detect early signs of damage that you can't feel or see.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Gonioscopy
                    </h3>
                    <p>This test lets us examine the drainage angle of your eye, which helps determine the type of glaucoma and the most effective treatment approach.</p>
                  </div>
                </div>

                <p className="mt-4">
                  These tests are quick, painless, and essential for early detection. Our glaucoma specialist in Mumbai ensures you feel comfortable and informed every step of the way. If you are at risk or even just due for a check-up we're here to help.
                </p>
              </div>

              <div 
                className="w-full bg-center bg-no-repeat relative"
                style={{ 
                  backgroundImage: 'url(/images/gluComa.jpg)',
                  height: '500px',
                  backgroundSize: 'contain',
                  backgroundPosition: 'center center',
                  backgroundRepeat: 'no-repeat'
                }}
              />

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  Why Choose Bhalanetra Eye hospital for Glaucoma Treatment in Mumbai?
                </h2>
                <p className="mb-4">Expert care. Advanced diagnostics. Personalized glaucoma treatment at one of the most trusted Eye Hospitals in Mumbai.</p>

                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li><strong>Leading Glaucoma Specialists in Mumbai</strong> – Our team includes experienced glaucoma experts who offer early detection, personalized treatment, and long-term management for every patient.</li>
                  <li><strong>Advanced Diagnostic Technology</strong> – We use high-precision tests like OCT, visual field analysis, tonometry, and gonioscopy to diagnose glaucoma before vision is lost.</li>
                  <li><strong>Complete Range of Glaucoma Treatment Options</strong> – From eye drops and medications to laser therapy and surgery, we offer everything under one roof to manage the condition at every stage.</li>
                  <li><strong>Decades of Expertise</strong> – With years of specialized experience, our ophthalmologists are trusted by thousands of families for compassionate and accurate glaucoma care.</li>
                  <li><strong>Trusted Eye Care Facility in Mumbai</strong> – Recognized as a best eye care hospital in Mumbai, Bhalanetra Eye hospital is known for quality care, transparency, and positive outcomes.</li>
                  <li><strong>All-In-One Convenience</strong> – From diagnosis to follow-up, all care is handled in-house, saving you time and giving you peace of mind.</li>
                  <li><strong>Flexible Appointments</strong> – We offer easy scheduling, including evening and weekend slots, to make your glaucoma care as convenient as possible.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  Don't Ignore Glaucoma Signs - Take Action Now!
                </h2>
                <p className="mb-4">
                  If you have noticed any of the glaucoma signs mentioned above or if you are over 40 and haven't had a recent eye exam, now is the right time to act. Glaucoma doesn't always feel urgent, but catching it early makes all the difference.
                </p>
                <p className="mb-4">
                  Bhalanetra Eye hospital in Mumbai is here to support you every step of the way, whether you are seeking answers, reassurance, or expert treatment.
                </p>
                <p>
                  Contact us today to schedule your eye test or consultation with a leading glaucoma specialist in Mumbai.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Q. What are the first symptoms of glaucoma?
                    </h3>
                    <p>Most people don't notice symptoms in the early stages. You may first experience a slight loss of peripheral vision, mild blurriness, halos around lights, or a feeling of pressure in the eyes.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Q. Can glaucoma occur even when eye pressure is normal?
                    </h3>
                    <p>Yes. In normal-tension glaucoma, damage to the optic nerve can happen even when intraocular pressure (IOP) is within the normal range. Regular screening is the only way to detect it early.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Q. What causes glaucoma to develop?
                    </h3>
                    <p>Glaucoma causes include increased eye pressure, poor fluid drainage, family history, aging, diabetes, long-term steroid use, and previous eye injuries. These factors gradually damage the optic nerve.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Q. How often should I get screened for glaucoma?
                    </h3>
                    <p>If you're over 40 or have risk factors like family history or ocular hypertension, get a full eye exam every year. This should include tonometry, visual field testing, and an OCT scan.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Q. Will glaucoma cause blindness?
                    </h3>
                    <p>Glaucoma can lead to vision loss or blindness if left untreated. With early diagnosis and consistent glaucoma treatment, most patients can preserve their sight and manage the condition effectively.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#6B7280' }}>
                      Q. Does glaucoma affect children?
                    </h3>
                    <p>Yes, though it's rare. Congenital glaucoma is present at birth and can cause cloudy eyes, light sensitivity, or excessive tearing. Early treatment is critical to protect vision in children.</p>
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

export default GlaucomaSignsPage;