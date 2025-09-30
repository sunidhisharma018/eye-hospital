import React from 'react';
import { Link } from 'react-router-dom';

const TPACompaniesPage = () => {
  const insuranceCompanies = {
    publicSector: [
      { name: "National Insurance Co. Ltd" },
      { name: "New India Assurance Co. Ltd" },
      { name: "Oriental Assurance Co. Ltd" },
      { name: "United India Insurance Co. Ltd" }
    ],
    privateSector: [
      { name: "Star Health & Allied Insurance Co. Ltd" },
      { name: "SBI General Insurance Company Limited" },
      { name: "Reliance General Insurance Ltd" },
      { name: "Bajaj Allianz General Insurance Co. Ltd." },
      { name: "HDFC ERGO General Insurance Co.Ltd" },
      { name: "Tata AIG General Insurance Co. Ltd" },
      { name: "Go Digit General Insurance Limited" },
      { name: "Kotak Mahindra General Insurance Co. Ltd" },
      { name: "Future Generali Insurance Co. Ltd" },
      { name: "Aditya Birla Health Insurance Co. Ltd." },
      { name: "Acko General Insurance Ltd." },
      { name: "Universal Sompo GIC Ltd" },
      { name: "Navi General Insurance Limited" },
      { name: "Manipal Cigna Health Insurance Co. Ltd" },
      { name: "Galaxy Health Insurance Co.Ltd" },
      { name: "Liberty General Insurance Ltd." },
      { name: "Niva Bupa Insurance Co. Ltd" }
    ],
    tpa: [
      { name: "MD India Healthcare Services TPA Pvt. Ltd" },
      { name: "Medi Assist India TPA Pvt. Ltd" },
      { name: "Paramount Health Services TPA Pvt. Ltd" },
      { name: "Link-k Insurance TPA Private Limited" },
      { name: "Ericson Insurance TPA Pvt.Ltd." },
      { name: "Family Health Plan Insurance TPA Ltd (FHPL)" },
      { name: "Raksha TPA Pvt. Ltd" },
      { name: "Vidal Health Insurance TPA Private Limited" },
      { name: "Alankit Insurance TPA Ltd." },
      { name: "Genins India Insurance TPA Ltd" },
      { name: "Good Health TPA Services Ltd" },
      { name: "Heritage TPA Insurance Pvt. Ltd" },
      { name: "Health India TPA Services Pvt. Ltd" },
      { name: "Health Insurance TPA of India Ltd" },
      { name: "Park Mediclaim TPA Pvt. Ltd" },
      { name: "Volo Health Insurance TPA Pvt. Ltd." },
      { name: "East West Assist Insurance TPA Pvt Ltd" },
      { name: "Medvantage Insurance TPA Pvt. Ltd." },
      { name: "Medsave Health Insurance TPA Ltd." },
      { name: "Safeway Insurance TPA Pvt. Ltd." }
    ],
    government: [
      { name: "Central Government Health Scheme (CGHS)" },
      { name: "Employee State Insurance Corporation (ESIC)" },
      { name: "Naval Dockyard" },
      { name: "Indian Postal Service (IPoS)" },
      { name: "The Unique Identification Authority of India (Aadhar)" },
      { name: "Maharashtra Police Kutumb Arogya Yojana (MHPKAY)" },
      { name: "Mumbai Police Kutumb Arogya Yojana (MPKAY)" },
      { name: "Bhaba Atomics Research Council (BARC)" },
      { name: "India Government Mint (IG Mint)" },
      { name: "Konkan Railway Corporation Limited" }
    ]
  };

  const CompanyGrid = ({ companies, title, bgColor = "bg-gray-100" }) => (
    <div className="mb-16">
      <h3 className="text-2xl font-bold mb-8 text-center" style={{ color: '#4169E1' }}>
        {title}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {companies.map((company, index) => (
          <div 
            key={index} 
            className={`${bgColor} p-6 text-center rounded-lg shadow-md hover:shadow-lg transform transition-all duration-300 hover:scale-105 hover:bg-white cursor-pointer group`}
          >
            <h4 
              className="text-sm font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300 leading-tight"
              style={{ fontFamily: 'Muli, sans-serif' }}
            >
              {company.name}
            </h4>
          </div>
        ))}
      </div>
    </div>
  );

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
              LIST OF TPA & INSURANCE COMPANIES
            </h1>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Bhalanetra Eye hospital is empaneled with numerous Third Party Administrators (TPA), Insurance Companies, and Government Health Schemes to provide seamless cashless treatment for our patients.
            </p>
          </div>

          {/* Public Sector Insurance Companies */}
          <CompanyGrid 
            companies={insuranceCompanies.publicSector}
            title="Public Sector Insurance Companies (GIPSA PPN)"
            bgColor="bg-purple-50"
          />

          {/* Private Insurance Companies */}
          <CompanyGrid 
            companies={insuranceCompanies.privateSector}
            title="Private Insurance Companies"
            bgColor="bg-purple-50"
          />

          {/* Third Party Administrators (TPA) */}
          <CompanyGrid 
            companies={insuranceCompanies.tpa}
            title="Third Party Administrator (TPA)"
            bgColor="bg-purple-50"
          />

          {/* Government Health Schemes */}
          <CompanyGrid 
            companies={insuranceCompanies.government}
            title="Government Health Schemes"
            bgColor="bg-purple-50"
          />

          {/* How It Works Section */}
          <div className="mb-20 mt-20">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: '#4169E1' }}>
              How Process Works
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-xl font-bold" style={{ backgroundColor: '#4169E1' }}>
                  Step 1
                </div>
                <h3 className="text-lg font-bold mb-3" style={{ color: '#4169E1' }}>
                  Present Insurance Card
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Show your valid insurance card or policy document at the time of registration.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-xl font-bold" style={{ backgroundColor: '#4169E1' }}>
                  Step 2
                </div>
                <h3 className="text-lg font-bold mb-3" style={{ color: '#4169E1' }}>
                  Eligibility Verification
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Our team verifies your eligibility and coverage details with your TPA or insurance provider.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-xl font-bold" style={{ backgroundColor: '#4169E1' }}>
                  Step 3
                </div>
                <h3 className="text-lg font-bold mb-3" style={{ color: '#4169E1' }}>
                  Pre-Authorization
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  For planned procedures, we obtain pre-authorization from your TPA to ensure coverage approval.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-xl font-bold" style={{ backgroundColor: '#4169E1' }}>
                  Step 4
                </div>
                <h3 className="text-lg font-bold mb-3" style={{ color: '#4169E1' }}>
                  Receive Treatment
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Get your eye care treatment without any upfront payment. We handle all billing directly.
                </p>
              </div>
            </div>
          </div>

          {/* Required Documents Section */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: '#4169E1' }}>
              Documents Required
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="text-xl font-bold mb-6" style={{ color: '#4169E1' }}>
                  For Cashless Treatment
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Valid Insurance Card or E-Card
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Photo ID (Aadhaar, PAN, Passport, Driving License)
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Previous medical records (if applicable)
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Referral letter from primary physician (if required)
                  </li>
                </ul>
              </div>
              
              <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="text-xl font-bold mb-6" style={{ color: '#4169E1' }}>
                  Additional Information
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Pre-authorization may take 24-48 hours for planned procedures
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Emergency treatments are processed immediately
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Co-payment may be required based on your policy terms
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></span>
                    Our insurance desk is available during hospital hours
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="text-center bg-gradient-to-r from-blue-50 to-white p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-6" style={{ color: '#4169E1' }}>
              Need Help with Insurance Claims?
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto">
              Our dedicated insurance team is here to assist you with all your insurance-related queries, 
              pre-authorization processes, and cashless treatment procedures.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <div className="flex items-center">
                <svg className="w-6 h-6 mr-3" style={{ color: '#4169E1' }} fill="currentColor" viewBox="0 0 20 20">
                  {/* <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/> */}
                </svg>
                <div>
                  <p className="text-sm text-gray-600">Call our Insurance Desk</p>
                  <p className="text-lg font-bold" style={{ color: '#4169E1' }}>+91 75064 99962</p>
                </div>
              </div>
              <div className="flex items-center">
                <svg className="w-6 h-6 mr-3" style={{ color: '#4169E1' }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <div>
                  <p className="text-sm text-gray-600">Email us at</p>
                  <p className="text-lg font-bold" style={{ color: '#4169E1' }}>insurance@keniaeyehospital.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Back Navigation */}
          <div className="text-center mt-16 pt-8 border-t border-gray-300">
            <Link 
              to="/insurance"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Insurance
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
};

export default TPACompaniesPage;