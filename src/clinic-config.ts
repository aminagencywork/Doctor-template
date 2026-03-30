/**
 * Clinic Configuration File
 * Change these values to customize the website for different doctors.
 */

export const CLINIC_CONFIG = {
  name: "Dr. Smith's Family Clinic",
  doctorName: "Dr. Jane Smith",
  specialty: "General Physician & Pediatrician",
  tagline: "Compassionate care for your family's health and well-being.",
  
  contact: {
    phone: "+1 (555) 123-4567",
    email: "contact@drsmithclinic.com",
    address: "123 Health Avenue, Wellness City, ST 12345",
    whatsapp: "919284150234", // Format: Country code + number without '+' or '00'
    whatsappMessage: "I want to book the appointment with {doctor} for {date} at {time}."
  },

  // List of doctors available in the clinic
  doctors: [
    { id: "dr-jane-smith", name: "Dr. Jane Smith", specialty: "General Physician" },
    { id: "dr-john-doe", name: "Dr. John Doe", specialty: "Pediatrician" },
    { id: "dr-sarah-wilson", name: "Dr. Sarah Wilson", specialty: "Dermatologist" },
  ],

  hours: {
    weekdays: "10:00 AM - 8:00 PM",
    saturday: "10:00 AM - 4:00 PM",
    sunday: "Closed",
  },

  // Appointment Slot Settings
  booking: {
    startHour: 10, // 10 AM
    endHour: 20,   // 8 PM
    intervalMinutes: 60, // 1 hour slots
  },

  about: {
    description: "With over 15 years of experience, Dr. Jane Smith provides comprehensive medical services for patients of all ages. Our clinic is equipped with modern facilities to ensure you receive the best possible care.",
    features: [
      "General Checkups",
      "Pediatric Care",
      "Vaccinations",
      "Minor Procedures",
      "Health Counseling",
    ],
    degrees: [
      "MBBS - University of Health Sciences",
      "MD in Pediatrics - Royal College of Medicine",
      "Fellowship in Family Medicine",
      "Certified Healthcare Administrator"
    ],
  },

  banners: [
    {
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2053",
      title: "Advanced Medical Equipment",
      subtitle: "Using the latest technology for accurate diagnosis"
    },
    {
      image: "https://images.unsplash.com/photo-1504813184591-01592fd03cfd?auto=format&fit=crop&q=80&w=2070",
      title: "Patient-Centered Care",
      subtitle: "Your comfort and health are our priorities"
    },
    {
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=2070",
      title: "Safe Environment",
      subtitle: "Strict sanitization protocols for your safety"
    }
  ],

  shopImages: [
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1504813184591-01592fd03cfd?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1586773860418-d37222d8fce2?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1538108149393-fdfd81895907?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600"
  ],

  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.01923456789!2d-122.4194155!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sTwitter%20HQ!5e0!3m2!1sen!2sus!4v1625567890123!5m2!1sen!2sus",
  
  images: {
    hero: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070",
    about: "https://images.unsplash.com/photo-1581594632702-52c1138c9bb0?auto=format&fit=crop&q=80&w=2070",
  },

  colors: {
    primary: "#0ea5e9", // Sky 500
    secondary: "#0369a1", // Sky 700
  }
};
