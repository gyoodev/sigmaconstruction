import * as admin from 'firebase-admin';

let adminApp: admin.app.App | null = null;

export function getAdminApp() {
  if (admin.apps.length > 0) {
    return admin.apps[0]!;
  }

  const projectId = process.env.FIREBASE_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'sigma-construction-prod';
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  try {
    if (clientEmail && privateKey) {
      adminApp = admin.initializeApp({
        credential: admin.credential.cert({
          projectId,
          clientEmail,
          privateKey,
        }),
        storageBucket: `${projectId}.appspot.com`,
      });
    } else {
      adminApp = admin.initializeApp({
        projectId,
      });
    }
    return adminApp;
  } catch (error) {
    console.warn('Firebase Admin SDK initialization notice:', error);
    return null;
  }
}

export function getAdminAuth() {
  const app = getAdminApp();
  return app ? admin.auth(app) : null;
}

export function getAdminFirestore() {
  const app = getAdminApp();
  return app ? admin.firestore(app) : null;
}
