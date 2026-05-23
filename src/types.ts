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
