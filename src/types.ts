export interface BusinessDiscoveryData {
  businessName: string;
  missionVision: string;
  productsServices: string[];
  targetAudienceDemographics: string;
  targetAudiencePainPoints: string;
  usp: string;
}

export interface DigitalAuditData {
  websiteUrl: string;
  socialHandles: {
    facebook: string;
    instagram: string;
    linkedin: string;
  };
  selfAssessment: {
    websitePerformance: number; // 1-5
    contentConsistency: number; // 1-5
    pastAdsSuccess: number; // 1-5
  };
}

export interface GoalSettingData {
  shortTermGoals: string[]; // Options: "Generate Leads", "Boost Sales", "Foot Traffic"
  longTermGoals: string[]; // Options: "Brand Authority", "Market Expansion", "Retention"
  kpiFocus: {
    costPerLead: boolean;
    conversionRate: boolean;
    totalTraffic: boolean;
  };
}

export interface CompetitorLandscapeData {
  competitorUrls: string[]; // Up to 3 direct competitor URLs
  competitorsBetterText: string;
}

export interface AlignmentData {
  timeline: '30 days' | '90 days' | '6 months';
  monthlyBudgetLKR: number; // range LKR 50,000 to LKR 2,000,000
}

export interface WizardState {
  businessDiscovery: BusinessDiscoveryData;
  digitalAudit: DigitalAuditData;
  goalSetting: GoalSettingData;
  competitorLandscape: CompetitorLandscapeData;
  alignment: AlignmentData;
}

export interface GeneratedStrategy {
  brandBrief: string;
  swotAnalysis: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  actionMilestones: {
    title: string;
    timeframe: string;
    priority: 'High' | 'Medium' | 'Low';
    steps: string[];
    deliverables: string[];
  }[];
  contentRoadmap: {
    contentPillars: string[];
    socialPostIdeas: {
      platform: string;
      topic: string;
      hook: string;
      visualBrief: string;
    }[];
    newsletterTemplate: {
      subjectLine: string;
      structure: string[];
    };
  };
  competitorPlaybook: {
    gapsIdentified: string[];
    tacticalRecommendations: string[];
  };
  budgetAllocation: {
    channel: string;
    percentage: number;
    estimatedCostLKR: string;
    rationale: string;
  }[];
  kpiPlaybook: {
    metric: string;
    targetBenchmark: string;
    trackingMethod: string;
  }[];
}

export interface SwotData {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
  competitorBrief: string;
}

export interface WeekPlan {
  weekNumber: number;
  focus: string;
  actions: string[];
  kpis: string[];
}

export interface StrategyData {
  executiveSummary: string;
  weeks: WeekPlan[];
}

export interface SocialPost {
  postNumber: number;
  platform: string;
  copy: string;
  imageDescription: string;
  hashtags: string[];
}

export interface EmailNewsletter {
  emailNumber: number;
  subjectLine: string;
  hook: string;
  bodySegments: string[];
  callToAction: string;
}

export interface ContentData {
  socialPosts: SocialPost[];
  emails: EmailNewsletter[];
}

export interface AdVariation {
  variationNumber: number;
  headline: string;
  primaryText: string;
  description: string;
}

export interface AudienceTargeting {
  ageRange: string;
  interests: string[];
  locations: string[];
  parametersDescription: string;
}

export interface CampaignData {
  adVariations: AdVariation[];
  audienceTargeting: AudienceTargeting;
}

export type ActiveSection = 'setup' | 'strategist' | 'content' | 'campaign' | 'analytics';

export interface ClientProfile {
  id: string;
  businessName: string;
  website: string;
  competitors: string[];
  primaryGoal: string;
  budget: string;
  targetPlatform: string;
  
  // Discovery questionnaire fields
  industry: string;
  brandVoice: string;
  offerings: string;
  painPoints: string;
  
  // Output states
  swotData: SwotData | null;
  strategyData: StrategyData | null;
  contentData: ContentData | null;
  campaignData: CampaignData | null;
}
