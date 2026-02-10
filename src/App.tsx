import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhoShouldAttend from './components/WhoShouldAttend';
import Benefits from './components/Benefits';
import ProgramOptions from './components/ProgramOptions';
import Countries from './components/Countries';
import WhyKlickEdu from './components/WhyKlickEdu';
import Testimonials from './components/Testimonials';
import RegistrationForm from './components/RegistrationForm';
import Contact from './components/Contact';
import Reference from './components/Reference';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <WhoShouldAttend />
      <Benefits />
      <ProgramOptions />
      <Countries />
      <WhyKlickEdu />
      <Testimonials />
      <RegistrationForm />
      <Contact />
      <Reference />
      <Footer />
    </div>
  );
}

export default App;
