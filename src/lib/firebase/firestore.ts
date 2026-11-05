import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  onSnapshot,
} from 'firebase/firestore';
import { db, auth } from './client';
import { Project, ProjectStatus } from '../types/project';
import { Service } from '../types/service';
import { ContactMessage, MessageStatus } from '../types/message';
import { SiteSettings, NavigationItem } from '../types/settings';
import { HeroContent, IntroContent, StatItem, ProcessStage, TechHighlight, TimelineEvent, TeamMember, Testimonial, CTAContent } from '../types/content';
import { ActivityLog, ActivityAction, MediaItem, EmailTemplate, AdminUser } from '../types/activity';
import {
  INITIAL_PROJECTS,
  INITIAL_SERVICES,
  INITIAL_HERO_CONTENT,
  INITIAL_INTRO_CONTENT,
  INITIAL_STATS,
  INITIAL_PROCESS_STAGES,
  INITIAL_TECH_HIGHLIGHTS,
  INITIAL_TIMELINE,
  INITIAL_TEAM,
  INITIAL_TESTIMONIALS,
  INITIAL_CTA_CONTENT,
  INITIAL_SITE_SETTINGS,
  INITIAL_NAVIGATION,
  INITIAL_MESSAGES,
  INITIAL_ACTIVITY_LOGS,
  INITIAL_MEDIA,
  INITIAL_EMAIL_TEMPLATES,
} from '../initial-data';

// Local in-memory repository store for ultra-fast instant hydration and fallback
let localProjects: Project[] = [...INITIAL_PROJECTS];
let localServices: Service[] = [...INITIAL_SERVICES];
let localMessages: ContactMessage[] = [...INITIAL_MESSAGES];
let localSettings: SiteSettings = { ...INITIAL_SITE_SETTINGS };
let localNavigation: NavigationItem[] = [...INITIAL_NAVIGATION];
let localActivityLogs: ActivityLog[] = [...INITIAL_ACTIVITY_LOGS];
let localMedia: MediaItem[] = [...INITIAL_MEDIA];
let localEmailTemplates: EmailTemplate[] = [...INITIAL_EMAIL_TEMPLATES];
let localContent: Record<string, any> = {
  hero: INITIAL_HERO_CONTENT,
  intro: INITIAL_INTRO_CONTENT,
  stats: INITIAL_STATS,
  process: INITIAL_PROCESS_STAGES,
  technology: INITIAL_TECH_HIGHLIGHTS,
  timeline: INITIAL_TIMELINE,
  team: INITIAL_TEAM,
  testimonials: INITIAL_TESTIMONIALS,
  cta: INITIAL_CTA_CONTENT,
};

// ==================== PROJECTS ====================

export async function getProjects(): Promise<Project[]> {
  try {
    if (!db) return localProjects;
    const colRef = collection(db, 'projects');
    const snapshot = await getDocs(colRef);
    if (!snapshot.empty) {
      const items = snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() } as Project))
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      localProjects = items;
      return items;
    }
  } catch (err) {
    console.warn('Firestore fetch projects notice:', err);
  }
  return localProjects;
}

export async function getPublishedProjects(): Promise<Project[]> {
  try {
    if (!db) return localProjects.filter((p) => p.status === 'PUBLISHED');
    const colRef = collection(db, 'projects');
    const snapshot = await getDocs(colRef);
    if (!snapshot.empty) {
      const items = snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() } as Project))
        .filter((p) => p.status === 'PUBLISHED' || !p.status)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      localProjects = items;
      return items;
    }
  } catch (err) {
    console.warn('Firestore getPublishedProjects notice:', err);
  }
  return localProjects.filter((p) => p.status === 'PUBLISHED');
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    if (!db) return localProjects.find((p) => p.slug === slug) || null;
    const colRef = collection(db, 'projects');
    const q = query(colRef, where('slug', '==', slug), limit(1));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as Project;
    }
  } catch (err) {
    console.warn('Firestore getProjectBySlug notice:', err);
  }
  return localProjects.find((p) => p.slug === slug) || null;
}

export async function getProjectById(id: string): Promise<Project | null> {
  try {
    if (!db) return localProjects.find((p) => p.id === id) || null;
    const docRef = doc(db, 'projects', id);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() } as Project;
    }
  } catch (err) {
    console.warn('Firestore getProjectById notice:', err);
  }
  return localProjects.find((p) => p.id === id) || null;
}

