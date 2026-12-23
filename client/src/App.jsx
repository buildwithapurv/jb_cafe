import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import FacilitiesSection from './components/FacilitiesSection';
import MediaSection from './components/MediaSection';
import ReviewsSection from './components/ReviewsSection';
import VisitAndBook from './components/VisitAndBook';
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
        <MenuSection />
        <FacilitiesSection />
        <MediaSection />
        <ReviewsSection />
        <VisitAndBook />
      </main>
      <Footer />
    </div>
  );
}
