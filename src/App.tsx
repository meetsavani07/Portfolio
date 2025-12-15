import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LoadingScreen from './components/LoadingScreen';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import MyJourney from './pages/MyJourney';
import Contact from './pages/Contact';
import ClientReviews from './pages/ClientReviews';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import { AnimatePresence } from "framer-motion";
import TargetCursor from './components/TargetCursor';
// import TargetCursor from './components/TargetCursor';

// import AntiScreenshot from "./components/AntiScreenshot";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    setTimeout(() => setShowContent(true), 400);
  };

  useEffect(() => {
    // Ensure minimum loading time for better UX
    const minLoadTime = setTimeout(() => {
      if (isLoading) {
        handleLoadingComplete();
      }
    }, 4000);

    return () => clearTimeout(minLoadTime);
  }, [isLoading]);

  return (
    <>
    <TargetCursor
        spinDuration={10}
        hideDefaultCursor={true}
        parallaxOn={true}
      />  
      {/* <AntiScreenshot> */}
        {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

        {showContent && (
          <Router>
            <div className="min-h-screen bg-black text-white">
              
              <Navbar />
              <AnimatePresence mode="wait">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/portfolio" element={<Portfolio />} />
                  <Route path="/myjourney" element={<MyJourney />} />
                  <Route path="/reviews" element={<ClientReviews />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/terms" element={<TermsOfService />} />
                  <Route path="/privacy" element={<PrivacyPolicy />} />
                </Routes>
              </AnimatePresence>
            </div>
          </Router>
        )}
      {/* </AntiScreenshot> */}
    </>
  );
}

export default App;
