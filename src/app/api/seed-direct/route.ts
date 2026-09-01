import { NextResponse } from 'next/server';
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
  INITIAL_EMAIL_TEMPLATES,
} from '@/lib/initial-data';
import { firebaseConfig } from '@/lib/firebase/config';

function toFirestoreValue(val: any): any {
  if (val === null || val === undefined) {
    return { nullValue: null };
  }
  if (typeof val === 'string') {
    return { stringValue: val };
  }
  if (typeof val === 'boolean') {
    return { booleanValue: val };
  }
  if (typeof val === 'number') {
    return Number.isInteger(val) ? { integerValue: `${val}` } : { doubleValue: val };
  }
  if (Array.isArray(val)) {
    return { arrayValue: { values: val.map(toFirestoreValue) } };
  }
  if (typeof val === 'object') {
    return { mapValue: { fields: toFirestoreFields(val) } };
  }
  return { stringValue: String(val) };
}

function toFirestoreFields(obj: Record<string, any>): Record<string, any> {
  const fields: Record<string, any> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value !== undefined) {
      fields[key] = toFirestoreValue(value);
    }
  }
  return fields;
}

async function writeDoc(idToken: string, projectId: string, collectionName: string, docId: string, data: any) {
  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${collectionName}/${docId}`;
  const body = JSON.stringify({
    fields: toFirestoreFields(data)
  });

  const res = await fetch(url, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${idToken}`
    },
    body
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to write ${collectionName}/${docId}: ${res.status} ${errText}`);
  }
  return await res.json();
}

export async function GET() {
  return handleDirectSeed();
}

export async function POST() {
  return handleDirectSeed();
}

async function handleDirectSeed() {
  const apiKey = firebaseConfig.apiKey;
  const projectId = firebaseConfig.projectId;
  const adminEmail = "admin@sigmaconstruction.com";
  const adminPassword = "SigmaAdmin2026!";

  const results: Record<string, any> = {
    projects: 0,
    services: 0,
    siteSettings: 0,
    navigation: 0,
    content: 0,
    contactMessages: 0,
    emailTemplates: 0,
    admins: 0,
  };

  try {
    // 1. Authenticate with Firebase Auth REST API
    const authRes = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: adminEmail,
        password: adminPassword,
        returnSecureToken: true
      })
    });

    let authData = await authRes.json();
    if (authData.error && authData.error.message === "EMAIL_NOT_FOUND") {
      const signUpRes = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: adminEmail,
          password: adminPassword,
          returnSecureToken: true
        })
      });
      authData = await signUpRes.json();
    }

    if (!authData.idToken) {
      return NextResponse.json({ success: false, error: 'Auth failed', details: authData }, { status: 500 });
    }

    const idToken = authData.idToken;
    const adminUid = authData.localId;

    // 2. Insert Projects
    for (const project of INITIAL_PROJECTS) {
      await writeDoc(idToken, projectId, 'projects', project.id, project);
      results.projects++;
    }

    // 3. Insert Services
    for (const service of INITIAL_SERVICES) {
      await writeDoc(idToken, projectId, 'services', service.id, service);
      results.services++;
    }

    // 4. Insert Site Settings
    await writeDoc(idToken, projectId, 'siteSettings', 'global', {
      ...INITIAL_SITE_SETTINGS,
      updatedAt: new Date().toISOString()
    });
    results.siteSettings = 1;

    // 5. Insert Navigation
    for (const nav of INITIAL_NAVIGATION) {
      await writeDoc(idToken, projectId, 'navigation', nav.id, nav);
      results.navigation++;
    }

    // 6. Insert Content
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
      await writeDoc(idToken, projectId, 'content', key, data);
      results.content++;
    }

    // 7. Insert Contact Messages
    for (const msg of INITIAL_MESSAGES) {
      await writeDoc(idToken, projectId, 'contactMessages', msg.id, msg);
      results.contactMessages++;
    }

    // 8. Insert Email Templates
    for (const tmpl of INITIAL_EMAIL_TEMPLATES) {
      await writeDoc(idToken, projectId, 'emailTemplates', tmpl.id, tmpl);
      results.emailTemplates++;
    }

    // 9. Insert Admin Documents
    const adminDoc = {
      uid: adminUid,
      email: adminEmail,
      displayName: 'Master Administrator',
      role: 'admin',
      active: true,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
      permissions: ['ALL']
    };
    await writeDoc(idToken, projectId, 'admins', adminUid, adminDoc);
    await writeDoc(idToken, projectId, 'admins', 'admin-master', adminDoc);
    await writeDoc(idToken, projectId, 'users', adminUid, adminDoc);
    results.admins = 1;

    return NextResponse.json({
      success: true,
      message: 'All collections and documents directly inserted into Firestore successfully.',
      results,
      adminUser: {
        email: adminEmail,
        uid: adminUid,
      }
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Unknown error occurred while inserting data into Firestore',
        results,
      },
      { status: 500 }
    );
  }
}
