import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './page/Navbar';
import LoadingScreen from './assets/code/LoadingScreen';
import Home from './page/Home';
import About from './page/About';
import Services from './page/Services';
import Gallery from './page/Gallery';
import Contact from './page/Contact';
import MyJourney from './page/MyJourney';
import TermsOfService from './page/TermsOfService';
import PrivacyPolicy from './page/PrivacyPolicy';
import { AnimatePresence } from 'framer-motion';
// import AntiScreenshot from './assets/code/AntiScreenshot';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    setTimeout(() => setShowContent(true), 300);
  };

  useEffect(() => {
    // Ensure minimum loading time for better UX
    const minLoadTime = setTimeout(() => {
      if (isLoading) {
        handleLoadingComplete();
      }
    }, 3000);

    return () => clearTimeout(minLoadTime);
  }, [isLoading]);

  return (
    <>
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
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/MyJourney" element={<MyJourney />} />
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
