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

  // Prefill Brand Details from Website URL Endpoint
  app.post("/api/prefill", async (req, res) => {
    try {
      const { url } = req.body;
      if (!url) {
        return res.status(400).json({ error: "Website URL is required." });
      }

      const client = getGeminiClient();
      const prompt = `You are a professional business auditor and market researcher.
The user wants to generate business discovery data and social handles for their website: '${url}'.
Analyze the URL domain and path to deduce the most realistic name, mission, products/services, target audience demographics, pain points, USP, and social media handles (Facebook, Instagram, LinkedIn) for this business.
If the URL mentions common terms (like 'bakery', 'dentist', 'sourdough', 'agency'), tailor it heavily to that specific industry.
Return a structured, professional, and complete business configuration profile. Generate realistic and engaging data.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are an elite business auditor. Return realistic, high-fidelity business profile data based on a website URL.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              businessName: { type: Type.STRING, description: "A realistic business name derived from the URL domain or path, e.g. 'Artisan Bakery'" },
              missionVision: { type: Type.STRING, description: "A compelling mission and vision statement representing their core goal" },
              productsServices: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Array of 3-4 key products or services the business likely sells"
              },
              targetAudienceDemographics: { type: Type.STRING, description: "Specific demographics of their ideal customers, e.g. 'health-conscious adults 25-50'" },
              targetAudiencePainPoints: { type: Type.STRING, description: "Pain points or frustrations their customers face, e.g. 'lack of healthy organic bread options'" },
              usp: { type: Type.STRING, description: "A unique selling proposition that sets them apart from typical competitors" },
              socialHandles: {
                type: Type.OBJECT,
                properties: {
                  facebook: { type: Type.STRING, description: "A realistic suggested Facebook handle, e.g. '@artisansourdough'" },
                  instagram: { type: Type.STRING, description: "A realistic suggested Instagram handle, e.g. '@sourdough_art'" },
                  linkedin: { type: Type.STRING, description: "A realistic suggested LinkedIn company handle or path, e.g. 'company/sourdough-bakery'" }
                },
                required: ["facebook", "instagram", "linkedin"]
              }
            },
            required: ["businessName", "missionVision", "productsServices", "targetAudienceDemographics", "targetAudiencePainPoints", "usp", "socialHandles"]
          }
        }
      });

      const responseText = response.text || "{}";
      const parsedData = JSON.parse(responseText);
      res.json(parsedData);
    } catch (error: any) {
      console.error("Prefill Generation Error:", error);
      res.status(500).json({ error: error?.message || "Internal server error during website analysis." });
    }
  });

  // Research Competitors and Websites Endpoint using Google Search Grounding with fallback
  app.post("/api/research-competitors", async (req, res) => {
    try {
      const { businessName, websiteUrl, productsServices, targetAudienceDemographics, usp } = req.body;
      if (!businessName) {
        return res.status(400).json({ error: "Business name is required to research competitors." });
      }

      const client = getGeminiClient();
      const prompt = `Research and identify 3 real, active direct physical or online competitors and their active websites for this business:
Business Name: ${businessName}
Website: ${websiteUrl || 'Not provided'}
Core Products/Services: ${Array.isArray(productsServices) ? productsServices.join(", ") : productsServices || 'Not provided'}
Target Audience Demographics: ${targetAudienceDemographics || 'Not provided'}
Unique Selling Proposition (USP): ${usp || 'Not provided'}

Using Google Search, locate real, valid business competitor websites (they must have active domains, e.g. https://www.competitor.com).
For each competitor, provide:
1. Business Name
2. Dynamic, fully qualified website URL (verified live if possible)
3. A realistic analysis of what they do better than us (their digital/brand strengths, e.g. 'Strong social media influence' or 'Sleek on-demand ordering app').`;

      let response;
      try {
        response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            systemInstruction: "You are an elite market researcher. Use Google Search grounding to discover real, verified online competitors and their active websites.",
            tools: [{ googleSearch: {} }],
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                competitors: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING, description: "Real competitor business name" },
                      website: { type: Type.STRING, description: "Fully qualified URL of the competitor, e.g. https://www.competitor.com" },
                      whatTheyDoBetter: { type: Type.STRING, description: "A summary explaining what this competitor excels at or what makes their digital presence stand out, at least 10 characters." }
                    },
                    required: ["name", "website", "whatTheyDoBetter"]
                  },
                  description: "Array of exactly 3 direct competitors found via web research"
                }
              },
              required: ["competitors"]
            }
          }
        });
      } catch (searchError: any) {
        console.warn("Search Grounding failed or rate limited, falling back to offline generation:", searchError);
        
        // Fallback: Generate ultra-realistic competitor profiles based on model knowledge base
        response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: `Create profiles for 3 real-world or highly plausible direct competitors for this business:
Business Name: ${businessName}
Website: ${websiteUrl || 'Not provided'}
Products/Services: ${Array.isArray(productsServices) ? productsServices.join(", ") : productsServices || 'Not provided'}
Target Audience: ${targetAudienceDemographics || 'Not provided'}
USP: ${usp || 'Not provided'}

Include active website URLs for standard established businesses in this space, and explain their key advantages.`,
          config: {
            systemInstruction: "You are an elite market researcher. Generate 3 highly relevant competitors and their active websites representing real or realistic benchmarks in the industry.",
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                competitors: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING, description: "Relevant competitor business/brand name" },
                      website: { type: Type.STRING, description: "Valid typical domain suffix for the competitor, e.g. https://www.competitordomain.com" },
                      whatTheyDoBetter: { type: Type.STRING, description: "A highly realistic analysis of their competitive strength, e.g. 'Advanced SEO footprint or highly frictionless checkout flow'." }
                    },
                    required: ["name", "website", "whatTheyDoBetter"]
                  },
                  description: "Exactly 3 distinct competitors"
                }
              },
              required: ["competitors"]
            }
          }
        });
      }

      const responseText = response.text || "{}";
      const parsedData = JSON.parse(responseText);
      res.json(parsedData);
    } catch (error: any) {
      console.error("Competitor Research Error:", error);
      res.status(500).json({ error: error?.message || "Internal server error during competitor research." });
    }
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

  // Discovery & Consultation Strategic Playbook Generator
  app.post("/api/generate-strategy", async (req, res) => {
    try {
      const { businessDiscovery, digitalAudit, goalSetting, competitorLandscape, alignment } = req.body;
      
      const client = getGeminiClient();
      const prompt = `You are a world-class growth consulting partner. Generate an extremely comprehensive, tailored premium marketing and business acquisition strategy based on the following multi-dimensional onboarding discovery payload:

==================================================
1. BUSINESS DISCOVERY DETAILS:
- Business Name: ${businessDiscovery?.businessName || 'Unnamed Business'}
- Mission/Vision: ${businessDiscovery?.missionVision || 'Not specified'}
- Products/Services: ${businessDiscovery?.productsServices?.join(", ") || 'Not specified'}
- Target Audience Demographics: ${businessDiscovery?.targetAudienceDemographics || 'Not specified'}
- Target Audience Pain Points: ${businessDiscovery?.targetAudiencePainPoints || 'Not specified'}
- Unique Selling Proposition (USP): ${businessDiscovery?.usp || 'Not specified'}

2. DIGITAL AUDIT (SELF-ASSESSED):
- Website URL: ${digitalAudit?.websiteUrl || 'Not provided'}
- Social Media Handles: Facebook: ${digitalAudit?.socialHandles?.facebook || 'N/A'}, Instagram: ${digitalAudit?.socialHandles?.instagram || 'N/A'}, LinkedIn: ${digitalAudit?.socialHandles?.linkedin || 'N/A'}
- Ratings (out of 5):
  * Website Performance: ${digitalAudit?.selfAssessment?.websitePerformance || 0}/5
  * Content Consistency: ${digitalAudit?.selfAssessment?.contentConsistency || 0}/5
  * Past Paid Ads Success: ${digitalAudit?.selfAssessment?.pastAdsSuccess || 0}/5

3. GOAL SETTING (Growth targets):
- Short-term Goals: ${goalSetting?.shortTermGoals?.join(", ") || 'None'}
- Long-term Goals: ${goalSetting?.longTermGoals?.join(", ") || 'None'}
- KPI Focus Priorities: 
  * Cost Per Lead: ${goalSetting?.kpiFocus?.costPerLead ? 'YES' : 'NO'}
  * Conversion Rate: ${goalSetting?.kpiFocus?.conversionRate ? 'YES' : 'NO'}
  * Total Traffic: ${goalSetting?.kpiFocus?.totalTraffic ? 'YES' : 'NO'}

4. COMPETITOR LANDSCAPE:
- Competitor URLs: ${competitorLandscape?.competitorUrls?.filter(Boolean)?.join(", ") || 'None provided'}
- What Competitors Do Better: ${competitorLandscape?.competitorsBetterText || 'Not specified'}

5. ALIGNMENT (BUDGET & TIMELINE):
- Strategic Timeline: ${alignment?.timeline || 'Not specified'}
- Monthly Marketing Budget: LKR ${alignment?.monthlyBudgetLKR?.toLocaleString() || 'LKR 50,000'}
==================================================

Design a pristine market-beating strategic playbook. Make sure all recommendations and the timeline perfectly respect the chosen strategic timeline: ${alignment?.timeline} and the monthly budget limit of LKR ${alignment?.monthlyBudgetLKR?.toLocaleString()}. Format numerical ad spend breakdowns exclusively in Sri Lankan Rupees (LKR).`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are an elite, senior growth consultant and CMO. Your output must be hyper-customized, practical, highly metric-driven and tailored directly to Sri Lankan market conditions (LKR budgets) where applicable. Return the structured consultation document EXACTLY matching the response schema.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              brandBrief: {
                type: Type.STRING,
                description: "A professional, highly detailed, motivational diagnosis of the brand's primary stance, strengths, and leverage points based on the discovery data."
              },
              swotAnalysis: {
                type: Type.OBJECT,
                properties: {
                  strengths: { type: Type.ARRAY, items: { type: Type.STRING }, description: "4-5 specific internal strengths derived from their USP and products." },
                  weaknesses: { type: Type.ARRAY, items: { type: Type.STRING }, description: "4-5 self-audited weaknesses compared to the competitor urls." },
                  opportunities: { type: Type.ARRAY, items: { type: Type.STRING }, description: "4-5 high-impact growth channels or modern marketing opportunities." },
                  threats: { type: Type.ARRAY, items: { type: Type.STRING }, description: "4-5 external threats, industry changes, or competitor elements." }
                },
                required: ["strengths", "weaknesses", "opportunities", "threats"]
              },
              actionMilestones: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING, description: "Phase title, e.g. Phase 1: Setup & Landing Optimization" },
                    timeframe: { type: Type.STRING, description: "Exact timeframe, e.g. Days 1-10 or Week 1" },
                    priority: { type: Type.STRING, description: "Must be 'High', 'Medium', or 'Low'" },
                    steps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3-4 explicit actionable implementation steps" },
                    deliverables: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Visible results or deliverables, e.g. high-converting landing page structure" }
                  },
                  required: ["title", "timeframe", "priority", "steps", "deliverables"]
                },
                description: "Milestones split up logically over the user's chosen timeline of 30 days, 90 days, or 6 months."
              },
              contentRoadmap: {
                type: Type.OBJECT,
                properties: {
                  contentPillars: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 core content themes that resonate with their target audience pain points" },
                  socialPostIdeas: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        platform: { type: Type.STRING, description: "e.g. LinkedIn, Instagram, or Facebook" },
                        topic: { type: Type.STRING, description: "Content idea/topic narrative" },
                        hook: { type: Type.STRING, description: "Scroll-stopping first line proposal" },
                        visualBrief: { type: Type.STRING, description: "Brief visual directive for graphics or images" }
                      },
                      required: ["platform", "topic", "hook", "visualBrief"]
                    },
                    description: "3 highly structured social posts matching their channel list"
                  },
                  newsletterTemplate: {
                    type: Type.OBJECT,
                    properties: {
                      subjectLine: { type: Type.STRING, description: "Curiosity-sparking email subject line" },
                      structure: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Sequential content outline sections for the email" }
                    },
                    required: ["subjectLine", "structure"]
                  }
                },
                required: ["contentPillars", "socialPostIdeas", "newsletterTemplate"]
              },
              competitorPlaybook: {
                type: Type.OBJECT,
                properties: {
                  gapsIdentified: { type: Type.ARRAY, items: { type: Type.STRING }, description: "What competitors are missing or doing poorly (e.g. slow websites, lack of personalization)" },
                  tacticalRecommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Counter-strategies to stand tall against competitors" }
                },
                required: ["gapsIdentified", "tacticalRecommendations"]
              },
              budgetAllocation: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    channel: { type: Type.STRING, description: "e.g., Meta Reels Ads, Google Search Intention, Content Production" },
                    percentage: { type: Type.INTEGER, description: "Ad spend allocation percentage out of 100" },
                    estimatedCostLKR: { type: Type.STRING, description: "Amount of LKR corresponding to this percentage" },
                    rationale: { type: Type.STRING, description: "Why this channel is prioritised for their specific goals" }
                  },
                  required: ["channel", "percentage", "estimatedCostLKR", "rationale"]
                },
                description: "Granular channel-by-channel allocation of their specific LKR budget limit."
              },
              kpiPlaybook: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    metric: { type: Type.STRING, description: "The specific KPI to trace" },
                    targetBenchmark: { type: Type.STRING, description: "Target index benchmark suited for their LKR spend level" },
                    trackingMethod: { type: Type.STRING, description: "How they can instrument and monitor this target measure" }
                  },
                  required: ["metric", "targetBenchmark", "trackingMethod"]
                }
              }
            },
            required: ["brandBrief", "swotAnalysis", "actionMilestones", "contentRoadmap", "competitorPlaybook", "budgetAllocation", "kpiPlaybook"]
          }
        }
      });

      const responseText = response.text || "{}";
      const parsedData = JSON.parse(responseText);
      res.json(parsedData);
    } catch (error: any) {
      console.error("Discovery Strategy Generation Error:", error);
      res.status(500).json({ error: error?.message || "Internal server error during discovery strategy generation." });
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
