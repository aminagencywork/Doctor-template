import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { CLINIC_CONFIG } from '../clinic-config';

export const Contact = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-gray-600">We're here to help you with any questions or concerns.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm flex items-start">
              <div className="p-3 bg-sky-100 rounded-xl mr-4">
                <Phone className="h-6 w-6 text-sky-600" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Phone</h4>
                <p className="text-gray-600 text-sm">{CLINIC_CONFIG.contact.phone}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm flex items-start">
              <div className="p-3 bg-sky-100 rounded-xl mr-4">
                <Mail className="h-6 w-6 text-sky-600" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Email</h4>
                <p className="text-gray-600 text-sm">{CLINIC_CONFIG.contact.email}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm flex items-start">
              <div className="p-3 bg-sky-100 rounded-xl mr-4">
                <MapPin className="h-6 w-6 text-sky-600" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Address</h4>
                <p className="text-gray-600 text-sm">{CLINIC_CONFIG.contact.address}</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-sky-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-sky-500" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-sky-500" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-sky-500"></textarea>
              </div>
              <div className="md:col-span-2">
                <button type="submit" className="w-full bg-sky-600 text-white py-3 rounded-md font-bold hover:bg-sky-700 transition-colors">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
