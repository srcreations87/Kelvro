import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.products.list.path, async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  });

  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed data
  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    await storage.createProduct({
      name: "Kelvro Obsidian",
      description: "A masterclass in darkness. The Obsidian edition features our signature triple-layer insulation with a matte black finish that absorbs light.",
      price: 4500,
      imageUrl: "https://images.unsplash.com/photo-1602143407151-11115cd4e69b?q=80&w=1000&auto=format&fit=crop",
      category: "Signature",
      features: ["24h Cold / 12h Hot", "Matte Black Finish", "Titanium Inner Lining"],
      isFeatured: true,
      stock: 100
    });
    await storage.createProduct({
      name: "Kelvro Titanium",
      description: "Pure performance. Crafted from aerospace-grade titanium for the ultimate strength-to-weight ratio.",
      price: 8500,
      imageUrl: "https://images.unsplash.com/photo-1514332906233-04983a5452b4?q=80&w=1000&auto=format&fit=crop", // placeholder
      category: "Premium",
      features: ["Ultra-lightweight", "Raw Titanium Finish", "Silicon Grip Base"],
      isFeatured: true,
      stock: 50
    });
    await storage.createProduct({
      name: "Kelvro Slate",
      description: "Understated elegance. The Slate edition brings a refined grey tone suitable for the boardroom or the mountain top.",
      price: 4200,
      imageUrl: "https://images.unsplash.com/photo-1610824352934-c10d87b700cc?q=80&w=1000&auto=format&fit=crop", // placeholder
      category: "Signature",
      features: ["Scratch Resistant", "Textured Grip", "Double-Seal Cap"],
      isFeatured: false,
      stock: 150
    });
     await storage.createProduct({
      name: "Kelvro Copper",
      description: "Limited Edition. A striking copper finish that develops a unique patina over time, making every bottle truly yours.",
      price: 5500,
      imageUrl: "https://images.unsplash.com/photo-1581783342308-f792ca11df53?q=80&w=1000&auto=format&fit=crop", // placeholder
      category: "Limited",
      features: ["Patina Developing", "Antimicrobial Surface", "Hand Polished"],
      isFeatured: true,
      stock: 25
    });
  }

  return httpServer;
}
