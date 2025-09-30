// FloatingContact.jsx
import React, { useState, useEffect } from 'react';
import { Calendar, Phone, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Book Appointment Modal Component
const BookAppointmentModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    date: '',
    time: 'Monday - Saturday',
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
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999] p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-sm min-h-[500px] mx-auto relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        {/* Modal Header */}
        <div className="p-8 pb-6">
          <h2
            className="text-2xl font-bold text-center mb-6"
            style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}
          >
            Book Appointment
          </h2>

          {/* Form Fields */}
          <div className="space-y-5">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-3 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              style={{ fontFamily: 'Muli, sans-serif' }}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-3 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              style={{ fontFamily: 'Muli, sans-serif' }}
            />
            <input
              type="tel"
              name="mobile"
              placeholder="Mobile No"
              value={formData.mobile}
              onChange={handleInputChange}
              className="w-full px-3 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              style={{ fontFamily: 'Muli, sans-serif' }}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'Muli, sans-serif' }}>Preferred Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                className="w-full px-3 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                style={{ fontFamily: 'Muli, sans-serif' }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: 'Muli, sans-serif' }}>Preferred Time</label>
              <select
                name="time"
                value={formData.time}
                onChange={handleInputChange}
                className="w-full px-3 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                style={{ fontFamily: 'Muli, sans-serif' }}
              >
                <option value="Monday - Saturday">Monday - Saturday</option>
                <option value="Morning (9:00 AM - 12:00 PM)">Morning (9-12)</option>
                <option value="Afternoon (12:00 PM - 4:00 PM)">Afternoon (12-4)</option>
                <option value="Evening (4:00 PM - 8:00 PM)">Evening (4-8)</option>
              </select>
            </div>
            <textarea
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleInputChange}
              rows="3"
              className="w-full px-3 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-sm"
              style={{ fontFamily: 'Muli, sans-serif' }}
            />
            <button
              onClick={handleSubmit}
              className="w-full text-white py-3 px-4 rounded font-bold hover:opacity-90 transition-colors text-sm mt-3"
              style={{ backgroundColor: '#4169E1', fontFamily: 'Muli, sans-serif' }}
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Floating Contact Component
const FloatingContact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const middle = (documentHeight - windowHeight) / 2;
      setIsVisible(scrollPosition >= middle);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsAppClick = () => {
    const phoneNumber = "917506499962";
    const message = "Hello, I would like to book an appointment at Bhalanetra Eye hospital.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleCallBackClick = () => navigate('/contact');

  if (!isVisible) return null;

  return (
    <>
      <div
        className="fixed right-3 top-1/2 transform -translate-y-1/2 z-50 flex flex-col rounded-lg shadow-lg overflow-hidden"
        style={{
          backgroundColor: '#4169E1',
          opacity: isVisible ? 1 : 0,
          transform: `translateY(-50%) translateX(${isVisible ? '0' : '120%'})`
        }}
      >
        {/* Appointment */}
        <div
          className="text-white p-3 hover:opacity-90 transition-opacity cursor-pointer flex flex-col items-center justify-center border-b border-white border-opacity-30"
          style={{ fontFamily: 'Muli, sans-serif', width: '70px' }}
          onClick={() => setIsModalOpen(true)}
        >
          <Calendar className="w-6 h-6 mb-1" style={{ color: '#FFD700' }} />
          <span className="text-[10px] font-bold text-center">Appointment</span>
        </div>

        {/* Call Back */}
        <div
          className="text-white p-3 hover:opacity-90 transition-opacity cursor-pointer flex flex-col items-center justify-center border-b border-white border-opacity-30"
          style={{ fontFamily: 'Muli, sans-serif', width: '70px' }}
          onClick={handleCallBackClick}
        >
          <Phone className="w-6 h-6 mb-1" style={{ color: '#90EE90' }} />
          <span className="text-[10px] font-bold text-center">Call Back</span>
        </div>

        {/* WhatsApp */}
        <div
          className="text-white p-3 hover:opacity-90 transition-opacity cursor-pointer flex flex-col items-center justify-center"
          style={{ fontFamily: 'Muli, sans-serif', width: '70px' }}
          onClick={handleWhatsAppClick}
        >
          <svg className="w-6 h-6 mb-1" fill="#25D366" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884"/>
          </svg>
          <span className="text-[10px] font-bold text-center">WhatsApp</span>
        </div>
      </div>

      {/* Appointment Modal */}
      <BookAppointmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
};

export default FloatingContact;
export { BookAppointmentModal };
