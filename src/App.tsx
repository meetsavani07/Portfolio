import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import LoadingScreen from "./components/LoadingScreen";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import ClientReviews from "./pages/ClientReviews";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import { AnimatePresence } from "framer-motion";
import AntiScreenshot from "./components/AntiScreenshot";
// import UniqueCursor from "./components/cursor";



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
    {/* <UniqueCursor /> */}
      <AntiScreenshot>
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
                  <Route path="/reviews" element={<ClientReviews />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/terms" element={<TermsOfService />} />
                  <Route path="/privacy" element={<PrivacyPolicy />} />
                </Routes>
              </AnimatePresence>
            </div>
          </Router>
        )}
      </AntiScreenshot>
    </>
  );
}

export default App;
