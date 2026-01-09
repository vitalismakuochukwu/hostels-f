import React from 'react'
import aboutImg from '../assets/image.png'

const AboutUs = () => {
  return (
    <div id="about">
      <div className="bg-purple-200 py-16">
        <div className="container mx-auto px-4 mb-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative transform hover:scale-105 transition duration-500 group">
            <div className="absolute inset-0 bg-purple-900 transform translate-x-4 translate-y-4 rounded-lg "></div>
              <div className="relative border-8 border-white bg-purple-900 p-1 shadow-2xl rounded-lg overflow-hidden">
                <img src={aboutImg} alt="About FUTO Hostels" className="w-full h-96 object-cover rounded" />
              </div>
            </div>
            <div>
              <h3 className="text-4xl font-extrabold text-purple-900 mb-6 tracking-tight">Redefining Student Living</h3>
              <p className="text-gray-900 leading-relaxed text-lg font-medium">
                Experience the pinnacle of campus accommodation at the Federal University of Technology Owerri (FUTO). Our state-of-the-art Hostel Allocation Portal revolutionizes the booking experience, delivering an ultra-seamless, transparent, and rapid process. We are relentlessly dedicated to equity and comfort, ensuring every eligible student secures a premium living space designed to supercharge academic performance and foster a vibrant community.
              </p>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 mt-12 mb-12">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div className="bg-white p-8 rounded-lg shadow-xl border-l-8 border-purple-700 transform hover:-translate-y-2 transition duration-300">
              <h4 className="text-2xl font-bold text-purple-900 mb-4">Our Core Mission</h4>
              <p className="text-gray-700 leading-relaxed font-medium">
                To engineer a world-class, secure, and intellectually stimulating habitat that propels every student toward unparalleled academic and social success. We enforce rigorous standards of hygiene and facility excellence, guaranteeing a campus residency that is not just memorable, but transformative.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-xl border-l-8 border-purple-700 transform hover:-translate-y-2 transition duration-300">
              <h4 className="text-2xl font-bold text-purple-900 mb-4">Premium Facilities</h4>
              <ul className="text-gray-700 space-y-3 font-medium">
                <li className="flex items-center">
                  <span className="w-3 h-3 bg-purple-600 rounded-full mr-3 shadow-sm"></span>
                  Uninterrupted Power & Water Supply
                </li>
                <li className="flex items-center">
                  <span className="w-3 h-3 bg-purple-600 rounded-full mr-3 shadow-sm"></span>
                  Elite Common Rooms & Indoor Games
                </li>
                <li className="flex items-center">
                  <span className="w-3 h-3 bg-purple-600 rounded-full mr-3 shadow-sm"></span>
                  Dedicated High-Focus Study Zones
                </li>
                  <li className="flex items-center">
                  <span className="w-3 h-3 bg-purple-600 rounded-full mr-3 shadow-sm"></span>
                  Blazing Fast High-Speed Wi-Fi
                </li>
                <li className="flex items-center">
                  <span className="w-3 h-3 bg-purple-600 rounded-full mr-3 shadow-sm"></span>
                  Modern Kitchenettes & Laundry Hubs
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 container mx-auto px-4">
          <div className="text-center p-8 bg-white rounded-2xl shadow-2xl border border-purple-100 transform hover:-translate-y-3 transition duration-300 hover:bg-purple-50">
            <div className="w-20 h-20 bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <h4 className="text-2xl font-extrabold text-purple-900 mb-3">Instant Allocation</h4>
            <p className="text-gray-700 font-medium">Cutting-edge automation ensures lightning-fast, transparent, and absolutely fair room distribution.</p>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-2xl border border-purple-100 transform hover:-translate-y-3 transition duration-300 hover:bg-purple-50">
            <div className="w-20 h-20 bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
            </div>
            <h4 className="text-2xl font-extrabold text-purple-900 mb-3">Fortified Security</h4>
            <p className="text-gray-700 font-medium">Round-the-clock surveillance and elite security protocols guarantee uncompromising safety for all residents.</p>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-2xl border border-purple-100 transform hover:-translate-y-3 transition duration-300 hover:bg-purple-50">
            <div className="w-20 h-20 bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
            </div>
            <h4 className="text-2xl font-extrabold text-purple-900 mb-3">Academic Sanctuary</h4>
            <p className="text-gray-700 font-medium">Architecturally designed environments optimized to eliminate distractions and maximize your scholarly potential.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutUs