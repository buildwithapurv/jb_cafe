import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import MenuSection from './components/MenuSection';
import SpacesSection from './components/SpacesSection';
import GalleryAndReviews from './components/GalleryAndReviews';
import VisitSection from './components/VisitSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="page">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <AboutSection />
        <MenuSection />
        <SpacesSection />
        <GalleryAndReviews />
        <VisitSection />
      </main>
      <Footer />
    </div>
  );
}
