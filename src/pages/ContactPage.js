import React, { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  return (
    <div>
      {/* Hero Section */}
      <div 
        className="h-64 bg-cover bg-center bg-no-repeat relative"
        style={{ 
          backgroundImage: 'url(/images/contactus.jpg)',
          marginTop: '140px',
          backgroundSize: 'cover',
          backgroundPosition: 'center center'
        }}
      ></div>

      {/* Main Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left Side - Map */}
            <div className="order-2 lg:order-1">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3440.0925925925927!2d76.78906781458086!3d30.38888138174686!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ff7a2a2a2a2a2%3A0xa2a2a2a2a2a2a2a2!2sBaddi%2C%20Himachal%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="580"
                style={{ border: 0, borderRadius: '8px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bhalanetra Eye hospital Location"
              ></iframe>
            </div>

            {/* Right Side - Contact Form */}
            <div className="order-1 lg:order-2">
              <div className="bg-white h-full flex flex-col">
                <h2 className="text-4xl font-bold mb-8" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
                  CONTACT US
                </h2>

                <div className="space-y-6 flex-1 flex flex-col">
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile No"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <textarea
                    name="message"
                    placeholder="Message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full h-full px-4 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none min-h-[120px]"
                  />

                  <button
                    onClick={handleSubmit}
                    className="w-full text-white py-4 px-6 rounded-md font-bold hover:opacity-90 transition-colors text-lg"
                    style={{ backgroundColor: '#4169E1' }}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Address */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: '#4169E1' }}>
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
                Our Location
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                Bhalanetra Eye hospital<br />
                	Shop Number 5-8, Sachdeva<br />
                  complex,Jangal Mangal Rd,<br />
                  Battipada, Bhandup West,<br />
                  Mumbai, Maharashtra 400078<br />
                India
              </p>
            </div>

            {/* Phone */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: '#4169E1' }}>
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
                Call Us
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                Phone:+91-9833976577<br />
                WhatsApp: +91-9833976577<br />
                Emergency: +91-9833976577
              </p>
            </div>

            {/* Email */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: '#4169E1' }}>
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
                Email Us
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                	bhalanetraeyehospital@gmail.com
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Hours Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
            Hospital Hours
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
                OPD Hours
              </h3>
              <div className="space-y-2 text-gray-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
                <p>Sunday: 10:00 AM - 2:00 PM</p>
              </div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
                Emergency Services
              </h3>
              <div className="space-y-2 text-gray-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                <p>24/7 Emergency Care</p>
                <p>Call: +91-9833976577</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;