export async function createProject(project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Promise<Project> {
  const now = new Date().toISOString();
  const id = `proj-${Date.now()}-${project.slug.slice(0, 10)}`;
  const newProject: Project = {
    ...project,
    id,
    createdAt: now,
    updatedAt: now,
  };

  try {
    if (db) {
      const docRef = doc(db, 'projects', id);
      await setDoc(docRef, newProject);
    }
  } catch (err) {
    console.warn('Firestore createProject notice:', err);
  }

  localProjects = [newProject, ...localProjects];
  await logActivity('PROJECT_CREATED', 'project', id, project.name, `Created project ${project.name}`);
  return newProject;
}

export async function updateProject(id: string, updates: Partial<Project>): Promise<Project> {
  const now = new Date().toISOString();
  const existing = localProjects.find((p) => p.id === id);
  const updated: Project = {
    ...(existing || {} as Project),
    ...updates,
    id,
    updatedAt: now,
  };

  try {
    if (db) {
      const docRef = doc(db, 'projects', id);
      await updateDoc(docRef, { ...updates, updatedAt: now });
    }
  } catch (err) {
    console.warn('Firestore updateProject notice:', err);
  }

  localProjects = localProjects.map((p) => (p.id === id ? updated : p));
  await logActivity('PROJECT_UPDATED', 'project', id, updated.name, `Updated project details for ${updated.name}`);
  return updated;
}

export async function deleteProject(id: string): Promise<void> {
  const project = localProjects.find((p) => p.id === id);
  try {
    if (db) {
      const docRef = doc(db, 'projects', id);
      await deleteDoc(docRef);
    }
  } catch (err) {
    console.warn('Firestore deleteProject notice:', err);
  }

  localProjects = localProjects.filter((p) => p.id !== id);
  await logActivity('PROJECT_DELETED', 'project', id, project?.name || id, `Deleted project ${project?.name || id}`);
}

// ==================== SERVICES ====================

export async function getServices(): Promise<Service[]> {
  try {
    if (!db) return localServices;
    const colRef = collection(db, 'services');
    const snapshot = await getDocs(colRef);
    if (!snapshot.empty) {
      const items = snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() } as Service))
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      const hasVik = items.some((s) => s.slug === 'water-sewage-infrastructure' || s.name.includes('ВиК'));
      if (!hasVik) {
        return localServices;
      }
      localServices = items;
      return items;
    }
  } catch (err) {
    console.warn('Firestore getServices notice:', err);
  }
  return localServices;
}

export async function getPublishedServices(): Promise<Service[]> {
  try {
    if (!db) return localServices.filter((s) => s.published !== false);
    const colRef = collection(db, 'services');
    const snapshot = await getDocs(colRef);
    if (!snapshot.empty) {
      const items = snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() } as Service))
        .filter((s) => s.published !== false)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      const hasVik = items.some((s) => s.slug === 'water-sewage-infrastructure' || s.name.includes('ВиК'));
      if (!hasVik) {
        return localServices.filter((s) => s.published !== false);
      }
      localServices = items;
      return items;
    }
  } catch (err) {
    console.warn('Firestore getPublishedServices notice:', err);
  }
  return localServices.filter((s) => s.published !== false);
}

export async function getServiceById(id: string): Promise<Service | null> {
  try {
    if (!db) return localServices.find((s) => s.id === id) || null;
    const docRef = doc(db, 'services', id);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() } as Service;
    }
  } catch (err) {
    console.warn('Firestore getServiceById notice:', err);
  }
  return localServices.find((s) => s.id === id) || null;
}

export async function createService(service: Omit<Service, 'id' | 'createdAt' | 'updatedAt'>): Promise<Service> {
  const now = new Date().toISOString();
  const id = `srv-${Date.now()}`;
  const newService: Service = {
    ...service,
    id,
    createdAt: now,
    updatedAt: now,
  };

  try {
    if (db) {
      const docRef = doc(db, 'services', id);
      await setDoc(docRef, newService);
    }
  } catch (err) {
    console.warn('Firestore createService notice:', err);
  }

  localServices = [...localServices, newService];
  await logActivity('SERVICE_CREATED', 'service', id, service.name, `Created service ${service.name}`);
  return newService;
}

