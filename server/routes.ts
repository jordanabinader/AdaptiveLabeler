import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import OpenAI from "openai";
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// ES modules equivalent of __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Using OpenAI GPT-4o model for vision tasks
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Context storage for learning from feedback
let classificationContext: { corrections: Array<{ originalLabel: string; correctedLabel: string; confidence: number }> } = {
  corrections: []
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Image classification endpoint with contextual learning
  app.post('/api/classify-image', async (req, res) => {
    try {
      const { imageUrl, imageIndex, mode } = req.body;
      
      if (!imageUrl) {
        return res.status(400).json({ error: 'Image URL is required' });
      }

      // Sanitize filename to prevent path traversal
      const sanitizedFilename = path.basename(imageUrl);
      const imagePath = path.join(__dirname, '../attached_assets/stock_images', sanitizedFilename);
      
      let base64Image: string;
      try {
        const imageBuffer = fs.readFileSync(imagePath);
        base64Image = imageBuffer.toString('base64');
      } catch (error) {
        // If file not found, use a fallback approach
        return res.status(404).json({ error: 'Image file not found' });
      }

      // Create context-aware prompt based on previous corrections
      let contextPrompt = "Classify this image and identify the main object. Be specific about the type of vehicle or object you see.";
      
      // Only apply context for adaptive mode, not standard mode
      if (mode === 'adaptive' && classificationContext.corrections.length > 0) {
        const corrections = classificationContext.corrections.map(c => `"${c.originalLabel}" should be "${c.correctedLabel}"`).join(', ');
        contextPrompt += `\n\nIMPORTANT: Based on previous corrections, please note that ${corrections}. Apply this learning to classify similar objects correctly.`;
      }

      // Call OpenAI Vision API
      const visionResponse = await openai.chat.completions.create({
        model: "gpt-4o", // Using OpenAI's latest model that supports vision
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: contextPrompt + " Respond with JSON in this format: { \"label\": \"object_name\", \"confidence\": confidence_score_0_to_100 }"
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:image/jpeg;base64,${base64Image}`
                }
              }
            ],
          },
        ],
        response_format: { type: "json_object" },
        max_tokens: 1000,
      });

      const result = JSON.parse(visionResponse.choices[0].message.content || '{}');
      
      // Validate that LLM returned required fields - no fallbacks allowed
      if (!result.label || typeof result.confidence !== 'number') {
        throw new Error(`Invalid LLM response: missing label or confidence. Got: ${JSON.stringify(result)}`);
      }
      
      res.json({
        label: result.label,
        confidence: Math.round(result.confidence)
      });
      
    } catch (error) {
      console.error('Image classification error:', error);
      res.status(500).json({ error: 'Failed to classify image', details: error instanceof Error ? error.message : 'Unknown error' });
    }
  });

  // Endpoint to apply learning feedback
  app.post('/api/apply-correction', async (req, res) => {
    try {
      const { originalLabel, correctedLabel, confidence } = req.body;
      
      if (!originalLabel || !correctedLabel) {
        return res.status(400).json({ error: 'Both original and corrected labels are required' });
      }

      // Validate confidence is provided - no fallbacks allowed
      if (typeof confidence !== 'number') {
        throw new Error('Confidence value is required and must be a number');
      }
      
      // Store the correction in context
      classificationContext.corrections.push({
        originalLabel,
        correctedLabel,
        confidence
      });

      console.log(`Learning applied: "${originalLabel}" → "${correctedLabel}"`);
      console.log(`Context now contains ${classificationContext.corrections.length} corrections`);
      
      res.json({ 
        success: true, 
        contextSize: classificationContext.corrections.length,
        message: 'Correction applied successfully'
      });
      
    } catch (error) {
      console.error('Apply correction error:', error);
      res.status(500).json({ error: 'Failed to apply correction' });
    }
  });

  // Reset context endpoint (for demo resets)
  app.post('/api/reset-context', async (req, res) => {
    classificationContext.corrections = [];
    res.json({ success: true, message: 'Context reset successfully' });
  });

  const httpServer = createServer(app);

  return httpServer;
}
