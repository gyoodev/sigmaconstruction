export type MessageStatus = 'NEW' | 'READ' | 'IN_PROGRESS' | 'REPLIED' | 'ARCHIVED';

export type InquiryProjectType =
  | 'RoadConstruction'
  | 'Excavation'
  | 'Asphalting'
  | 'VerticalPlanning'
  | 'UndergroundInfrastructure'
  | 'Infrastructure'
  | 'Residential'
  | 'Commercial'
  | 'Industrial'
  | 'Renovation'
  | 'Other';

export interface ContactMessage {
  id: string;
  name: string;
  company?: string;
  email: string;
  phone?: string;
  projectType: InquiryProjectType;
  estimatedBudget?: string;
  message: string;
  status: MessageStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt?: string;
  readAt?: string;
  repliedAt?: string;
}
