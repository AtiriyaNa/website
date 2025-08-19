import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10)
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Portfolio image serving
  app.get("/portfolio-images/:filePath(*)", async (req, res) => {
    const filePath = req.params.filePath;
    try {
      const searchPaths = (process.env.PUBLIC_OBJECT_SEARCH_PATHS || "").split(",").map(p => p.trim()).filter(p => p);
      
      if (searchPaths.length === 0) {
        return res.status(404).json({ error: 'Object storage not configured' });
      }
      
      // Try each search path
      for (const searchPath of searchPaths) {
        const fullPath = `${searchPath}/portfolio/${filePath}`;
        
        try {
          const response = await fetch(`https://storage.googleapis.com${fullPath}`);
          if (response.ok) {
            const buffer = await response.arrayBuffer();
            const contentType = response.headers.get('content-type') || 'image/jpeg';
            
            res.set({
              'Content-Type': contentType,
              'Cache-Control': 'public, max-age=31536000',
              'Content-Length': buffer.byteLength.toString()
            });
            
            return res.send(Buffer.from(buffer));
          }
        } catch (err) {
          console.log(`Failed to fetch from ${fullPath}:`, err);
          continue;
        }
      }
      
      res.status(404).json({ error: 'Image not found' });
    } catch (error) {
      console.error('Error serving portfolio image:', error);
      res.status(500).json({ error: 'Server error' });
    }
  });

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
