// import React from 'react';
// import { ChevronDown, ChevronUp, Phone, Calendar } from 'lucide-react';

// const About = () => {
//   return (
//     <div>
//      {/* Header Banner */}
// <div 
//   className="h-64 bg-cover bg-center bg-no-repeat relative"
//   style={{ 
//       backgroundImage: 'url(/images/about.webp)',
//     marginTop: '140px',
//     backgroundSize: 'cover',
//     backgroundPosition: 'center center'
//   }}
// >
// </div>

//       {/* About Kenia Section */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             {/* Left Side - Image */}
//             <div>
//               <img
//                 src="/images/about-home.webp"
//                 alt="About Kenia Eye Hospital"
//                 className="w-full h-auto object-cover rounded-lg shadow-lg"
//               />
//             </div>

//             {/* Right Side - Content */}
//             <div>
//               <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                 ABOUT US  
//               </h2>

//               <div className="space-y-6 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
//                 <p className="text-lg leading-relaxed">
//                   Kenia Eye Hospital, is a multisuperspeciality eye hospital provides complete eye treatments under one roof. Spread over of 4500 sqft. based in the heart of Mumbai, Santacruz (W).
//                 </p>

//                 <p className="text-lg leading-relaxed">
//                   Kenia Eye Hospital with its motto to provide best, comprehensive and affordable eyecare under one roof. One of the early few centers, in India to provide, the next generation image guided cataract surgery- Verion and advanced bladeless Femtolasik.
//                 </p>

//                 <p className="text-lg leading-relaxed">
//                   Dedicated team of sub specialist to cater all eye diseases from corneal pole to retinal pole of the eyeball and taking care of paediatric to geriatric eye services. The center is Govt. recognised center for corneal transplant, also vision center for National Programme for Control of Blindness (NPCB).
//                 </p>

//                 <p className="text-lg leading-relaxed">
//                   Apart from having ISO-9001: 2008 and FEQH Accreditation, hospital is also accredited by National Accreditation Board for Hospitals & Health Care Providers (NABH). The center is post graduate teaching institute for Diploma in Ophthalmic Medicine and Surgery (DOMS). The centre is recognised under Central Govt. Health Scheme (CGHS).
//                 </p>

//                 <p className="text-lg leading-relaxed">
//                   Kenia Foundation has been formed as a social responsibility to fight against blindness.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Vision, Mission, Value, Quality Section */}
//       <section className="py-16 bg-gray-100">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {/* Vision */}
//             <div className="rounded-2xl p-8 text-white flex items-start space-x-4" style={{ backgroundColor: '#4169E1' }}>
//               <div className="flex-shrink-0">
//                 <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
//                   <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
//                 </svg>
//               </div>
//               <div>
//                 <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   Vision
//                 </h3>
//                 <p className="text-lg leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   All eye related disorders like Cataract, Keratoconus, Glaucoma, Retinal problems, Squint <span className="font-semibold">(misaligned eyes)</span>, Oculoplasty <span className="font-semibold">(cosmetic eye problems)</span>. High eye numbers are treated.
//                 </p>
//               </div>
//             </div>

//             {/* Mission */}
//             <div className="rounded-2xl p-8 text-white flex items-start space-x-4" style={{ backgroundColor: '#4169E1' }}>
//               <div className="flex-shrink-0">
//                 <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
//                   <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
//                 </svg>
//               </div>
//               <div>
//                 <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   Mission
//                 </h3>
//                 <p className="text-lg leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   Our aim is to provide affordable, comprehensive eye care under one roof to all segments of society, using the latest technologies. We are committed to achieve and maintain excellence in eye care.
//                 </p>
//               </div>
//             </div>

//             {/* Value */}
//             <div className="rounded-2xl p-8 text-white flex items-start space-x-4" style={{ backgroundColor: '#4169E1' }}>
//               <div className="flex-shrink-0">
//                 <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
//                   <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
//                 </svg>
//               </div>
//               <div>
//                 <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   Value
//                 </h3>
//                 <p className="text-lg leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   KEH is committed to total patient satisfaction through excellence in eye care, continual improvement and affordable services.
//                 </p>
//               </div>
//             </div>

