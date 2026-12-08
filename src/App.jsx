import { Navbar } from './layout/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Contact } from './sections/Contact';
import { Projects } from './sections/Projects';

import { Testimonials } from './sections/Testimonials';
import CertificateSection from './sections/Certification';
import { PortfolioChatbot } from './components/PortfolioChatbot';

function App() {
   return (
      <div className="min-h-screen overflow-x-hidden">
        <Navbar/>
        <main>
         <Hero/>
         <About/>
         <Experience/>
         <Projects/>
         <Testimonials/>
         <CertificateSection/>
          <Contact/>

        
        </main>
        <PortfolioChatbot/>
      </div>
   );
}

export default App;
