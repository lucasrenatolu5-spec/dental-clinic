import React from 'react';
import './styles/globals.css';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Treatments from './components/Treatments/Treatments';
import HowItWorks from './components/HowItWorks/HowItWorks';
import ForWho from './components/ForWho/ForWho';
import Team from './components/Team/Team';
import Testimonials from './components/Testimonials/Testimonials';
import Footer from './components/Footer/Footer';

const App: React.FC = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Treatments />
        <HowItWorks />
        <ForWho />
        <Team />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
};

export default App;
