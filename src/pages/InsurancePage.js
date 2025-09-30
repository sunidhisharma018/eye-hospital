import React from 'react';
import { Link } from 'react-router-dom';
const InsurancePage = () => {
  const insurancePlans = [
    {
      name: "CGHS (Central Government Health Scheme)",
      logo: "/images/cghs-logo.png",
      coverage: "Comprehensive eye care including surgeries",
      features: ["Cashless Treatment", "Pre-authorization Available", "All Procedures Covered", "No Age Limit"],
      description: "Complete eye care coverage for central government employees and their dependents with seamless cashless treatment facility."
    },
    {
      name: "ESIC (Employee State Insurance)",
      logo: "/images/esic-logo.png", 
      coverage: "Complete eye treatment for insured employees",
      features: ["Direct Billing", "Family Coverage", "Emergency Services", "Specialist Consultations"],
      description: "Comprehensive eye care benefits for employees and their families under the Employee State Insurance scheme."
    },
    {
      name: "Star Health Insurance",
      logo: "/images/star-health-logo.png",
      coverage: "Eye treatments and surgeries",
      features: ["Quick Claim Processing", "Pre & Post Hospitalization", "Day Care Procedures", "Specialist Consultations"],
      description: "Leading health insurance provider offering comprehensive eye care coverage with quick claim settlement."
    },
    {
      name: "HDFC ERGO Health Insurance",
      logo: "/images/hdfc-ergo-logo.png",
      coverage: "Comprehensive eye care coverage",
      features: ["Cashless Treatment", "Pre-authorization", "Emergency Coverage", "Specialist Care"],
      description: "Trusted insurance partner providing extensive eye care coverage with hassle-free claim processing."
    },
    {
      name: "ICICI Lombard Health Insurance",
      logo: "/images/icici-lombard-logo.png",
      coverage: "Eye surgeries and treatments",
      features: ["Network Hospital Benefits", "Quick Approvals", "Emergency Services", "Family Coverage"],
      description: "Comprehensive health insurance with specialized eye care benefits and quick claim approvals."
    },
    {
      name: "Bajaj Allianz Health Insurance",
      logo: "/images/bajaj-allianz-logo.png",
      coverage: "Complete eye care solutions",
      features: ["Cashless Facility", "Pre & Post Hospitalization", "Day Care Coverage", "Specialist Treatments"],
      description: "Reliable health insurance partner offering complete eye care coverage with excellent customer service."
    },
    {
      name: "New India Assurance",
      logo: "/images/new-india-logo.png",
      coverage: "Eye treatments and surgical procedures",
      features: ["Government Backing", "Wide Coverage", "Affordable Premiums", "Easy Claims"],
      description: "Government-backed insurance company providing comprehensive eye care coverage at affordable rates."
    },
    {
      name: "Oriental Insurance",
      logo: "/images/oriental-logo.png",
      coverage: "Comprehensive eye care benefits",
      features: ["Cashless Treatment", "Quick Processing", "Emergency Coverage", "Specialist Care"],
      description: "Trusted insurance provider offering comprehensive eye care benefits with efficient claim processing."
    }
  ];

  const corporatePlans = [
    {
      title: "Corporate Health Plans",
      description: "Customized eye care packages for organizations and companies",
      benefits: [
        "Volume Discounts on treatments",
        "On-site Eye Screening Programs", 
        "Executive Health Check-ups",
        "Preventive Eye Care Services",
        "Dedicated Account Management",
        "Flexible Payment Terms"
      ]
    },
    {
      title: "Group Insurance Plans",
      description: "Specialized group coverage for associations and large groups",
      benefits: [
        "Competitive Group Rates",
        "Comprehensive Eye Care Coverage",
        "Emergency Treatment Facility",
        "Specialist Consultation Benefits",
        "Pre & Post Surgery Care",
        "Family Coverage Options"
      ]
    }
  ];

  return (
    <div style={{ fontFamily: 'Muli, sans-serif' }}>
      {/* Hero Section */}
      <div 
        className="h-64 bg-cover bg-center bg-no-repeat relative"
        style={{ 
          backgroundImage: 'url(/images/insurance.jpg)',
          marginTop: '140px',
          backgroundSize: 'cover',
          backgroundPosition: 'center center'
        }}
      />

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold mb-6" style={{ color: '#4169E1' }}>
              INSURANCE & COVERAGE
            </h1>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Bhalanetra Eye hospital is empaneled with major insurance providers to ensure you receive 
              the best eye care without financial stress. We offer cashless treatment facilities 
              and direct billing for your convenience.
            </p>
          </div>

          {/* Our Associations Section */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold mb-6 text-center" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
              OUR ASSOCIATIONS
            </h2>
            
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              <div className="bg-white p-6 shadow-lg relative overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group" style={{ fontFamily: 'Muli, sans-serif' }}>
                <div className="absolute top-0 right-0 w-20 h-20 transform rotate-12 translate-x-6 -translate-y-6 transition-transform duration-300 group-hover:rotate-45" style={{ backgroundColor: '#4169E1' }}>
                  <div className="absolute bottom-2 left-2 text-white text-2xl font-bold">
                    ››
                  </div>
                </div>
                <h3 className="text-lg font-medium text-gray-800 pr-8 group-hover:text-blue-600 transition-colors duration-300">
                  All mediclaim and cashless services available
                </h3>
              </div>

              <div className="bg-white p-6 shadow-lg relative overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group" style={{ fontFamily: 'Muli, sans-serif' }}>
                <div className="absolute top-0 right-0 w-20 h-20 transform rotate-12 translate-x-6 -translate-y-6 transition-transform duration-300 group-hover:rotate-45" style={{ backgroundColor: '#4169E1' }}>
                  <div className="absolute bottom-2 left-2 text-white text-2xl font-bold">
                    ››
                  </div>
                </div>
                <h3 className="text-lg font-medium text-gray-800 pr-8 group-hover:text-blue-600 transition-colors duration-300">
                  Mumbai & Maharashtra Police association
                </h3>
              </div>

              <div className="bg-white p-6 shadow-lg relative overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group" style={{ fontFamily: 'Muli, sans-serif' }}>
                <div className="absolute top-0 right-0 w-20 h-20 transform rotate-12 translate-x-6 -translate-y-6 transition-transform duration-300 group-hover:rotate-45" style={{ backgroundColor: '#4169E1' }}>
                  <div className="absolute bottom-2 left-2 text-white text-2xl font-bold">
                    ››
                  </div>
                </div>
                <h3 className="text-lg font-medium text-gray-800 pr-8 group-hover:text-blue-600 transition-colors duration-300">
                  Central government health scheme
                </h3>
              </div>

              <div className="bg-white p-6 shadow-lg relative overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group" style={{ fontFamily: 'Muli, sans-serif' }}>
                <div className="absolute top-0 right-0 w-20 h-20 transform rotate-12 translate-x-6 -translate-y-6 transition-transform duration-300 group-hover:rotate-45" style={{ backgroundColor: '#4169E1' }}>
                  <div className="absolute bottom-2 left-2 text-white text-2xl font-bold">
                    ››
                  </div>
                </div>
                <h3 className="text-lg font-medium text-gray-800 pr-8 group-hover:text-blue-600 transition-colors duration-300">
                  Naval dockyard
                </h3>
              </div>
            </div>

           
           

            {/* View All TPA Companies Button */}
            <div className="text-center">
              <Link 
                to="/tpa-companies"
                className="inline-flex items-center text-white px-8 py-4 font-bold text-lg rounded-lg hover:opacity-90 transition-colors"
                style={{ fontFamily: 'Muli, sans-serif', backgroundColor: '#4169E1' }}
              >
                View All TPA & Insurance Companies
                <span className="ml-2">→</span>
              </Link>
            </div>
          </div>

          {/* Process Section */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: '#4169E1' }}>
              How Insurance Works at Bhalanetra Eye hospital
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-2xl font-bold" style={{ backgroundColor: '#4169E1' }}>
                  1
                </div>
                <h3 className="text-xl font-bold mb-4" style={{ color: '#4169E1' }}>
                  Verification
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Present your insurance card at registration. Our team will verify your coverage and benefits for the required treatment.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-2xl font-bold" style={{ backgroundColor: '#4169E1' }}>
                  2
                </div>
                <h3 className="text-xl font-bold mb-4" style={{ color: '#4169E1' }}>
                  Pre-Authorization
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  For surgical procedures, we obtain pre-authorization from your insurance provider to ensure coverage approval.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-2xl font-bold" style={{ backgroundColor: '#4169E1' }}>
                  3
                </div>
                <h3 className="text-xl font-bold mb-4" style={{ color: '#4169E1' }}>
                  Cashless Treatment
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Receive your treatment without upfront payment. We handle direct billing with your insurance provider.
                </p>
              </div>
            </div>
          </div>

          {/* Important Information */}
          <div className="bg-gray-50 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-6" style={{ color: '#4169E1' }}>
              Important Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold mb-3 text-gray-800">What to Bring:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Valid insurance card or policy document
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Photo identification (Aadhaar, PAN, Passport)
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Previous medical records (if any)
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Referral letter (if required by insurance)
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-bold mb-3 text-gray-800">Coverage Details:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Coverage varies by policy and insurance provider
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Some treatments may require co-payment
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Pre-existing conditions may have waiting periods
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Emergency treatments are usually covered immediately
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="text-center mt-16">
            <h2 className="text-2xl font-bold mb-6" style={{ color: '#4169E1' }}>
              Need Help with Insurance?
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto">
              Our insurance counselors are available to help you understand your coverage, 
              assist with pre-authorization, and ensure a smooth cashless treatment experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" style={{ color: '#4169E1' }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span className="text-gray-700">bhalanetraeyehospital@gmail.com</span>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" style={{ color: '#4169E1' }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                </svg>
                <span className="text-gray-700">+91-9833976577</span>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default InsurancePage;