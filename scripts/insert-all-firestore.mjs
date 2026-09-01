import { INITIAL_PROJECTS, INITIAL_SERVICES, INITIAL_HERO_CONTENT, INITIAL_INTRO_CONTENT, INITIAL_STATS, INITIAL_PROCESS_STAGES, INITIAL_TECH_HIGHLIGHTS, INITIAL_TIMELINE, INITIAL_TEAM, INITIAL_TESTIMONIALS, INITIAL_CTA_CONTENT, INITIAL_SITE_SETTINGS, INITIAL_NAVIGATION, INITIAL_MESSAGES, INITIAL_EMAIL_TEMPLATES } from '../src/lib/initial-data.js';

const apiKey = "AIzaSyCJ7HP7-RNO9M86iSgqwvA1GpnIpcpNre8";
const projectId = "sigmaconstruction-gkdev";
const adminEmail = "admin@sigmaconstruction.com";
const adminPassword = "SigmaAdmin2026!";

function toFirestoreValue(val) {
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

function toFirestoreFields(obj) {
  const fields = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value !== undefined) {
      fields[key] = toFirestoreValue(value);
    }
  }
  return fields;
}

async function writeDoc(idToken, collectionName, docId, data) {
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

async function insertAll() {
  console.log("🚀 Authenticating admin in Firebase Auth...");
  const authRes = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: adminEmail,
      password: adminPassword,
      returnSecureToken: true
    })
  });
  
  const authData = await authRes.json();
  if (!authData.idToken) {
    throw new Error(`Auth failed: ${JSON.stringify(authData)}`);
  }
  const idToken = authData.idToken;
  const adminUid = authData.localId;
  console.log(`✓ Authenticated as ${adminEmail} (UID: ${adminUid})\n`);

  // 1. Projects
  console.log("📦 Inserting PROJECTS into Firestore...");
  for (const project of INITIAL_PROJECTS) {
    await writeDoc(idToken, 'projects', project.id, project);
    console.log(`   ✓ Project: [${project.id}] ${project.name}`);
  }

  // 2. Services
  console.log("\n⚙️ Inserting SERVICES into Firestore...");
  for (const service of INITIAL_SERVICES) {
    await writeDoc(idToken, 'services', service.id, service);
    console.log(`   ✓ Service: [${service.id}] ${service.name}`);
  }

  // 3. Site Settings
  console.log("\n🌐 Inserting SITE SETTINGS into Firestore...");
  await writeDoc(idToken, 'siteSettings', 'global', {
    ...INITIAL_SITE_SETTINGS,
    updatedAt: new Date().toISOString()
  });
  console.log("   ✓ Global siteSettings document created.");

  // 4. Navigation
  console.log("\n🧭 Inserting NAVIGATION into Firestore...");
  for (const nav of INITIAL_NAVIGATION) {
    await writeDoc(idToken, 'navigation', nav.id, nav);
    console.log(`   ✓ Navigation: [${nav.id}] ${nav.label}`);
  }

  // 5. Structured CMS Content
  console.log("\n📄 Inserting CONTENT SECTIONS into Firestore...");
  const contentSections = {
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
    await writeDoc(idToken, 'content', key, data);
    console.log(`   ✓ Content: [content/${key}]`);
  }

  // 6. Contact Messages
  console.log("\n✉️ Inserting CONTACT MESSAGES into Firestore...");
  for (const msg of INITIAL_MESSAGES) {
    await writeDoc(idToken, 'contactMessages', msg.id, msg);
    console.log(`   ✓ Message: [${msg.id}] From: ${msg.name}`);
  }

  // 7. Email Templates
  console.log("\n📧 Inserting EMAIL TEMPLATES into Firestore...");
  for (const tmpl of INITIAL_EMAIL_TEMPLATES) {
    await writeDoc(idToken, 'emailTemplates', tmpl.id, tmpl);
    console.log(`   ✓ Email Template: [${tmpl.id}] ${tmpl.name}`);
  }

  // 8. Admin User Document
  console.log("\n👑 Inserting ADMIN USER document into Firestore...");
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
  await writeDoc(idToken, 'admins', adminUid, adminDoc);
  await writeDoc(idToken, 'admins', 'admin-master', adminDoc);
  await writeDoc(idToken, 'users', adminUid, adminDoc);
  console.log(`   ✓ Admin document: [admins/${adminUid}]`);

  console.log("\n🎉 ALL COLLECTIONS AND DOCUMENTS DIRECTLY INSERTED INTO FIRESTORE DATABASE!");
}

insertAll().catch((err) => {
  console.error("❌ Insertion failed:", err);
  process.exit(1);
});
