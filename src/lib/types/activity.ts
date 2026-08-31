export type ActivityAction =
  | 'LOGIN'
  | 'LOGOUT'
  | 'PROJECT_CREATED'
  | 'PROJECT_UPDATED'
  | 'PROJECT_DELETED'
  | 'PROJECT_PUBLISHED'
  | 'PROJECT_UNPUBLISHED'
  | 'PROJECT_ARCHIVED'
  | 'SERVICE_CREATED'
  | 'SERVICE_UPDATED'
  | 'SERVICE_DELETED'
  | 'MESSAGE_READ'
  | 'MESSAGE_STATUS_CHANGED'
  | 'MESSAGE_ARCHIVED'
  | 'MESSAGE_DELETED'
  | 'CONTENT_UPDATED'
  | 'SETTINGS_UPDATED'
  | 'MEDIA_UPLOADED'
  | 'MEDIA_DELETED'
  | 'EMAIL_TEMPLATE_UPDATED';

export interface ActivityLog {
  id: string;
  adminUid: string;
  adminEmail: string;
  action: ActivityAction;
  entityType: 'project' | 'service' | 'message' | 'content' | 'settings' | 'media' | 'auth' | 'template';
  entityId?: string;
  entityName?: string;
  details?: string;
  timestamp: string;
}

export interface MediaItem {
  id: string;
  filename: string;
  storagePath: string;
  downloadUrl: string;
  mimeType: string;
  size: number;
  width?: number;
  height?: number;
  folder: string;
  uploadedBy: string;
  createdAt: string;
}

export interface AdminUser {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin';
  photoURL?: string;
  active: boolean;
  createdAt: string;
  lastLoginAt: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  key: 'CONTACT_FORM_NOTIFICATION' | 'CONTACT_FORM_CONFIRMATION' | 'PROJECT_INQUIRY' | 'ADMIN_INVITATION' | 'PASSWORD_RESET';
  subject: string;
  heading: string;
  body: string;
  footer: string;
  variables: string[];
  updatedAt: string;
}
