import Navbar from './components/Navbar';
import Hero from './components/Hero';
import IntroBand from './components/IntroBand';
import MenuStage from './components/MenuStage';
import SportsBand from './components/SportsBand';
import ReviewsBand from './components/ReviewsBand';
import VisitBand from './components/VisitBand';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="page">
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <IntroBand />
        <MenuStage />
        <SportsBand />
        <ReviewsBand />
        <VisitBand />
      </main>
      <Footer />
    </div>
  );
}
