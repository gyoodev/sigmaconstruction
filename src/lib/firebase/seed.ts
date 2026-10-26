import { doc, setDoc, deleteDoc, collection, getDocs, writeBatch } from 'firebase/firestore';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { db, auth } from './client';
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

export interface SeedResult {
  success: boolean;
  message: string;
  collectionsSeeded: {
    projects: number;
    services: number;
    siteSettings: number;
    navigation: number;
    content: number;
    contactMessages: number;
    activityLogs: number;
    media: number;
    emailTemplates: number;
    admins: number;
  };
  adminUserCreated?: {
    email: string;
    uid: string;
    role: string;
  };
  errors?: string[];
}

export async function seedFirestoreDatabase(options?: {
  adminEmail?: string;
  adminPassword?: string;
}): Promise<SeedResult> {
  const errors: string[] = [];
  const counts = {
    projects: 0,
    services: 0,
    siteSettings: 0,
    navigation: 0,
    content: 0,
    contactMessages: 0,
    activityLogs: 0,
    media: 0,
    emailTemplates: 0,
    admins: 0,
  };

  if (!db) {
    return {
      success: false,
      message: 'Firestore is not initialized. Please check your Firebase configuration.',
      collectionsSeeded: counts,
      errors: ['Firebase DB client unavailable'],
    };
  }

  const adminEmail = options?.adminEmail || 'admin@sigmaconstruction.com';
  const adminPassword = options?.adminPassword || 'SigmaAdmin2026!';
  let adminUid = 'admin-master-uid';

  // 1. Create or Authenticate Admin User in Firebase Auth
  if (auth) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, adminEmail, adminPassword);
      adminUid = userCredential.user.uid;
      console.log(`[Seed] Created new admin user: ${adminEmail} (UID: ${adminUid})`);
    } catch (authError: any) {
      if (authError.code === 'auth/email-already-in-use') {
        try {
          const loginCredential = await signInWithEmailAndPassword(auth, adminEmail, adminPassword);
          adminUid = loginCredential.user.uid;
          console.log(`[Seed] Admin user already exists, logged in: ${adminEmail} (UID: ${adminUid})`);
        } catch (loginErr: any) {
          console.warn(`[Seed] Admin user exists, using deterministic UID: ${loginErr.message}`);
        }
      } else {
        console.warn(`[Seed] Auth notice: ${authError.message}`);
        errors.push(`Auth: ${authError.message}`);
      }
    }
  }

  // 2. Insert Admin Document into `admins` and `users`
  try {
    const adminDoc = {
      uid: adminUid,
      email: adminEmail,
      displayName: 'Master Administrator',
      role: 'admin',
      active: true,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
      permissions: ['ALL'],
    };

    await setDoc(doc(db, 'admins', adminUid), adminDoc, { merge: true });
    await setDoc(doc(db, 'admins', 'admin-master'), adminDoc, { merge: true });
    await setDoc(doc(db, 'users', adminUid), adminDoc, { merge: true });
    counts.admins = 1;
  } catch (err: any) {
    console.error('[Seed] Error creating admin doc in Firestore:', err);
    errors.push(`Admin Document: ${err.message}`);
  }

  // 3. Insert Site Settings (siteSettings/global)
  try {
    await setDoc(doc(db, 'siteSettings', 'global'), INITIAL_SITE_SETTINGS, { merge: true });
    counts.siteSettings = 1;
  } catch (err: any) {
    console.error('[Seed] Error inserting siteSettings:', err);
    errors.push(`Site Settings: ${err.message}`);
  }

  // 4. Insert Navigation Items
  try {
    for (const item of INITIAL_NAVIGATION) {
      await setDoc(doc(db, 'navigation', item.id), item, { merge: true });
      counts.navigation++;
    }
  } catch (err: any) {
    console.error('[Seed] Error inserting navigation:', err);
    errors.push(`Navigation: ${err.message}`);
  }

  // 5. Insert Structured CMS Content (content/{sectionKey})
  try {
    const contentSections: Record<string, any> = {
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

    for (const [key, data] of Object.entries(contentSections)) {
      await setDoc(doc(db, 'content', key), { ...data }, { merge: true });
      counts.content++;
    }
  } catch (err: any) {
    console.error('[Seed] Error inserting content sections:', err);
    errors.push(`Content: ${err.message}`);
  }

  // 6. Clean up old projects & Insert New Road / Excavation Projects
  try {
    const existingProjectsSnap = await getDocs(collection(db, 'projects'));
    for (const d of existingProjectsSnap.docs) {
      await deleteDoc(d.ref);
    }
    for (const project of INITIAL_PROJECTS) {
      await setDoc(doc(db, 'projects', project.id), project, { merge: true });
      counts.projects++;
    }
  } catch (err: any) {
    console.error('[Seed] Error inserting projects:', err);
    errors.push(`Projects: ${err.message}`);
  }

  // 7. Clean up old services & Insert New Road / Earthmoving Services
  try {
    const existingServicesSnap = await getDocs(collection(db, 'services'));
    for (const d of existingServicesSnap.docs) {
      await deleteDoc(d.ref);
    }
    for (const service of INITIAL_SERVICES) {
      await setDoc(doc(db, 'services', service.id), service, { merge: true });
      counts.services++;
    }
  } catch (err: any) {
    console.error('[Seed] Error inserting services:', err);
    errors.push(`Services: ${err.message}`);
  }

  // 8. Insert Contact Messages
  try {
    for (const msg of INITIAL_MESSAGES) {
      await setDoc(doc(db, 'contactMessages', msg.id), msg, { merge: true });
      counts.contactMessages++;
    }
  } catch (err: any) {
    console.error('[Seed] Error inserting contactMessages:', err);
    errors.push(`Contact Messages: ${err.message}`);
  }

  // 9. Insert Activity Logs
  try {
    for (const log of INITIAL_ACTIVITY_LOGS) {
      await setDoc(doc(db, 'activityLogs', log.id), log, { merge: true });
      counts.activityLogs++;
    }
  } catch (err: any) {
    console.error('[Seed] Error inserting activityLogs:', err);
    errors.push(`Activity Logs: ${err.message}`);
  }

  // 10. Insert Media Items
  try {
    for (const med of INITIAL_MEDIA) {
      await setDoc(doc(db, 'media', med.id), med, { merge: true });
      counts.media++;
    }
  } catch (err: any) {
    console.error('[Seed] Error inserting media:', err);
    errors.push(`Media: ${err.message}`);
  }

  // 11. Insert Email Templates
  try {
    for (const tmpl of INITIAL_EMAIL_TEMPLATES) {
      await setDoc(doc(db, 'emailTemplates', tmpl.id), tmpl, { merge: true });
      counts.emailTemplates++;
    }
  } catch (err: any) {
    console.error('[Seed] Error inserting emailTemplates:', err);
    errors.push(`Email Templates: ${err.message}`);
  }

  const success = errors.length === 0;

  return {
    success,
    message: success
      ? 'Firestore database successfully populated with all collections, documents, and admin credentials.'
      : 'Database seeding completed with some warnings.',
    collectionsSeeded: counts,
    adminUserCreated: {
      email: adminEmail,
      uid: adminUid,
      role: 'admin',
    },
    errors: errors.length > 0 ? errors : undefined,
  };
}
