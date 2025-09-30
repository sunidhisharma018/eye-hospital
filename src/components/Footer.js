import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white text-gray-700">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Address */}
          <div>
            <div className="mb-6">
              {/* Logo Image */}
<div   className="border-2 border-gray-300 rounded-lg p-4 mb-4 flex justify-start items-start"
  style={{ maxWidth: '200px', marginLeft: '0' }}
  >
                <img
                  src="/images/logo.png"
                  alt="Bhalanetra Eye Hospital"
                  className="h-26 w-auto"
                />
              </div>

              <div>
                <h3 className="font-bold mb-2 text-gray-800" style={{ fontFamily: 'Muli, sans-serif' }}>
                  ADDRESS
                </h3>
                <div className="text-sm text-gray-600" style={{ fontFamily: 'Muli, sans-serif' }}>
                  <p>Shop Number 5-8, Sachdeva</p>
                  <p>complex,Jangal Mangal Rd,</p>
                  <p>Battipada, Bhandup West, (W)</p>
                  <p>Mumbai, Maharashtra 400078</p>
                </div>
              </div>

              <div className="mt-4 space-x-2">
                <Link
                  to="/blog"
                  className="text-white px-4 py-2 rounded text-sm font-bold hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: '#4169E1', fontFamily: 'Muli, sans-serif' }}
                >
                  Blog
                </Link>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold mb-4" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
              SERVICES
            </h3>
            <ul className="space-y-2 text-sm" style={{ fontFamily: 'Muli, sans-serif' }}>
              <li><Link to="/services/lasik" className="hover:text-blue-600 text-gray-700">LASIK</Link></li>
              <li><Link to="/services/cataract-clinic" className="hover:text-blue-600 text-gray-700">Cataract Clinic</Link></li>
              <li><Link to="/services/cornea-clinic" className="hover:text-blue-600 text-gray-700">Cornea Clinic</Link></li>
              <li><Link to="/services/keratoconus" className="hover:text-blue-600 text-gray-700">Keratoconus</Link></li>
              <li><Link to="/services/icl" className="hover:text-blue-600 text-gray-700">ICL Surgery</Link></li>
              <li><Link to="/services/squint-and-paediatric" className="hover:text-blue-600 text-gray-700">Squint And Paediatric</Link></li>
              <li><Link to="/services/glaucoma-clinic" className="hover:text-blue-600 text-gray-700">Glaucoma Clinic</Link></li>
              <li><Link to="/services/retina-clinic" className="hover:text-blue-600 text-gray-700">Retina Clinic</Link></li>
              <li><Link to="/services/oculoplastic-clinic" className="hover:text-blue-600 text-gray-700">Oculoplasty Clinic</Link></li>
            </ul>
          </div>

          {/* Procedures */}
          <div>
            <h3 className="font-bold mb-4" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
              PROCEDURES
            </h3>
            <ul className="space-y-2 text-sm" style={{ fontFamily: 'Muli, sans-serif' }}>
              <li><Link to="/procedures/pentacam-hr" className="hover:text-blue-600 text-gray-700">Pentacam HR</Link></li>
              <li><Link to="/procedures/opd-scan-iii" className="hover:text-blue-600 text-gray-700">OPD Scan - III</Link></li>
              <li><Link to="/procedures/iol-master" className="hover:text-blue-600 text-gray-700">IOL Master</Link></li>
              <li><Link to="/procedures/verion" className="hover:text-blue-600 text-gray-700">Verion</Link></li>
              <li><Link to="/procedures/fundus-fluroscein-angiography" className="hover:text-blue-600 text-gray-700">Fundus Fluroscein Angiography</Link></li>
              <li><Link to="/procedures/yag-laser" className="hover:text-blue-600 text-gray-700">Yag Laser</Link></li>
              <li><Link to="/procedures/anterion" className="hover:text-blue-600 text-gray-700">Anterion</Link></li>
              <li><Link to="/procedures/retinal-laser" className="hover:text-blue-600 text-gray-700">Retinal Laser</Link></li>
              <li><Link to="/procedures/visual-field-analysis" className="hover:text-blue-600 text-gray-700">Visual Field Analysis</Link></li>
              <li><Link to="/procedures/corvis-st" className="hover:text-blue-600 text-gray-700">Corvis-ST</Link></li>
              <li><Link to="/procedures/oct" className="hover:text-blue-600 text-gray-700">Optical Coherence Tomography</Link></li>
            </ul>
          </div>

          {/* Other Links */}
          <div>
            <h3 className="font-bold mb-4" style={{ color: '#4169E1', fontFamily: 'Muli, sans-serif' }}>
              OTHER LINKS
            </h3>
            <ul className="space-y-2 text-sm" style={{ fontFamily: 'Muli, sans-serif' }}>
              <li><Link to="/" className="hover:text-blue-600 text-gray-700">Home</Link></li>
              <li><Link to="/about" className="hover:text-blue-600 text-gray-700">About Us</Link></li>
              <li><Link to="/services" className="hover:text-blue-600 text-gray-700">All Services</Link></li>
              <li><Link to="/blog" className="hover:text-blue-600 text-gray-700">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-blue-600 text-gray-700">Contact Us</Link></li>

              {/* Blog Posts */}
              <li><Link to="/blog/digital-eye-strain" className="hover:text-blue-600 text-gray-700">Digital Eye Strain</Link></li>
              <li><Link to="/blog/lasik-after-40" className="hover:text-blue-600 text-gray-700">LASIK After 40</Link></li>
              <li><Link to="/blog/glaucoma-signs" className="hover:text-blue-600 text-gray-700">Glaucoma Signs</Link></li>
              <li><Link to="/blog/contoura-lasik" className="hover:text-blue-600 text-gray-700">Contoura LASIK</Link></li>
              <li><Link to="/blog/cataract-surgery" className="hover:text-blue-600 text-gray-700">Cataract Surgery</Link></li>
              <li><Link to="/blog/lasik-aftercare" className="hover:text-blue-600 text-gray-700">LASIK Aftercare</Link></li>

              {/* LASIK Sub-pages */}
              <li><Link to="/services/types-of-lasik" className="hover:text-blue-600 text-gray-700">Types of LASIK</Link></li>
              <li><Link to="/services/femtolasik" className="hover:text-blue-600 text-gray-700">Femto LASIK</Link></li>
              <li><Link to="/services/custom-lasik" className="hover:text-blue-600 text-gray-700">Custom LASIK</Link></li>
            </ul>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="mt-8 flex space-x-4">
          <a href="#" className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center hover:opacity-80 cursor-pointer transition-opacity">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
          <a href="#" className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded flex items-center justify-center hover:opacity-80 cursor-pointer transition-opacity">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a href="#" className="w-10 h-10 bg-blue-700 rounded flex items-center justify-center hover:opacity-80 cursor-pointer transition-opacity">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a href="#" className="w-10 h-10 bg-blue-400 rounded flex items-center justify-center hover:opacity-80 cursor-pointer transition-opacity">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
            </svg>
          </a>
          <a href="#" className="w-10 h-10 bg-red-600 rounded flex items-center justify-center hover:opacity-80 cursor-pointer transition-opacity">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>
          <a href="#" className="w-10 h-10 bg-red-500 rounded flex items-center justify-center hover:opacity-80 cursor-pointer transition-opacity">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Copyright Section - Full Width */}
      <div className="bg-black text-white text-xs py-3">
  <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
    <p style={{ fontFamily: 'Muli, sans-serif' }}>
      Copyright 2025 Bhalanetra Eye Hospital. All Rights Reserved.
    </p>
    <p className="mt-1 md:mt-0" style={{ fontFamily: 'Muli, sans-serif' }}>
      Website Designed By{" "}
      <a
        href="https://www.docmize.com"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-400 font-semibold hover:underline"
      >
        Docmize Solutions
      </a>
    </p>
  </div>
</div>
    </footer>
  );
};

export default Footer;