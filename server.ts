import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Port 3000 is externally accessible
const PORT = 3000;

// Lazy initialization of Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined in the environment. Please add it via Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Check / Health
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      hasKey: !!process.env.GEMINI_API_KEY,
      time: new Date().toISOString()
    });
  });

  // SWOT Analysis Endpoint
  app.post("/api/swot", async (req, res) => {
    try {
      const { businessName, website, competitors, industry, brandVoice, offerings, painPoints } = req.body;
      if (!businessName) {
        return res.status(400).json({ error: "Business name is required." });
      }

      const client = getGeminiClient();
      const prompt = `You are an expert market analyst. Generate a detailed SWOT analysis (Strengths, Weaknesses, Opportunities, Threats) comparing the business '${businessName}' to its competitors: ${competitors ? competitors.filter(Boolean).join(", ") : 'none specified'}. 

BUSINESS ONBOARDING DETAILS:
- Website: ${website || 'Not provided'}
- Industry Sector: ${industry || 'Not specified'}
- Brand/Tone Voice: ${brandVoice || 'Not specified'}
- Core Offerings/Specialization: ${offerings || 'Not specified'}
- Core Market Pain Points: ${painPoints || 'Not specified'}

Make sure Strengths and Weaknesses compare physical/strategic traits reflecting their core offerings, and Opportunities and Threats reflect external market dynamics in the '${industry || 'specified'}' sector. Finally, write an expert competitor brief comparing the user's business to the named competitors.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are an elite business analyst. Your responses are highly actionable, clear, professional and focused on SMEs.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of 4-6 bulleted strengths, e.g. 'Strong local community reputation'"
              },
              weaknesses: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of 4-6 bulleted weaknesses compared to the competitors"
              },
              opportunities: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of 4-6 external opportunities, e.g. untapped keyword rankings"
              },
              threats: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of 4-6 external threats, e.g. aggressive competitor pricing or changing regulations"
              },
              competitorBrief: {
                type: Type.STRING,
                description: "An expert market analyst's brief summarizing the competitive landscape in 2-4 sentences"
              }
            },
            required: ["strengths", "weaknesses", "opportunities", "threats", "competitorBrief"]
          }
        }
      });

      const responseText = response.text || "{}";
      const parsedData = JSON.parse(responseText);
      res.json(parsedData);
    } catch (error: any) {
      console.error("SWOT Generation Error:", error);
      res.status(500).json({ error: error?.message || "Internal server error during SWOT generation." });
    }
  });

  // Strategy Roadmap Endpoint
  app.post("/api/strategy", async (req, res) => {
    try {
      const { businessName, website, primaryGoal, swot } = req.body;
      if (!businessName) {
        return res.status(400).json({ error: "Business name is required." });
      }
      if (!primaryGoal) {
        return res.status(400).json({ error: "Primary goal is required." });
      }

      const client = getGeminiClient();
      const prompt = `You are a digital marketing strategist. Based on the business '${businessName}' (website: ${website || 'N/A'}) and its primary goal: '${primaryGoal}', formulate a 30-day week-by-week digital marketing roadmap. 
Use the following SWOT context for customization:
Strengths: ${swot?.strengths ? swot.strengths.join(", ") : "Not provided"}
Weaknesses: ${swot?.weaknesses ? swot.weaknesses.join(", ") : "Not provided"}
Opportunities: ${swot?.opportunities ? swot.opportunities.join(", ") : "Not provided"}
Threats: ${swot?.threats ? swot.threats.join(", ") : "Not provided"}

Provide concrete, highly operational actions for each of the 4 weeks, with clear KPIs to track. Make the actions highly customized to achieve their goal of ${primaryGoal}.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are a senior CMO who writes granular, practical, week-by-week blueprints. No generic filler.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              executiveSummary: {
                type: Type.STRING,
                description: "An elegant executive summary of this customized digital strategy in 2-3 sentences"
              },
              weeks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    weekNumber: { type: Type.INTEGER },
                    focus: { type: Type.STRING, description: "Main theme/focus of this week" },
                    actions: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: "3-4 highly specific actionable steps for this week"
                    },
                    kpis: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: "2-3 precise metric lines to monitor output"
                    }
                  },
                  required: ["weekNumber", "focus", "actions", "kpis"]
                }
              }
            },
            required: ["executiveSummary", "weeks"]
          }
        }
      });

      const responseText = response.text || "{}";
      const parsedData = JSON.parse(responseText);
      res.json(parsedData);
    } catch (error: any) {
      console.error("Strategy Generation Error:", error);
      res.status(500).json({ error: error?.message || "Internal server error during strategy generation." });
    }
  });

  // Content Creator Endpoint
  app.post("/api/content", async (req, res) => {
    try {
      const { businessName, primaryGoal, executiveSummary, swot } = req.body;
      if (!businessName) {
        return res.status(400).json({ error: "Business name is required." });
      }

      const client = getGeminiClient();
      const prompt = `You are a professional Content Creator & Copywriter. Based on the business '${businessName}', the primary goal '${primaryGoal || "customer-acquisition"}', and the strategy summary '${executiveSummary || ""}', generate marketing deliverables:
1. 5 engaging social media posts tailored to appropriate channels (e.g. LinkedIn, Instagram, Facebook), each containing fully drafted copy, a suggested image visual description, and relevant hashtags.
2. 2 complete email newsletter outlines (with subject lines, intro hooks, outline points, and call to action).

SWOT Context: ${swot?.strengths ? swot.strengths.slice(0, 2).join(", ") : ""}`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are an elite copywriter and social media curator. Your copy is scroll-stopping, emotional, and persuasive.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              socialPosts: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    postNumber: { type: Type.INTEGER },
                    platform: { type: Type.STRING, description: "e.g., LinkedIn, Instagram, or Facebook" },
                    copy: { type: Type.STRING, description: "High-impact scroll-stopping body copy for the post" },
                    imageDescription: { type: Type.STRING, description: "Detailed suggestion for the feed image/graphic" },
                    hashtags: { type: Type.ARRAY, items: { type: Type.STRING } }
                  },
                  required: ["postNumber", "platform", "copy", "imageDescription", "hashtags"]
                }
              },
              emails: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    emailNumber: { type: Type.INTEGER },
                    subjectLine: { type: Type.STRING, description: "Curiosity-sparking subject line" },
                    hook: { type: Type.STRING, description: "Strong first paragraph hook sentence" },
                    bodySegments: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: "2-3 short, paragraph summaries of the core email conversation points"
                    },
                    callToAction: { type: Type.STRING, description: "The button copy and objective, e.g. 'Read the full guide'" }
                  },
                  required: ["emailNumber", "subjectLine", "hook", "bodySegments", "callToAction"]
                }
              }
            },
            required: ["socialPosts", "emails"]
          }
        }
      });

      const responseText = response.text || "{}";
      const parsedData = JSON.parse(responseText);
      res.json(parsedData);
    } catch (error: any) {
      console.error("Content Generation Error:", error);
      res.status(500).json({ error: error?.message || "Internal server error during content generation." });
    }
  });

  // Campaign Manager Endpoint
  app.post("/api/campaign", async (req, res) => {
    try {
      const { businessName, budget, targetPlatform, primaryGoal, executiveSummary } = req.body;
      if (!businessName) {
        return res.status(400).json({ error: "Business name is required." });
      }
      if (!budget) {
        return res.status(400).json({ error: "Budget is required." });
      }
      if (!targetPlatform) {
        return res.status(400).json({ error: "Target platform is required." });
      }

      const client = getGeminiClient();
      const prompt = `You are a premium ad buying specialist and performance copywriter. Design a high-performing paid advertising draft for '${businessName}' on '${targetPlatform}' with a budget of '${budget}'.
Primary goal is '${primaryGoal || 'Maximize leads'}'. Strategic context: '${executiveSummary || ''}'.

Generate:
1. 3 variations of custom ad copy (Headline, Primary Text, Description) formatted exactly under the constraints of '${targetPlatform}' platform.
2. Suggested specific audience targeting parameters (applicable age levels, precise interests keyword list, locations, and strategy justification).`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are a master of digital spend, maximizing click-through rates and minimizing acquisition cost with sharp ad copy and meticulous interest stacks.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              adVariations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    variationNumber: { type: Type.INTEGER },
                    headline: { type: Type.STRING, description: "Slick, compelling headline tailored to the platform" },
                    primaryText: { type: Type.STRING, description: "Engaging and emotional primary text/hook" },
                    description: { type: Type.STRING, description: "Short, high-converting call to action helper text" }
                  },
                  required: ["variationNumber", "headline", "primaryText", "description"]
                }
              },
              audienceTargeting: {
                type: Type.OBJECT,
                properties: {
                  ageRange: { type: Type.STRING, description: "Exact demography, e.g. '24 - 45 years'" },
                  interests: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific searchable interests keyword/category tags" },
                  locations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Target cities, regions or radius values" },
                  parametersDescription: { type: Type.STRING, description: "Strategic reasoning behind choosing this specific audience and spending outline" }
                },
                required: ["ageRange", "interests", "locations", "parametersDescription"]
              }
            },
            required: ["adVariations", "audienceTargeting"]
          }
        }
      });

      const responseText = response.text || "{}";
      const parsedData = JSON.parse(responseText);
      res.json(parsedData);
    } catch (error: any) {
      console.error("Campaign Generation Error:", error);
      res.status(500).json({ error: error?.message || "Internal server error during budget/campaign generation." });
    }
  });

  // Vite Integration for Asset Serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Agency in a Box Server launched on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Critical server startup failure:", err);
});