//             {/* Quality */}
//             <div className="rounded-2xl p-8 text-white flex items-start space-x-4" style={{ backgroundColor: '#4169E1' }}>
//               <div className="flex-shrink-0">
//                 <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
//                   <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
//                 </svg>
//               </div>
//               <div>
//                 <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   Quality
//                 </h3>
//                 <p className="text-lg leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   The working of KEH is entirely ethical and transparent, directed towards affordable healthcare, without any discrimination of caste, race, religion or creed.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Objectives Section */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             {/* Left Side - Eye Image */}
//             <div>
//               <img
//                 src="/images/objectives.webp"
//                 alt="Eye Care Objectives"
//                 className="w-full h-auto object-cover rounded-lg shadow-lg"
//               />
//             </div>

//             {/* Right Side - Objectives Content */}
//             <div>
//               <h2 className="text-4xl font-bold mb-8" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                 OBJECTIVES
//               </h2>

//               <div className="space-y-6">
//                 <div className="flex items-start space-x-4">
//                   <div className="w-3 h-3 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></div>
//                   <p className="text-lg text-gray-700 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                     To enhance patient satisfaction levels
//                   </p>
//                 </div>

//                 <div className="flex items-start space-x-4">
//                   <div className="w-3 h-3 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></div>
//                   <p className="text-lg text-gray-700 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                     To minimize deficiencies in patient care and support activities
//                   </p>
//                 </div>

//                 <div className="flex items-start space-x-4">
//                   <div className="w-3 h-3 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></div>
//                   <p className="text-lg text-gray-700 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                     To increase the competencies and skills of personnel
//                   </p>
//                 </div>

//                 <div className="flex items-start space-x-4">
//                   <div className="w-3 h-3 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#4169E1' }}></div>
//                   <p className="text-lg text-gray-700 leading-relaxed" style={{ fontFamily: 'Muli, sans-serif' }}>
//                     To maintain a safe, clean and healthy environment
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Senior Doctor Section */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="mb-12">
//             <h2 className="text-4xl font-bold" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//               WHO WE ARE
//             </h2>
//           </div>
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
//             {/* Left Side - Doctor Image */}
//             <div className="flex">
//               <img
//                 src="https://www.future-doctor.de/wp-content/uploads/2024/08/shutterstock_2480850611.jpg"
//                 alt="Senior Doctor"
//                 className="w-full h-auto object-cover rounded-lg shadow-xl"
//               />
//             </div>

//             {/* Right Side - Doctor Information */}

//             <div className="flex flex-col justify-center">
//               <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#4169E1' }}>
//                 Dr. [Senior Doctor Name]
//               </h2>
//               <p className="text-xl font-semibold mb-6" style={{ fontFamily: 'Muli, sans-serif', color: '#666' }}>
//                 Chief Medical Officer & Senior Consultant
//               </p>

//               <div className="space-y-4 text-gray-700" style={{ fontFamily: 'Muli, sans-serif' }}>
//                 <p className="text-lg leading-relaxed">
//                   With over 30 years of experience in ophthalmology, Dr. [Name] leads our medical team with exceptional expertise and dedication. Having performed thousands of successful eye surgeries, [he/she] specializes in complex retinal procedures and advanced cataract surgeries.
//                 </p>

//                 <p className="text-lg leading-relaxed">
//                   [He/She] has been instrumental in establishing Kenia Eye Hospital as a center of excellence, bringing cutting-edge technology and innovative treatment methods to Mumbai. [His/Her] commitment to patient care and medical education continues to inspire the entire team.
//                 </p>

//                 <p className="text-lg leading-relaxed">
//                   Dr. [Name] holds multiple international certifications and has published numerous research papers in prestigious medical journals, contributing significantly to the advancement of eye care in India.
//                 </p>
//               </div>


//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Who We Are Section */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4">
//           {/* Section Header */}


