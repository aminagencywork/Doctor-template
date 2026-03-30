import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { AppointmentBooking } from './pages/AppointmentBooking';
import { Contact } from './pages/Contact';
import { Maps } from './pages/Maps';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/book" element={<AppointmentBooking />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/maps" element={<Maps />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
