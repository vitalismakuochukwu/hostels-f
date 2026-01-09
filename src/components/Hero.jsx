import React from 'react';
import { Link } from 'react-router-dom'
import heroImg from '../assets/hero.png'
const Hero = () => {
  return (
    <div id="home" className="relative bg-purple-200 h-[600px] w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="FUTO Hostel Building"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-purple-200/60 to-purple-200/90"></div>
      </div>

      {/* Hero Content */}
      <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center z-10">
        <span className="text-purple-700 font-bold tracking-widest uppercase mb-4 text-sm md:text-base animate-fade-in">
          The Ultimate Student Sanctuary
        </span>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-black mb-6 leading-tight">
          Elevate Your Lifestyle, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-purple-500">
            Dominate Your Academics
          </span>
        </h1>

        <p className="text-gray-800 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed">
          Don't just stay on campus—thrive. Secure your premium living space at FUTO and experience an environment engineered for safety, comfort, and relentless academic success.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link
            to="/rooms"
            className="px-8 py-4 bg-purple-700 text-white rounded-full font-bold text-lg hover:bg-purple-600 transition-all transform hover:scale-105 shadow-lg text-center"
          >
            Secure Your Space
          </Link>
          <a
            href="/#about"
            className="px-8 py-4 bg-transparent border-2 border-purple-700 text-purple-700 rounded-full font-bold text-lg hover:bg-purple-700 hover:text-white transition-all transform hover:scale-105 text-center"
          >
            Explore Facilities
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;