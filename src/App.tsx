import React, { useState } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import VehicleCatalog from './components/VehicleCatalog';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Home setActiveSection={setActiveSection} />;
      case 'sale':
        return <VehicleCatalog type="sale" />;
      case 'rental':
        return <VehicleCatalog type="rental" />;
      case 'services':
        return <Services />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setActiveSection={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      
      {/* Main Content */}
      <main className="flex-grow">
        {renderSection()}
      </main>
      
      {/* Footer visible sur toutes les pages */}
      <Footer />
    </div>
  );
}

export default App;
