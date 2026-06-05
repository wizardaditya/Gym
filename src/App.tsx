import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Trainers from './components/Trainers';
import Pricing from './components/Pricing';
import BMICalculator from './components/BMICalculator';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Facilities from './components/Facilities';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

export default function App() {
  return (
    <div className="noise-overlay">
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <Trainers />
        <Pricing />
        <BMICalculator />
        <Gallery />
        <Testimonials />
        <Facilities />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
