import React from 'react';
import { CLINIC_CONFIG } from '../clinic-config';

export const About = () => {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-6">About Our Clinic</h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {CLINIC_CONFIG.about.description}
            </p>
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-900">Our Specialties</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CLINIC_CONFIG.about.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-sky-500 rounded-full mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="relative">
            <img 
              src={CLINIC_CONFIG.images.about} 
              alt="Doctor at work" 
              className="rounded-3xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -left-6 bg-sky-600 text-white p-8 rounded-2xl hidden md:block">
              <p className="text-3xl font-bold">15+</p>
              <p className="text-sm">Years of Experience</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
