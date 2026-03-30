import React from 'react';
import { CLINIC_CONFIG } from '../clinic-config';

export const Maps = () => {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Our Clinic</h1>
          <p className="text-gray-600">Visit us at our convenient location in the heart of the city.</p>
        </div>
        
        <div className="bg-white p-4 rounded-3xl shadow-xl border border-gray-100 overflow-hidden h-[600px]">
          <iframe
            src={CLINIC_CONFIG.googleMapsEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-2xl"
          ></iframe>
        </div>
      </div>
    </div>
  );
};
