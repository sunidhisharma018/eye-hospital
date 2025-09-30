



import React, { useState } from 'react';

const EquipmentsGalleryPage = () => {
  const [selectedCompany, setSelectedCompany] = useState('All');

  // equipmentData populated from your Excel (45 items)
  const equipmentData = [
    { id: 1, name: "Canon Retinal with Software, Equipmet Stand", company: "Appasamy associates", equipNo: "HO-23-23513", imageUrl: "/images/canon-retinal.jpg" },
    { id: 2, name: "Mediwork Scansys Anterior Sgment Analyzer", company: "Lab Medica", equipNo: "TI/23-24/400", imageUrl: "/images/anterior-analyzer.jpg" },
    { id: 3, name: "HOCT-1F", company: "HUVITZ", equipNo: "ICT00F22C0031", imageUrl: "/images/huvitz-oct.jpg" },
    { id: 4, name: "Rexxam Specular Microscope Model SPM 700", company: "Lab Medica", equipNo: "TI/23-24/940", imageUrl: "/images/specular-microscope.jpg" },
    { id: 5, name: "Optical Biometry 220V OA-2000", company: "My Healthskape Medicals", equipNo: "MHMPL/21-21/1665", imageUrl: "/images/optical-biometry.jpg" },
    { id: 6, name: "Octopus 600 Basic, Printer, Logitech Key Pad, Table Trolly", company: "Biomedix Optotechnik & Devices", equipNo: "EQP/18-19/755", imageUrl: "/images/octopus-600.jpg" },
    { id: 7, name: "Green Laser & Accessories", company: "Appasamy associates", equipNo: "HO-23-05483", imageUrl: "/images/green-laser.jpg" },
    { id: 8, name: "Motorised Instrument table (MVIT_3)", company: "Myvision Medical Pvt Ltd", equipNo: "333/18-19", imageUrl: "/images/motorized-table.jpg" },
    { id: 9, name: "Opthalmic Equipment Stand", company: "Appasamy associates", equipNo: "HO-23-23514", imageUrl: "/images/equipment-stand.jpg" },
    { id: 10, name: "Auto Refractometer : URK-800F", company: "Biomedix Optotechnik & Devices", equipNo: "EQP/18-19/754", imageUrl: "/images/auto-rec.jpg" },
    { id: 11, name: "Ultrasound Scanner Model B scan", company: "Appasamy associates", equipNo: "HO-23-23515", imageUrl: "/images/ultrasound-scanner.jpg" },
    { id: 12, name: "Slit Lamp AIA-11 3SL", company: "Appasamy associates", equipNo: "HO-23-23516", imageUrl: "/images/slit-lamp-3sl.jpg" },
    { id: 13, name: "Indirect Opthalmoscope", company: "Appasamy associates", equipNo: "HO-23-23517", imageUrl: "/images/indirect-ophthalmoscope.jpg" },
    { id: 14, name: "Refraction Unit: AARU 2000 Elegan", company: "Appasamy associates", equipNo: "HO-23-23518", imageUrl: "/images/auto-rector.jpg" },
    { id: 15, name: "Surgeon Unit for surgery", company: "Appasamy associates", equipNo: "HO-23-23519", imageUrl: "/images/surgeon-unit.jpg" },
    { id: 16, name: "LCD Digital Visual Acuity Chart", company: "Appasamy associates", equipNo: "HO-23-23520", imageUrl: "/images/lcd-visual-acuity.jpg" },
    { id: 17, name: "Refraction Unit: AARU 2000 Elegan", company: "Appasamy associates", equipNo: "HO-23-23521", imageUrl: "/images/auto-rector.jpg" },
    { id: 18, name: "Surgeon Unit for surgery", company: "Appasamy associates", equipNo: "HO-23-23522", imageUrl: "/images/surgeon-unit1.jpg" },
    { id: 19, name: "LCD Digital Visual Acuity ", company: "Appasamy associates", equipNo: "HO-23-23523", imageUrl: "/images/lcd-visual-acuity.jpg" },
    { id: 20, name: "Echo A-scan Biometric ", company: "Biomedix Optotechnik & Devices", equipNo: "EQP/18-19/757", imageUrl: "/images/echo-ascan.jpg" },
    { id: 21, name: "Slit Lamp AIA-11 2 Step LED-with Table Top", company: "Appasamy associates", equipNo: "HO-23-23524", imageUrl: "/images/slit-lamp-led.jpg" },
    { id: 22, name: "Fundus on Phone Non Mydratic device", company: "Remidio Inovative Solution Pvt Ltd", equipNo: "REM/19-20/101", imageUrl: "/images/fundus-phone.jpg" },
    { id: 23, name: "Chinrest regular", company: "Remidio Inovative Solution Pvt Ltd", equipNo: "REM/19-20/102", imageUrl: "/images/chinrest.jpg" },
    { id: 24, name: "I care Handheld Rebound Tonometer", company: "Biomedix Optotechnik & Devices", equipNo: "EQP/18-19/760", imageUrl: "/images/handheld-tonometer.jpg" },
    { id: 25, name: "Refraction Unit Model : AARU 2002 Compact", company: "Appasamy associates", equipNo: "HO-23-23525", imageUrl: "/images/refraction-unit-compact.jpg" },
    { id: 26, name: "Surgeon Unit for surgery (Manual) Model : AAST", company: "Appasamy associates", equipNo: "HO-23-23526", imageUrl: "/images/surgeon-unit-manual.jpg" },
    { id: 27, name: "LCD Digital Visual Acuity : Model 1 Chart HD Smart", company: "Appasamy associates", equipNo: "HO-23-23527", imageUrl: "/images/lcd-hd-smart.jpg" },
    { id: 28, name: "Refraction Unit Model : AARU 2002 Compact", company: "Appasamy associates", equipNo: "HO-23-23528", imageUrl: "/images/refraction-unit-compact.jpg" },
    { id: 29, name: "Alino Assy PC unit", company: "Tarun Enterprise", equipNo: "TE/20-21/009", imageUrl: "/images/alino-pc-unit.jpg" },
    { id: 30, name: "Hand Held Refractometer", company: "Tarun Enterprise", equipNo: "TE/20-21/010", imageUrl: "/images/handheld-refractometer.jpg" },
    { id: 31, name: "Potec PLM 8000PD", company: "Appasamy associates", equipNo: "HO-23-23529", imageUrl: "/images/potec-plm-8000.jpg" },
    { id: 32, name: "Appa Autoref-Keratometer AARK 7000", company: "Appasamy associates", equipNo: "HO-23-23530", imageUrl: "/images/autoref-keratometer.jpg" },
    { id: 33, name: "Refraction Unit Model : AARU 2002 Compact", company: "Appasamy associates", equipNo: "HO-23-23531", imageUrl: "/images/refraction-unit-compact.jpg" },
    { id: 34, name: "Surgeon Unit for surgery (Manual) Model : AAST", company: "Appasamy associates", equipNo: "HO-23-23532", imageUrl: "/images/surgeon-unit-manual.jpg" },
    { id: 35, name: "LCD Digital Visual Acuity : Model 1 Chart HD Smart", company: "Appasamy associates", equipNo: "HO-23-23533", imageUrl: "/images/lcd-hd-smart.jpg" },
    { id: 36, name: "Trial Set with Frame", company: "Appasamy associates", equipNo: "HO-23-23534", imageUrl: "/images/trial-set-frame.jpg" },
    { id: 37, name: "Yaglaser Model 307", company: "Appasamy associates", equipNo: "HO-23-23535", imageUrl: "/images/yaglaser-307.jpg" },
    { id: 38, name: "Equipment stand OES 01With wheels", company: "Appasamy associates", equipNo: "HO-23-23536", imageUrl: "/images/equipment-stand-wheels.jpg" },
    { id: 39, name: "Iridectomy Lens (Ellis)", company: "Appasamy associates", equipNo: "HO-23-23537", imageUrl: "/images/iridectomy-lens.jpg" },
    { id: 40, name: "Capsulactomy Lens (Ellis)", company: "Appasamy associates", equipNo: "HO-23-23538", imageUrl: "/images/capsulotomy-lens.jpg" },
    { id: 41, name: "180 AH, 150 AH Delta Tubular Battery & Inverter", company: "Delta Engineering co", equipNo: "DEL/19-20/450", imageUrl: "/images/battery-inverter.jpg" },
    { id: 42, name: "High speed exost fan & Installation", company: "Delta Engineering co", equipNo: "DEL/19-20/451", imageUrl: "/images/exhaust-fan.jpg" },
    
    { id: 44, name: "Potec PLM 8000PD", company: "Appasamy associates", equipNo: "HO-23-23540", imageUrl: "/images/potecplm.jpg" },
    { id: 45, name: "Appa Auto Refractometer AAR 6000", company: "Appasamy associates", equipNo: "HO-23-23541", imageUrl: "/images/autoref-.jpg" }
  ];
  // derive unique companies from data
  const companies = Array.from(new Set(equipmentData.map(e => e.company))).sort();
  const companyFilters = ['All', ...companies];

  const filteredEquipment = selectedCompany === 'All'
    ? equipmentData
    : equipmentData.filter(item => item.company === selectedCompany);

  return (
    <div style={{ backgroundColor: '#e5e7eb', minHeight: '100vh' }}>
      {/* Hero Section */}
<div
  className="h-64 bg-cover bg-center bg-no-repeat relative"
  style={{
    backgroundImage: 'url(/images/latestequipments.jpg)',
    marginTop: '140px',
  }}
></div>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Page Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
              Advanced Medical Equipment Inventory
            </h2>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
              Our comprehensive collection of {equipmentData.length} state-of-the-art ophthalmic equipment pieces ensures 
              precision diagnosis and effective treatment for all eye care needs.
            </p>
          </div>

          {/* Company Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {companyFilters.map((company) => (
              <button
                key={company}
                onClick={() => setSelectedCompany(company)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 text-sm ${
                  selectedCompany === company
                    ? 'text-white shadow-lg transform scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                }`}
                style={{ 
                  backgroundColor: selectedCompany === company ? '#4169E1' : 'white',
                  fontFamily: 'Muli, sans-serif'
                }}
              >
                {company}
              </button>
            ))}
          </div>

         

          {/* Equipment List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEquipment.map((equipment) => (
              <div 
                key={equipment.id}
                className="rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 flex items-center"
                style={{ 
                  backgroundColor: '#f8f9fa',
                  borderLeftColor: '#4169E1',
                  boxShadow: '0 4px 15px rgba(65, 105, 225, 0.1)'
                }}
              >
                <div className="flex-1 pr-6">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight" style={{ fontFamily: 'Muli, sans-serif' }}>
                      {equipment.name}
                    </h3>
                    <p className="text-gray-600 font-medium mb-1" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Company: {equipment.company}
                    </p>
                    <p className="text-gray-500 text-sm" style={{ fontFamily: 'Muli, sans-serif' }}>
                      Equip No: {equipment.equipNo}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span 
                      className="px-3 py-1 text-sm font-medium rounded-full"
                      style={{ 
                        backgroundColor: 'rgba(65, 105, 225, 0.1)', 
                        color: '#4169E1' 
                      }}
                    >
                      {equipment.company}
                    </span>
                  </div>
                </div>
                
                {/* Equipment Image - Larger Size */}
                <div className="w-56 h-48 flex-shrink-0 ml-6 bg-gray-50 rounded-lg p-4 flex items-center justify-center">
                  <img
                    src={equipment.imageUrl || "https://via.placeholder.com/224x192/f3f4f6/9ca3af?text=No+Image"}
                    alt={equipment.name}
                    className="w-full h-full object-contain"
                    style={{
                      filter: 'brightness(1.1) contrast(1.05)',
                      mixBlendMode: 'multiply'
                    }}
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/224x192/f3f4f6/9ca3af?text=No+Image";
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Equipment Summary */}
          <div className="mt-16 bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-center mb-8" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
              Equipment Summary
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <h4 className="text-3xl font-bold mb-2" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
                  {equipmentData.length}
                </h4>
                <p className="text-gray-600 font-medium" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Total Equipment
                </p>
              </div>
              <div>
                <h4 className="text-3xl font-bold mb-2" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
                  {companies.length}
                </h4>
                <p className="text-gray-600 font-medium" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Suppliers
                </p>
              </div>
              <div>
                <h4 className="text-3xl font-bold mb-2" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
                  Latest
                </h4>
                <p className="text-gray-600 font-medium" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Technology
                </p>
              </div>
              <div>
                <h4 className="text-3xl font-bold mb-2" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
                  100%
                </h4>
                <p className="text-gray-600 font-medium" style={{ fontFamily: 'Muli, sans-serif' }}>
                  Operational
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

     
      
    </div>
  );
};

export default EquipmentsGalleryPage;