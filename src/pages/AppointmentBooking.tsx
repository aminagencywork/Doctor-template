import React, { useState, useEffect } from 'react';
import { format, addDays, startOfToday, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns';
import { Calendar as CalendarIcon, Clock, CheckCircle2, Loader2, Info, User, MessageCircle } from 'lucide-react';
import { CLINIC_CONFIG } from '../clinic-config';
import { formatTime } from '../lib/utils';
import { supabase } from '../lib/supabase';

export const AppointmentBooking = () => {
  const [selectedDate, setSelectedDate] = useState(startOfToday());
  const [selectedDoctor, setSelectedDoctor] = useState(CLINIC_CONFIG.doctors[0]);
  const [selectedSlots, setSelectedSlots] = useState<number[]>([]);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
  });

  // Generate days for the next 30 days
  const upcomingDays = Array.from({ length: 30 }).map((_, i) => addDays(startOfToday(), i));

  if (!supabase) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4 text-center">
        <div className="inline-flex items-center justify-center p-4 bg-amber-100 rounded-full mb-6">
          <Loader2 className="h-12 w-12 text-amber-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Database Not Connected</h2>
        <p className="text-gray-600 mb-8">
          To enable appointment booking, please configure your Supabase credentials in the <strong>Secrets</strong> panel:
        </p>
        <div className="bg-gray-50 p-6 rounded-xl text-left font-mono text-sm inline-block mx-auto border border-gray-200">
          <p>VITE_SUPABASE_URL=your-url</p>
          <p>VITE_SUPABASE_ANON_KEY=your-key</p>
        </div>
      </div>
    );
  }

  // Generate slots based on config
  const slots = [];
  for (let h = CLINIC_CONFIG.booking.startHour; h < CLINIC_CONFIG.booking.endHour; h++) {
    slots.push(h);
  }

  // Fetch booked slots for selected date
  useEffect(() => {
    const fetchBookedSlots = async () => {
      if (!supabase) return;

      setLoading(true);
      const dateStr = format(selectedDate, 'yyyy-MM-dd');

      const { data, error } = await supabase
        .from('appointments')
        .select('appointment_time')
        .eq('appointment_date', dateStr)
        .eq('doctor_name', selectedDoctor.name);

      if (!error && data) {
        setBookedSlots(data.map(d => d.appointment_time));
      }
      setLoading(false);
    };

    fetchBookedSlots();
  }, [selectedDate, selectedDoctor]);

  const toggleSlot = (hour: number) => {
    if (selectedSlots.includes(hour)) {
      setSelectedSlots(selectedSlots.filter(s => s !== hour));
    } else {
      setSelectedSlots([...selectedSlots, hour]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSlots.length === 0) return;

    setSubmitting(true);
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    const timeStrings = selectedSlots.map(s => formatTime(s));

    try {
      if (!supabase) {
        throw new Error('Supabase client not initialized. Please check your environment variables.');
      }

      // 1. Save to Supabase (Multiple rows for multiple slots)
      const insertData = selectedSlots.map(slot => ({
        patient_name: formData.name,
        patient_phone: formData.phone,
        doctor_name: selectedDoctor.name,
        appointment_date: dateStr,
        appointment_time: formatTime(slot),
      }));

      const { error } = await supabase
        .from('appointments')
        .insert(insertData);

      if (error) throw error;

      // 2. Trigger WhatsApp Notification via our backend API
      try {
        await fetch('/api/notify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            phone: formData.phone,
            date: dateStr,
            time: timeStrings.join(', '),
          }),
        });
      } catch (notifyErr) {
        console.error('Notification failed:', notifyErr);
      }

      setSuccess(true);

      setTimeout(() => {
        window.location.reload(); // 🔥 THIS refreshes the page
      }, 1000);

      // 3. Open WhatsApp link
      console.log('Opening WhatsApp for number:', CLINIC_CONFIG.contact.whatsapp);

      const message = CLINIC_CONFIG.contact.whatsappMessage
        .replace('{doctor}', selectedDoctor.name)
        .replace('{date}', dateStr)
        .replace('{time}', timeStrings.join(', '));

      const whatsappUrl = `https://wa.me/${CLINIC_CONFIG.contact.whatsapp}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    } catch (err) {
      console.error('Booking error:', err);
      alert('Failed to book appointment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    // We'll handle success inside the main return now to keep the form visible but disabled/updated
  }

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold mb-4">Book Your Appointment</h1>
        <p className="text-gray-600">Select a date and multiple time slots if needed.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Selection Area */}
        <div className="lg:col-span-2 space-y-8">
          {/* 0. Select Doctor */}
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center">
              <User className="mr-2 h-5 w-5 text-sky-600" /> 1. Select Doctor
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CLINIC_CONFIG.doctors.map((doctor) => (
                <button
                  key={doctor.id}
                  disabled={success}
                  onClick={() => {
                    setSelectedDoctor(doctor);
                    setSelectedSlots([]);
                  }}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${selectedDoctor.id === doctor.id
                      ? 'border-sky-600 bg-sky-50 shadow-sm'
                      : 'border-gray-100 bg-white hover:border-sky-200'
                    } ${success ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <p className="font-bold text-gray-900">{doctor.name}</p>
                  <p className="text-xs text-gray-500">{doctor.specialty}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 1. Select Date (Horizontal Slider) */}
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center">
              <CalendarIcon className="mr-2 h-5 w-5 text-sky-600" /> 2. Select Date
            </h3>

            <div className="flex space-x-3 overflow-x-auto pb-4 scrollbar-hide snap-x">
              {upcomingDays.map((date) => {
                const isSelected = isSameDay(selectedDate, date);
                const isToday = isSameDay(new Date(), date);

                return (
                  <button
                    key={date.toString()}
                    disabled={success}
                    onClick={() => {
                      setSelectedDate(date);
                      setSelectedSlots([]);
                    }}
                    className={`flex-shrink-0 w-24 py-4 rounded-2xl border-2 transition-all flex flex-col items-center snap-start ${isSelected
                        ? 'border-sky-600 bg-sky-50 text-sky-600 shadow-sm'
                        : 'border-gray-100 bg-white hover:border-sky-200 text-gray-600'
                      } ${success ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <span className="text-xs uppercase font-bold mb-1">{format(date, 'EEE')}</span>
                    <span className="text-2xl font-bold">{format(date, 'd')}</span>
                    <span className="text-[10px] uppercase font-medium mt-1">{format(date, 'MMM')}</span>
                    {isToday && !isSelected && (
                      <div className="mt-1 w-1 h-1 bg-sky-600 rounded-full"></div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Clock className="mr-2 h-5 w-5 text-sky-600" /> 3. Select Time Slots
            </h3>
            <div className="flex items-center gap-2 mb-4 p-3 bg-blue-50 text-blue-700 rounded-lg text-sm">
              <Info className="h-4 w-4" />
              <span>You can select multiple slots for longer appointments.</span>
            </div>
            {loading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-sky-600" />
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {slots.map((hour) => {
                  const timeStr = formatTime(hour);
                  const isBooked = bookedSlots.includes(timeStr);
                  const isSelected = selectedSlots.includes(hour);

                  return (
                    <button
                      key={hour}
                      disabled={isBooked || success}
                      onClick={() => toggleSlot(hour)}
                      className={`py-3 rounded-lg text-sm font-medium border transition-all ${isBooked
                          ? 'bg-red-50 text-red-400 border-red-100 cursor-not-allowed'
                          : isSelected
                            ? 'bg-sky-600 text-white border-sky-600 shadow-md'
                            : 'bg-white text-gray-700 border-gray-200 hover:border-sky-600 hover:text-sky-600'
                        } ${success && !isSelected ? 'opacity-50' : ''}`}
                    >
                      {timeStr}
                      {isBooked && <span className="block text-[10px] uppercase font-bold">Booked</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Details Form */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-fit sticky top-24">
          <h3 className="text-lg font-semibold mb-6">4. Patient Details</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                required
                disabled={success}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none disabled:bg-gray-50 disabled:text-gray-500"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                required
                disabled={success}
                type="tel"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none disabled:bg-gray-50 disabled:text-gray-500"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>

            <div className="pt-4">
              <div className="mb-4 text-sm text-gray-600">
                <p className="font-bold mb-1">Summary:</p>
                <p>Doctor: {selectedDoctor.name}</p>
                <p>Date: {format(selectedDate, 'PPP')}</p>
                <p>Slots: {selectedSlots.length > 0 ? selectedSlots.map(s => formatTime(s)).join(', ') : 'None selected'}</p>
              </div>

              <button
                disabled={selectedSlots.length === 0 || submitting || success}
                type="submit"
                className={`w-full py-4 rounded-md font-bold text-lg transition-all flex items-center justify-center ${success
                    ? 'bg-green-600 text-white cursor-default'
                    : 'bg-green-500 text-white hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-lg hover:shadow-xl'
                  }`}
              >
                {submitting ? (
                  <Loader2 className="h-6 w-6 animate-spin" />
                ) : success ? (
                  <span className="flex items-center">
                    <CheckCircle2 className="mr-2 h-6 w-6" /> Booked
                  </span>
                ) : (
                  <span className="flex items-center">
                    <MessageCircle className="mr-2 h-6 w-6" /> Book Appointment
                  </span>
                )}
              </button>

              {success && (
                <div className="mt-4 p-3 bg-green-50 text-green-700 rounded-lg text-center font-bold animate-bounce">
                  Appointment Booked Successfully!
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
