import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10)
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, message } = contactSchema.parse(req.body);
      
      // TODO: Replace with actual email service integration
      // For now, just simulate processing
      console.log("Contact form submission:", { name, email, message });
      
      // Simulate email sending delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, randomly succeed most of the time
      if (Math.random() > 0.1) {
        res.json({ success: true, message: "Message sent successfully" });
      } else {
        res.status(500).json({ success: false, message: "Failed to send message" });
      }
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(400).json({ success: false, message: "Invalid form data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