export async function updateService(id: string, updates: Partial<Service>): Promise<Service> {
  const now = new Date().toISOString();
  const existing = localServices.find((s) => s.id === id);
  const updated: Service = {
    ...(existing || {} as Service),
    ...updates,
    id,
    updatedAt: now,
  };

  try {
    if (db) {
      const docRef = doc(db, 'services', id);
      await updateDoc(docRef, { ...updates, updatedAt: now });
    }
  } catch (err) {
    console.warn('Firestore updateService notice:', err);
  }

  localServices = localServices.map((s) => (s.id === id ? updated : s));
  await logActivity('SERVICE_UPDATED', 'service', id, updated.name, `Updated service ${updated.name}`);
  return updated;
}

export async function deleteService(id: string): Promise<void> {
  const service = localServices.find((s) => s.id === id);
  try {
    if (db) {
      const docRef = doc(db, 'services', id);
      await deleteDoc(docRef);
    }
  } catch (err) {
    console.warn('Firestore deleteService notice:', err);
  }

  localServices = localServices.filter((s) => s.id !== id);
  await logActivity('SERVICE_DELETED', 'service', id, service?.name || id, `Deleted service ${service?.name || id}`);
}

// ==================== CONTACT MESSAGES ====================

export async function submitContactMessage(messageData: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>): Promise<ContactMessage> {
  const now = new Date().toISOString();
  const id = `msg-${Date.now()}`;
  const newMessage: ContactMessage = {
    ...messageData,
    id,
    status: 'NEW',
    createdAt: now,
  };

  try {
    if (db) {
      const docRef = doc(db, 'contactMessages', id);
      await setDoc(docRef, newMessage);
    }
  } catch (err) {
    console.warn('Firestore submitContactMessage notice:', err);
  }

  localMessages = [newMessage, ...localMessages];
  return newMessage;
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  try {
    if (!db) return localMessages;
    const colRef = collection(db, 'contactMessages');
    const q = query(colRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as ContactMessage));
      localMessages = items;
      return items;
    }
  } catch (err) {
    console.warn('Firestore getContactMessages notice:', err);
  }
  return localMessages;
}

export async function getMessageById(id: string): Promise<ContactMessage | null> {
  try {
    if (!db) return localMessages.find((m) => m.id === id) || null;
    const docRef = doc(db, 'contactMessages', id);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() } as ContactMessage;
    }
  } catch (err) {
    console.warn('Firestore getMessageById notice:', err);
  }
  return localMessages.find((m) => m.id === id) || null;
}

export async function updateMessageStatus(id: string, status: MessageStatus, adminNotes?: string): Promise<ContactMessage> {
  const now = new Date().toISOString();
  const existing = localMessages.find((m) => m.id === id);
  const updates: Partial<ContactMessage> = {
    status,
    updatedAt: now,
    ...(status === 'READ' && !existing?.readAt ? { readAt: now } : {}),
    ...(status === 'REPLIED' ? { repliedAt: now } : {}),
    ...(adminNotes !== undefined ? { adminNotes } : {}),
  };

  const updated: ContactMessage = {
    ...(existing || {} as ContactMessage),
    ...updates,
    id,
  };

  try {
    if (db) {
      const docRef = doc(db, 'contactMessages', id);
      await updateDoc(docRef, updates);
    }
  } catch (err) {
    console.warn('Firestore updateMessageStatus notice:', err);
  }

  localMessages = localMessages.map((m) => (m.id === id ? updated : m));
  await logActivity('MESSAGE_STATUS_CHANGED', 'message', id, updated.name, `Updated status to ${status}`);
  return updated;
}

export async function deleteMessage(id: string): Promise<void> {
  const msg = localMessages.find((m) => m.id === id);
  try {
    if (db) {
      const docRef = doc(db, 'contactMessages', id);
      await deleteDoc(docRef);
    }
  } catch (err) {
    console.warn('Firestore deleteMessage notice:', err);
  }

  localMessages = localMessages.filter((m) => m.id !== id);
  await logActivity('MESSAGE_DELETED', 'message', id, msg?.name || id, `Deleted inquiry from ${msg?.name || id}`);
}

// ==================== SITE SETTINGS ====================

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    if (!db) return localSettings;
    const docRef = doc(db, 'siteSettings', 'global');
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      localSettings = snap.data() as SiteSettings;
      return localSettings;
    }
  } catch (err) {
    console.warn('Firestore getSiteSettings notice:', err);
  }
  return localSettings;
}

