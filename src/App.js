import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ContactInfoSection from './components/ContactInfoSection';
import FloatingContact from './components/FloatingContact';
import MobileBottomNavigation from './components/MobileBottomNavigation';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/services/ServicesPage';
import Blog from './pages/Blog';
import ContactPage from './pages/ContactPage';
import Lasik from './pages/services/Lasik';
import TypesOfLasik from './pages/services/TypesOfLasik';
import FemtoLasik from './pages/services/FemtoLasik';
import CustomLasik from './pages/services/CustomLasik';
import SuitableForLasik from './pages/services/SuitableForLasik';
import CataractClinic from './pages/services/CataractClinic';
import Phacoemulsification from './pages/services/Phacoemulsification';
import FullStopSurgery from './pages/services/FullStopSurgery';
import EvolutionCataractSurgery from './pages/services/EvolutionCataractSurgery';
import IntraOcularLenses from './pages/services/IntraOcularLenses';
import DSAEKCornea from './pages/services/DSAEKCornea';
import Keratoconus from './pages/services/Keratoconus';
import C3RTreatment from './pages/services/C3RTreatment';
import CornealTransplants from './pages/services/CornealTransplants';
import ICLSurgery from './pages/services/ICLSurgery';
import ICLVisionCorrection from './pages/services/ICLVisionCorrection';
import SquintPaediatric from './pages/services/SquintPaediatric'; 
import GlaucomaClinic from './pages/services/GlaucomaClinic';
import TypesOfGlaucoma from './pages/services/TypesOfGlaucoma';
import RetinaClinic from './pages/services/RetinaClinic';
import RetinaTreatment from './pages/services/RetinaTreatment';
import KeratoconusClinic from './pages/services/KeratoconusClinic';
import OculoplastyClinic from './pages/services/OculoplastyClinic';
import PentacamHRContent from './pages/procedures/PentacamHRContent';
import OPDScanIIIContent from './pages/procedures/OPDScanIIIContent';
import IOLMasterContent from './pages/procedures/IOLMasterContent';
import VerionContent from './pages/procedures/VerionContent';
import FundusAngiographyContent from './pages/procedures/FundusAngiographyContent';
import YAGLaserContent from './pages/procedures/YAGLaserContent';
import AnterionContent from './pages/procedures/AnterionContent';
import RetinalLaserContent from './pages/procedures/RetinalLaserContent';
import VisualFieldAnalysisContent from './pages/procedures/VisualFieldAnalysisContent';
import CorvisSTContent from './pages/procedures/CorvisSTContent';
import MECheckSBMContent from './pages/procedures/MECheckSBMContent';
import OCTContent from './pages/procedures/OCTContent';
import DigitalEyeStrainPage from './pages/DigitalEyeStrainPage';
import ScrollToTop from './components/ScrollToTop';
import LasikAfter40Page from './pages/LasikAfter40Page';
import GlaucomaSignsPage from './pages/GlaucomaSignsPage';
import ContouraLasikPage from './pages/ContouraLasikPage';
import CataractSurgeryPage from './pages/CataractSurgeryPage';
import LasikAftercarePage from './pages/LasikAftercarePage';
import InsurancePage from './pages/InsurancePage';
import TPACompaniesPage from './pages/TPACompaniesPage';
import HospitalGalleryPage from './pages/HospitalGalleryPage';
import EquipmentsGalleryPage from './pages/EquipmentsGalleryPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <FloatingContact />
         <MobileBottomNavigation />
        <ScrollToTop />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<ContactPage />} />
            
            {/* Gallery Routes */}
            <Route path="/gallery/hospital" element={<HospitalGalleryPage />} />
            <Route path="/gallery/equipments" element={<EquipmentsGalleryPage />} />
           
            
            {/* Blog Routes */}
            <Route path="/blog/digital-eye-strain" element={<DigitalEyeStrainPage />} />
            <Route path="/blog/lasik-after-40" element={<LasikAfter40Page />} />
            <Route path="/blog/glaucoma-signs" element={<GlaucomaSignsPage />} />
            <Route path="/blog/contoura-lasik" element={<ContouraLasikPage />} />
            <Route path="/blog/cataract-surgery" element={<CataractSurgeryPage />} />
            <Route path="/blog/lasik-aftercare" element={<LasikAftercarePage />} />
            
            {/* LASIK Routes */}
            <Route path="/services/lasik" element={<Lasik />} />
            <Route path="/services/types-of-lasik" element={<TypesOfLasik />} />
            <Route path="/services/femtolasik" element={<FemtoLasik />} />
            <Route path="/services/custom-lasik" element={<CustomLasik />} />
            <Route path="/services/am-i-suitable-for-lasik" element={<SuitableForLasik />} />
            
            {/* Cataract Routes */}
            <Route path="/services/cataract-clinic" element={<CataractClinic />} />
            <Route path="/services/phacoemulsification" element={<Phacoemulsification />} />
            <Route path="/services/full-stop-surgery" element={<FullStopSurgery />} />
            <Route path="/services/evolution-cataract-surgery" element={<EvolutionCataractSurgery />} />
            <Route path="/services/intra-ocular-lenses" element={<IntraOcularLenses />} />
            
            {/* Cornea Routes */}
            <Route path="/services/cornea-dsaek" element={<DSAEKCornea />} />
            <Route path="/services/cornea-clinic" element={<DSAEKCornea />} />
            <Route path="/services/keratoconus" element={<Keratoconus />} />
            <Route path="/services/c3r" element={<C3RTreatment />} />
            <Route path="/services/corneal-transplants" element={<CornealTransplants />} />
            
            {/* ICL Routes */}
            <Route path="/services/icl" element={<ICLSurgery />} />
            <Route path="/services/icl-vision-correction" element={<ICLVisionCorrection />} />
            <Route path="/services/icl-surgery-procedure" element={<ICLVisionCorrection />} />
            <Route path="/services/evo-icl" element={<ICLVisionCorrection />} />
            
            {/* Squint and Paediatric Route */}
            <Route path="/services/squint-and-paediatric" element={<SquintPaediatric />} />
            <Route path="/services/glaucoma-clinic" element={<GlaucomaClinic />} />
            <Route path="/services/types-of-glaucoma" element={<TypesOfGlaucoma />} />
            <Route path="/services/retina-clinic" element={<RetinaClinic />} />
            <Route path="/services/retina-treatment" element={<RetinaTreatment />} />
            <Route path="/services/keratoconus-clinic" element={<KeratoconusClinic />} />
            <Route path="/services/oculoplastic-clinic" element={<OculoplastyClinic />} />
            
            {/* Procedures Routes */}
            <Route path="/procedures/pentacam-hr" element={<PentacamHRContent />} />
            <Route path="/procedures/opd-scan-iii" element={<OPDScanIIIContent />} /> 
            <Route path="/procedures/iol-master" element={<IOLMasterContent />} />
            <Route path="/procedures/verion" element={<VerionContent />} />
            <Route path="/procedures/fundus-fluroscein-angiography" element={<FundusAngiographyContent />} />
            <Route path="/procedures/yag-laser" element={<YAGLaserContent />} />
            <Route path="/procedures/anterion" element={<AnterionContent />} />
            <Route path="/procedures/retinal-laser" element={<RetinalLaserContent />} />
            <Route path="/procedures/visual-field-analysis" element={<VisualFieldAnalysisContent />} />
            <Route path="/procedures/corvis-st" element={<CorvisSTContent />} />
            <Route path="/procedures/me-check-sbm" element={<MECheckSBMContent />} />
            <Route path="/procedures/oct" element={<OCTContent />} />
            
            {/* Insurance Routes */}
            <Route path="/insurance" element={<InsurancePage />} />
            <Route path="/tpa-companies" element={<TPACompaniesPage />} />
          </Routes>
        </main>
        <ContactInfoSection />
        <Footer />
      </div>
    </Router>
  );
}

export default App;