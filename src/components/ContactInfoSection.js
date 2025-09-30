import React from 'react';

const ContactInfoSection = () => {
  return (
    <>
      {/* Blue Line Separator */}
      <div className="w-full h-1" style={{ backgroundColor: '#4169E1' }}></div>
      
      {/* Contact Information Section */}
      <section className="py-12" style={{ backgroundColor: '#4169E1' }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
            {/* Monday - Saturday */}
            <div className="flex items-start space-x-4">
              <div className="bg-white rounded-lg p-3 flex-shrink-0">
                <svg className="w-6 h-6" style={{ color: '#4169E1' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Monday - Saturday
                </h3>
                <p className="text-sm leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Morning - 10:00 am to 1:00 pm<br />
                  Evening - 4:30 pm to 7:30 pm
                </p>
              </div>
            </div>

            {/* Emergency (24x7) */}
            <div className="flex items-start space-x-4">
              <div className="bg-white rounded-lg p-3 flex-shrink-0">
                <svg className="w-6 h-6" style={{ color: '#4169E1' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Emergency (24x7)
                </h3>
                <p className="text-sm leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                	+91-9833976577
                 
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-4">
              <div className="bg-white rounded-lg p-3 flex-shrink-0">
                <svg className="w-6 h-6" style={{ color: '#4169E1' }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Email
                </h3>
                <p className="text-sm leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
                 	bhalanetraeyehospital@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactInfoSection;


