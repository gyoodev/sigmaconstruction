export interface NavigationItem {
  id: string;
  label: string;
  url: string;
  openInNewTab: boolean;
  visible: boolean;
  order: number;
}

export interface SiteSettings {
  // General
  siteName: string;
  tagline: string;
  supportingPhrase: string;
  siteDescription: string;
  logoText: string;
  favicon?: string;
  maintenanceMode: boolean;

  // Contact Info
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  googleMapsUrl?: string;

  // Social Links
  instagramUrl?: string;
  facebookUrl?: string;
  linkedinUrl?: string;
  youtubeUrl?: string;

  // SEO Defaults
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  defaultOgImage?: string;
  googleVerification?: string;

  // Analytics & Tracking
  googleAnalyticsId?: string;
  googleTagManagerId?: string;

  // Legal
  privacyPolicy: string;
  termsOfService: string;
  cookiePolicy: string;
}