//           {/* Doctors Row */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//             {/* Dr. Vaishal Kenia */}
//             <div className="flex flex-col md:flex-row gap-6 items-start">
//               <div className="flex-shrink-0">
//                 <img
//                   src="https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg"
//                   alt="Dr. Vaishal Kenia"
//                   className="w-48 h-64 object-cover rounded-lg shadow-lg"
//                 />
//               </div>
//               <div className="flex-1 flex flex-col">
//                 <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#000' }}>
//                   Dr. Vaishal Kenia
//                 </h3>
//                 <p className="text-lg font-semibold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#666' }}>
//                   Chairman & Medical Director
//                 </p>
//                 <p className="text-gray-700 mb-6 leading-relaxed flex-1" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   Dr. Vaishal Kenia established his private practice over 25 years ago. The success of a humble start has now blossomed into a State-of-the-Art Tertiary Eye Hospital. The credit solely lies in the hard work and dedication of Dr. Vaishal Kenia and his team.
//                 </p>

//               </div>
//             </div>

//             {/* Dr. Pallavi Kenia */}
//             <div className="flex flex-col md:flex-row gap-6 items-start">
//               <div className="flex-shrink-0">
//                 <img
//                   src="https://www.future-doctor.de/wp-content/uploads/2024/11/shutterstock_2173377961-1000x667.jpg"
//                   alt="Dr. Pallavi Kenia"
//                   className="w-48 h-64 object-cover rounded-lg shadow-lg"
//                 />
//               </div>
//               <div className="flex-1 flex flex-col">
//                 <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Muli, sans-serif', color: '#000' }}>
//                   Dr. Pallavi Kenia
//                 </h3>
//                 <p className="text-lg font-semibold mb-4" style={{ fontFamily: 'Muli, sans-serif', color: '#666' }}>
//                   Managing Director
//                 </p>
//                 <p className="text-gray-700 mb-6 leading-relaxed flex-1" style={{ fontFamily: 'Muli, sans-serif' }}>
//                   Dr. Pallavi Kenia initiated her career in 1997 at Jain health center, a charitable trust in Dadar, Mumbai. It gave her a platform to treat a large number of patients and a gamut of dental diseases. She was there for eight years during which she had treated more than lakh patients.
//                 </p>

//               </div>
//             </div>
//           </div>
//         </div>
//       </section>




//     </div>
//   );
// };

// export default About;






import React from "react";
import { motion } from "framer-motion";
import { AiFillEye, AiOutlineRocket, AiOutlineHeart, AiOutlineCheckCircle } from "react-icons/ai";

// Features data for Vision, Mission, Values, Quality
const features = [
  {
    title: "Vision",
    description:
      "To be Mumbai's most trusted eye hospital, providing world-class comprehensive eye care with advanced technology, ensuring every patient achieves optimal vision and quality of life.",
    icon: <AiFillEye size={40} className="text-white" />,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    title: "Mission",
    description:
      "Our aim is to provide affordable, comprehensive eye care under one roof to all segments of society in Mumbai, using the latest technologies with compassion and precision.",
    icon: <AiOutlineRocket size={40} className="text-white" />,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    title: "Values",
    description:
      "Bhalanetra is committed to total patient satisfaction through excellence in eye care, continual improvement and affordable services, ensuring accessible treatment for everyone.",
    icon: <AiOutlineHeart size={40} className="text-white" />,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    title: "Quality",
    description:
      "Our operations are entirely ethical and transparent, directed towards affordable healthcare in Mumbai, without any discrimination of caste, race, religion, or creed.",
    icon: <AiOutlineCheckCircle size={40} className="text-white" />,
    gradient: "from-blue-500 to-indigo-600",
  },
];
const FeatureCard = ({ feature }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className={`rounded-3xl p-8 flex items-start space-x-6 bg-gradient-to-r ${feature.gradient} shadow-lg hover:shadow-2xl`}
  >
    {/* Animated Icon */}
    <motion.div
      animate={{ rotate: [0, 10, -10, 0] }}
      transition={{ repeat: Infinity, duration: 4 }}
      className="flex-shrink-0"
    >
      {feature.icon}
    </motion.div>

    <div>
      <h3 className="text-2xl font-extrabold mb-3 text-white">{feature.title}</h3>
      <p className="text-white text-lg leading-relaxed">{feature.description}</p>
    </div>
  </motion.div>
);

