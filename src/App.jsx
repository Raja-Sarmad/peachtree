import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mystory from './components/Mystory';
import MeetManhal from './components/MeetManhal';
import Services from './components/Services';
import Faqs from './components/Faqs';
import Waitlist from './components/Waitlist';
import Bookwithme from './components/Bookwithme';
import Footer from './components/Footer';
// import LogoSlider from './components/LogoSlider';


const App = () => {
  return (
    // Background color poori screen par apply karne ke liye min-h-screen aur wahi cream color
    <div className="min-h-screen bg-[#FAF7F2]">
      
      {/* Navbar yahan show hoga */}
      <Navbar />
      <Hero />
      <Mystory />
      <MeetManhal />
      <Services />
      <Faqs />
      <Waitlist />
      <Bookwithme />
      {/* <LogoSlider /> */}
      <Footer />

     

    </div>
  );
};

export default App;