export async function updateSiteSettings(updates: Partial<SiteSettings>): Promise<SiteSettings> {
  const updated: SiteSettings = {
    ...localSettings,
    ...updates,
  };

  try {
    if (db) {
      const docRef = doc(db, 'siteSettings', 'global');
      await setDoc(docRef, updated, { merge: true });
    }
  } catch (err) {
    console.warn('Firestore updateSiteSettings notice:', err);
  }

  localSettings = updated;
  await logActivity('SETTINGS_UPDATED', 'settings', 'global', 'Global Settings', 'Updated global site settings');
  return updated;
}

// ==================== NAVIGATION ====================

export async function getNavigationItems(): Promise<NavigationItem[]> {
  try {
    if (!db) return localNavigation;
    const colRef = collection(db, 'navigation');
    const q = query(colRef, orderBy('order', 'asc'));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as NavigationItem));
      localNavigation = items;
      return items;
    }
  } catch (err) {
    console.warn('Firestore getNavigationItems notice:', err);
  }
  return localNavigation;
}

export async function saveNavigationItems(items: NavigationItem[]): Promise<void> {
  localNavigation = [...items];
  try {
    if (db) {
      for (const item of items) {
        const docRef = doc(db, 'navigation', item.id);
        await setDoc(docRef, item);
      }
    }
  } catch (err) {
    console.warn('Firestore saveNavigationItems notice:', err);
  }
  await logActivity('SETTINGS_UPDATED', 'settings', 'navigation', 'Navigation Menu', 'Updated navigation items');
}

// ==================== STRUCTURED CONTENT ====================

export async function getContentSection<T>(sectionKey: string, fallback: T): Promise<T> {
  try {
    if (!db) {
      const cached = localContent[sectionKey];
      if (Array.isArray(fallback)) {
        if (Array.isArray(cached) && cached.length > 0) return cached as T;
        if (cached && typeof cached === 'object') {
          if (Array.isArray((cached as any).items)) return (cached as any).items as T;
          const vals = Object.values(cached);
          if (vals.length > 0) return vals as unknown as T;
        }
        return fallback;
      }
      return (cached as T) || fallback;
    }
    const docRef = doc(db, 'content', sectionKey);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      const rawData = snap.data();
      if (Array.isArray(fallback)) {
        let arr: any[] = [];
        if (Array.isArray(rawData)) {
          arr = rawData;
        } else if (rawData && Array.isArray((rawData as any).items)) {
          arr = (rawData as any).items;
        } else if (rawData && typeof rawData === 'object') {
          arr = Object.values(rawData);
        }
        if (Array.isArray(arr) && arr.length > 0) {
          localContent[sectionKey] = arr;
          return arr as unknown as T;
        }
        return fallback;
      }
      localContent[sectionKey] = rawData;
      return rawData as T;
    }
  } catch (err) {
    console.warn(`Firestore getContentSection (${sectionKey}) notice:`, err);
  }
  return fallback;
}

export async function updateContentSection<T extends object>(sectionKey: string, data: T): Promise<T> {
  localContent[sectionKey] = data;
  try {
    if (db) {
      const docRef = doc(db, 'content', sectionKey);
      await setDoc(docRef, data);
    }
  } catch (err) {
    console.warn(`Firestore updateContentSection (${sectionKey}) notice:`, err);
  }
  await logActivity('CONTENT_UPDATED', 'content', sectionKey, sectionKey.toUpperCase(), `Updated CMS content for ${sectionKey}`);
  return data;
}

// ==================== ACTIVITY AUDIT LOG ====================

export async function logActivity(
  action: ActivityAction,
  entityType: ActivityLog['entityType'],
  entityId?: string,
  entityName?: string,
  details?: string
): Promise<ActivityLog> {
  let currentUid = 'admin-master';
  let currentEmail = 'admin@sigmaconstruction.com';

  if (auth && auth.currentUser) {
    currentUid = auth.currentUser.uid;
    const displayName = auth.currentUser.displayName;
    const email = auth.currentUser.email || 'admin@sigmaconstruction.com';
    currentEmail = displayName ? `${displayName} (${email})` : email;
  } else if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('sigma_admin_current');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed?.displayName) {
          currentEmail = `${parsed.displayName} (${parsed.email || 'admin@sigmaconstruction.com'})`;
          currentUid = parsed.uid || currentUid;
        }
      } catch {}
    }
  }

  const log: ActivityLog = {
    id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    adminUid: currentUid,
    adminEmail: currentEmail,
    action,
    entityType,
    entityId,
    entityName,
    details,
    timestamp: new Date().toISOString(),
  };

  localActivityLogs = [log, ...localActivityLogs].slice(0, 100);

  try {
    if (db) {
      const docRef = doc(db, 'activityLogs', log.id);
      await setDoc(docRef, log);
    }
  } catch (err) {
    // Non-blocking log
  }

  return log;
}

