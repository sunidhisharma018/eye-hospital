import React, { useState } from 'react';
import { Phone, Calendar } from 'lucide-react';
// Import the existing BookAppointmentModal
import { BookAppointmentModal } from './FloatingContact';

const MobileBottomNavigation = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCallNow = () => {
    window.location.href = 'tel:+919833976577';
  };

  const handleAppointment = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <div className="grid grid-cols-2 shadow-lg">
          <button onClick={handleCallNow} className="flex items-center justify-center py-4 px-4 text-white font-bold" style={{ backgroundColor: '#FF6B35', fontFamily: 'Muli, sans-serif' }}>
            <Phone className="w-5 h-5 mr-2" />
            <span className="text-sm">Call Now</span>
          </button>
          <button onClick={handleAppointment} className="flex items-center justify-center py-4 px-4 text-white font-bold" style={{ backgroundColor: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
            <Calendar className="w-5 h-5 mr-2" />
            <span className="text-sm">Appointment</span>
          </button>
        </div>
      </div>

      {/* Use your existing modal */}
      <BookAppointmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

      <div className="h-16 md:hidden"></div>
    </>
  );
};

export default MobileBottomNavigation;