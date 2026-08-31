export interface HeroContent {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  hudCoordinates: string;
  hudStructuralSystem: string;
  hudCompletionYear: string;
  hudBimPhase: string;
}

export interface IntroContent {
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  headlineLine3: string;
  headlineLine4: string;
  body: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  suffix?: string;
  description: string;
}

export interface ProcessStage {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface TechHighlight {
  id: string;
  title: string;
  tag: string;
  description: string;
  metrics: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  milestone?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  image: string;
  order: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  project: string;
}

export interface CTAContent {
  headline: string;
  subheadline: string;
  primaryButtonText: string;
  primaryButtonLink?: string;
  secondaryButtonText: string;
  secondaryButtonLink?: string;
}