export async function getActivityLogs(): Promise<ActivityLog[]> {
  try {
    if (!db) return localActivityLogs;
    const colRef = collection(db, 'activityLogs');
    const q = query(colRef, orderBy('timestamp', 'desc'), limit(50));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as ActivityLog));
      localActivityLogs = items;
      return items;
    }
  } catch (err) {
    console.warn('Firestore getActivityLogs notice:', err);
  }
  return localActivityLogs;
}

// ==================== ADMIN PROFILE ====================

export async function getAdminProfile(uid: string): Promise<AdminUser | null> {
  try {
    if (db && uid) {
      const docRef = doc(db, 'admins', uid);
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        return snap.data() as AdminUser;
      }
    }
  } catch (err) {
    console.warn('Firestore getAdminProfile notice:', err);
  }

  if (typeof window !== 'undefined' && uid) {
    const saved = localStorage.getItem(`sigma_admin_${uid}`);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {}
    }
  }
  return null;
}

export async function saveAdminProfile(profile: AdminUser): Promise<AdminUser> {
  try {
    if (db && profile.uid) {
      const docRef = doc(db, 'admins', profile.uid);
      await setDoc(docRef, profile, { merge: true });
    }
  } catch (err) {
    console.warn('Firestore saveAdminProfile notice:', err);
  }

  if (typeof window !== 'undefined' && profile.uid) {
    localStorage.setItem(`sigma_admin_${profile.uid}`, JSON.stringify(profile));
    localStorage.setItem('sigma_admin_current', JSON.stringify(profile));
  }

  await logActivity('SETTINGS_UPDATED', 'settings', profile.uid, profile.displayName, `Admin profile updated for ${profile.displayName}`);
  return profile;
}

// ==================== MEDIA LIBRARY ====================

export async function getMediaItems(): Promise<MediaItem[]> {
  try {
    if (!db) return localMedia;
    const colRef = collection(db, 'media');
    const q = query(colRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as MediaItem));
    }
  } catch (err) {
    console.warn('Firestore getMediaItems notice:', err);
  }
  return localMedia;
}

export async function addMediaItem(item: Omit<MediaItem, 'id' | 'createdAt'>): Promise<MediaItem> {
  const id = `med-${Date.now()}`;
  const newItem: MediaItem = {
    ...item,
    id,
    createdAt: new Date().toISOString(),
  };

  try {
    if (db) {
      const docRef = doc(db, 'media', id);
      await setDoc(docRef, newItem);
    }
  } catch (err) {
    console.warn('Firestore addMediaItem notice:', err);
  }

  localMedia = [newItem, ...localMedia];
  await logActivity('MEDIA_UPLOADED', 'media', id, newItem.filename, `Uploaded media ${newItem.filename}`);
  return newItem;
}

export async function deleteMediaItem(id: string): Promise<void> {
  const media = localMedia.find((m) => m.id === id);
  try {
    if (db) {
      const docRef = doc(db, 'media', id);
      await deleteDoc(docRef);
    }
  } catch (err) {
    console.warn('Firestore deleteMediaItem notice:', err);
  }

  localMedia = localMedia.filter((m) => m.id !== id);
  await logActivity('MEDIA_DELETED', 'media', id, media?.filename || id, `Deleted media item ${media?.filename || id}`);
}

// ==================== EMAIL TEMPLATES ====================

export async function getEmailTemplates(): Promise<EmailTemplate[]> {
  return localEmailTemplates;
}

export async function updateEmailTemplate(id: string, updates: Partial<EmailTemplate>): Promise<EmailTemplate> {
  const existing = localEmailTemplates.find((t) => t.id === id);
  const updated: EmailTemplate = {
    ...(existing || {} as EmailTemplate),
    ...updates,
    id,
    updatedAt: new Date().toISOString(),
  };
  localEmailTemplates = localEmailTemplates.map((t) => (t.id === id ? updated : t));
  await logActivity('EMAIL_TEMPLATE_UPDATED', 'template', id, updated.name, `Updated template ${updated.name}`);
  return updated;
}

