import { BrowserRouter as Router } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LoadingScreen from './components/LoadingScreen';
import Offline from './components/Offline';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import MyJourney from './pages/MyJourney';
import Contact from './pages/Contact';
import ClientReviews from './pages/ClientReviews';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
// import { AnimatePresence } from "framer-motion";

// import AntiScreenshot from "./components/AntiScreenshot";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [isOnline, setIsOnline] = useState(navigator.onLine);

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

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'home';
      setCurrentPage(hash);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // run once on mount

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'privacy-policy':
        return <PrivacyPolicy />;
      case 'terms-of-service':
        return <TermsOfService />;
      case 'services':
        return <Services />;
      case 'about':
        return <About />;
      case 'portfolio':
        return <Portfolio />;
      case 'my-journey':
        return <MyJourney />;
      case 'reviews':
        return <ClientReviews />;
      case 'contact':
        return <Contact />;
      case 'home':
      default:
        return (
          <>
            <Home />
            <About />
            <Services />
            <Portfolio />
            {/* <MyJourney /> */}
            <ClientReviews />
            <Contact />
          </>
        );
    }
  };
  return (
    <>
      {/* <AntiScreenshot> */}
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {showContent && !isOnline && <Offline />}

      {showContent && isOnline && (
        <Router>
          <div className="min-h-screen bg-black text-white">
            <Navbar />
            <main>{renderPage()}</main>
          </div>
        </Router>
      )}
      {/* </AntiScreenshot> */}
    </>
  );
}

export default App;