export function VisionMissionSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800" style={{ fontFamily: "Muli, sans-serif" }}>
          Our Vision, Mission, Values & Quality
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Main About Component
const About = () => {
  return (
    <div>
      {/* Header Banner */}
      <div
        className="h-64 bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: 'url(/images/aboutus.png.jpg)',
          marginTop: '140px',
        }}
      ></div>
      
      {/* About Bhalanetra Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Image */}
            <div>
              <img
                src="/images/aboutmain.jpg"
                alt="About Bhalanetra Eye Hospital - Best Eye Hospital in Mumbai"
                className="w-full h-[768px] object-cover rounded-lg shadow-lg"
                style={{ objectPosition: "40% center" }}
              />
            </div>

            {/* Right Side - Content */}
            <div>
              <h1
                className="text-4xl font-bold mb-6"
                style={{ fontFamily: "Muli, sans-serif", color: "#4169E1" }}
              >
                About Bhalanetra Superspeciality Eye Hospital
              </h1>

              <div
                className="space-y-6 text-gray-700"
                style={{ fontFamily: "Muli, sans-serif" }}
              >
                <p className="text-lg leading-relaxed">
                  Established in 2018, <strong>Bhalanetra Superspeciality Eye Hospital</strong>, located in Bhandup West, Mumbai, is one of the most trusted <strong>eye hospitals in Mumbai</strong>. Guided by the vision and expertise of <strong>Dr. Indeevar Mishra</strong>, we are committed to delivering world-class eye care with compassion, precision, and advanced technology.
                </p>

                <p className="text-lg leading-relaxed">
                  At Bhalanetra, we believe that clear vision is the key to a better quality of life. Inspired by the power of Lord Shiva's third eye, our hospital reflects insight, healing, and excellence in every treatment we provide.
                </p>

                <p className="text-lg leading-relaxed">
                  We offer a wide range of <strong>comprehensive eye treatments in Mumbai</strong>, ensuring that every patient receives personalized care under one roof. Our hospital is equipped with cutting-edge technology and staffed by experienced specialists dedicated to providing the highest standards of eye care.
                </p>

                <p className="text-lg leading-relaxed">
                  Our hospital is a government-recognized center for corneal transplants under the National Programme for Control of Blindness (NPCB), and we maintain the highest standards of medical excellence and patient safety.
                </p>

                <p className="text-lg leading-relaxed">
                  Bhalanetra Foundation has been formed as a social responsibility to fight against blindness and ensure accessible eye care for all segments of society.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values, Quality Section */}
      <VisionMissionSection />

      {/* Our Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2
            className="text-4xl font-bold text-center mb-12"
            style={{ fontFamily: "Muli, sans-serif", color: "#4169E1" }}
          >
            Our Comprehensive Eye Care Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service Cards */}
            {[
              {
                title: "Cataract Surgery in Mumbai",
                description:
                  "Advanced image-guided and bladeless cataract treatments for safe and precise results.",
              },
              {
                title: "Cornea Transplant in Mumbai",
                description:
                  "A government-recognized center for corneal transplants under the National Programme for Control of Blindness (NPCB).",
              },
              {
                title: "Glaucoma Surgery & Treatment",
                description:
                  "Early detection and advanced surgical solutions to preserve vision.",
              },
              {
                title: "Squint Eye Treatment",
                description:
                  "Specialized care for squint correction in both children and adults.",
              },
              {
                title: "LASIK & Vision Correction Surgery",
                description:
                  "Next-generation bladeless Femtolasik and customized LASIK for clear vision without glasses.",
              },
              {
                title: "Pediatric Eye Treatment",
                description:
                  "Complete eye care for children, from common vision issues to advanced pediatric ophthalmology.",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-lg shadow-lg"
              >
                <h3
                  className="text-xl font-bold mb-4"
                  style={{ fontFamily: "Muli, sans-serif", color: "#4169E1" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-gray-700"
                  style={{ fontFamily: "Muli, sans-serif" }}
                >
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Senior Doctor Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-12">
            <h2
              className="text-4xl font-bold"
              style={{ fontFamily: "Muli, sans-serif", color: "#4169E1" }}
            >
              Our Leadership
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            {/* Left Side - Doctor Image */}
            <div className="flex">
              <img
                src="https://eyehospitalmumbai.com/uploads/doctors_images/AnyConv.com__main-docter.webp"
                alt="Dr. Indeevar Mishra - Best Eye Doctor in Mumbai"
                className="w-full h-auto object-cover rounded-lg shadow-xl"
              />
            </div>

            {/* Right Side - Doctor Info */}
            <div className="flex flex-col justify-center">
              <h3
                className="text-4xl font-bold mb-4"
                style={{ fontFamily: "Muli, sans-serif", color: "#4169E1" }}
              >
                Dr. Indeevar Mishra
              </h3>
              <p
                className="text-xl font-semibold mb-6"
                style={{ fontFamily: "Muli, sans-serif", color: "#666" }}
              >
                Chief Medical Officer & Founder
              </p>

              <div
                className="space-y-4 text-gray-700"
                style={{ fontFamily: "Muli, sans-serif" }}
              >
                <p className="text-lg leading-relaxed">
                  Dr. Indeevar Mishra is the visionary founder behind Bhalanetra Superspeciality Eye Hospital. With extensive experience in ophthalmology, Dr. Mishra established the hospital in 2018 with a commitment to providing world-class eye care in Mumbai.
                </p>

                <p className="text-lg leading-relaxed">
                  Under his expert guidance, Bhalanetra has become one of the most trusted eye hospitals in Mumbai, combining advanced technology with compassionate patient care. His dedication to excellence has positioned the hospital as a leading center for comprehensive eye treatments.
                </p>

                <p className="text-lg leading-relaxed">
                  Dr. Mishra's philosophy is rooted in the belief that clear vision is fundamental to quality of life, and he ensures that every patient receives personalized care with the highest standards of medical excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-12">
            <h2
              className="text-4xl font-bold text-center"
              style={{ fontFamily: "Muli, sans-serif", color: "#4169E1" }}
            >
              Our Expert Medical Team
            </h2>
            <p
              className="text-center text-lg text-gray-700 mt-4"
              style={{ fontFamily: "Muli, sans-serif" }}
            >
              Dedicated specialists providing comprehensive eye care in Mumbai
            </p>
          </div>

          {/* Doctors Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Senior Consultant 1 */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0">
                <img
                  src="https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg"
                  alt="Senior Eye Specialist - Bhalanetra Eye Hospital Mumbai"
                  className="w-48 h-64 object-cover rounded-lg shadow-lg"
                />
              </div>
              <div className="flex-1 flex flex-col">
                <h3
                  className="text-2xl font-bold mb-2"
                  style={{ fontFamily: "Muli, sans-serif", color: "#000" }}
                >
                  Dr. [Senior Consultant Name]
                </h3>
                <p
                  className="text-lg font-semibold mb-4"
                  style={{ fontFamily: "Muli, sans-serif", color: "#666" }}
                >
                  Senior Consultant - Cataract & Corneal Specialist
                </p>
                <p
                  className="text-gray-700 mb-6 leading-relaxed flex-1"
                  style={{ fontFamily: "Muli, sans-serif" }}
                >
                  With over 20 years of experience in ophthalmology, our senior consultant specializes in advanced cataract surgery and corneal transplants. Their expertise in image-guided cataract surgery has helped thousands of patients in Mumbai achieve clear vision.
                </p>
              </div>
            </div>

            {/* Senior Consultant 2 */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0">
                <img
                  src="https://www.future-doctor.de/wp-content/uploads/2024/11/shutterstock_2173377961-1000x667.jpg"
                  alt="LASIK Specialist - Bhalanetra Eye Hospital Mumbai"
                  className="w-48 h-64 object-cover rounded-lg shadow-lg"
                />
              </div>
              <div className="flex-1 flex flex-col">
                <h3
                  className="text-2xl font-bold mb-2"
                  style={{ fontFamily: "Muli, sans-serif", color: "#000" }}
                >
                  Dr. [LASIK Specialist Name]
                </h3>
                <p
                  className="text-lg font-semibold mb-4"
                  style={{ fontFamily: "Muli, sans-serif", color: "#666" }}
                >
                  Senior Consultant - LASIK & Refractive Surgery
                </p>
                <p
                  className="text-gray-700 mb-6 leading-relaxed flex-1"
                  style={{ fontFamily: "Muli, sans-serif" }}
                >
                  Specializing in next-generation bladeless Femtolasik and customized LASIK procedures, our refractive surgery expert has performed numerous successful vision correction surgeries, helping patients achieve freedom from glasses and contact lenses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
