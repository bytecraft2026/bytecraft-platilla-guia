import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { Services } from './components/Services';
import { Workshop } from './components/Workshop';
import { DiagnosticForm } from './components/DiagnosticForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-carbon selection:bg-brand selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Manifesto />
        <Services />
        <Workshop />
        <DiagnosticForm />
      </main>
      <Footer />
    </div>
  );
}
