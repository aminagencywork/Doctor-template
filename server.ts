import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for WhatsApp Notifications
  app.post("/api/notify", async (req, res) => {
    const { name, phone, date, time } = req.body;
    
    console.log(`[WhatsApp Notification Simulation]`);
    console.log(`-----------------------------------`);
    console.log(`TO PATIENT (${phone}):`);
    console.log(`Hello ${name}, your appointment at ${process.env.CLINIC_NAME || 'the clinic'} is confirmed for ${date} at ${time}.`);
    console.log(`-----------------------------------`);
    console.log(`TO DOCTOR/CLINIC (${process.env.CLINIC_PHONE_NUMBER || 'Admin'}):`);
    console.log(`New Appointment Alert!`);
    console.log(`Patient: ${name}`);
    console.log(`Phone: ${phone}`);
    console.log(`Date: ${date}`);
    console.log(`Time: ${time}`);
    console.log(`-----------------------------------`);

    // In a real production app, you would use an API like Twilio here:
    /*
    const client = require('twilio')(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
    
    // Notify Patient
    await client.messages.create({
      body: `Your appointment is confirmed for ${date} at ${time}`,
      from: 'whatsapp:+14155238886',
      to: `whatsapp:${phone}`
    });

    // Notify Doctor
    await client.messages.create({
      body: `New Appointment: ${name} (${phone}) on ${date} at ${time}`,
      from: 'whatsapp:+14155238886',
      to: `whatsapp:${process.env.CLINIC_PHONE_NUMBER}`
    });
    */

    res.json({ success: true, message: "Notifications triggered" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
