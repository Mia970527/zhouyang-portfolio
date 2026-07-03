import { Hero } from '@/components/Hero';
import { Highlights } from '@/components/Highlights';
import { Experience } from '@/components/Experience';
import { Education } from '@/components/Education';
import { Portfolio } from '@/components/Portfolio';
import { Skills } from '@/components/Skills';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-20 w-64 h-64 bg-blue-100/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 right-1/4 w-96 h-96 bg-cyan-100/20 rounded-full blur-3xl"></div>
      </div>
      
      <main className="relative z-10">
        <Hero />
        <Highlights />
        <Experience />
        <Education />
        <Portfolio />
        <Skills />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
