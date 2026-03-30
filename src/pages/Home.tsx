import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, UserCheck, ShieldCheck, ArrowRight, ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';
import { CLINIC_CONFIG } from '../clinic-config';

export const Home = () => {
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % CLINIC_CONFIG.banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextBanner = () => setCurrentBanner((prev) => (prev + 1) % CLINIC_CONFIG.banners.length);
  const prevBanner = () => setCurrentBanner((prev) => (prev - 1 + CLINIC_CONFIG.banners.length) % CLINIC_CONFIG.banners.length);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src={CLINIC_CONFIG.images.hero} 
            alt="Clinic Hero" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Your Health is Our <br /> <span className="text-sky-400">Top Priority</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl text-gray-200">
            {CLINIC_CONFIG.tagline} Experience professional healthcare services tailored to your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/book" 
              className="bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition-all flex items-center justify-center shadow-lg hover:shadow-xl"
            >
              Book Appointment <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link 
              to="/contact" 
              className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all text-center"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We provide high-quality medical services with a patient-centered approach.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Calendar, title: 'Easy Booking', desc: 'Book your slots online in seconds.' },
              { icon: Clock, title: 'No Waiting', desc: 'Strict adherence to appointment times.' },
              { icon: UserCheck, title: 'Expert Care', desc: 'Experienced medical professionals.' },
              { icon: ShieldCheck, title: 'Safe & Secure', desc: 'Your data and health are protected.' },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
                <div className="inline-flex items-center justify-center p-3 bg-sky-100 rounded-xl mb-6">
                  <feature.icon className="h-8 w-8 text-sky-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner Slider Section */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-xl group">
            {CLINIC_CONFIG.banners.map((banner, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  idx === currentBanner ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center px-12 md:px-20">
                  <div className="max-w-lg text-white">
                    <h3 className="text-3xl md:text-4xl font-bold mb-4">{banner.title}</h3>
                    <p className="text-lg text-gray-200">{banner.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Controls */}
            <button
              onClick={prevBanner}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 hover:bg-white/40 rounded-full text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={nextBanner}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 hover:bg-white/40 rounded-full text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            
            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
              {CLINIC_CONFIG.banners.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentBanner(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentBanner ? 'bg-white w-6' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Degrees Section */}
      <section className="py-20 bg-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-sky-100 text-sky-700 rounded-full text-sm font-bold mb-6">
                <GraduationCap className="h-4 w-4 mr-2" /> Qualifications
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Professional Degrees & <br /> Certifications</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {CLINIC_CONFIG.doctorName} is a highly qualified medical professional with extensive training from world-renowned institutions.
              </p>
              <div className="space-y-4">
                {CLINIC_CONFIG.about.degrees.map((degree, idx) => (
                  <div key={idx} className="flex items-center p-4 bg-white rounded-xl shadow-sm border border-sky-100">
                    <div className="w-10 h-10 bg-sky-600 text-white rounded-lg flex items-center justify-center font-bold mr-4">
                      {idx + 1}
                    </div>
                    <span className="text-gray-800 font-medium">{degree}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src={CLINIC_CONFIG.images.about}
                alt="Doctor"
                className="rounded-3xl shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-sky-200 rounded-full -z-0"></div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-sky-100 rounded-full -z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop Gallery Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Clinic Gallery</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Take a look at our modern facilities and comfortable environment.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {CLINIC_CONFIG.shopImages.map((img, idx) => (
              <div key={idx} className="aspect-square rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
                <img
                  src={img}
                  alt={`Clinic view ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
