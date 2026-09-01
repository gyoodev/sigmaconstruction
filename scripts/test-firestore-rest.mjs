import fetch from 'node-fetch';

const apiKey = "AIzaSyCJ7HP7-RNO9M86iSgqwvA1GpnIpcpNre8";
const projectId = "sigmaconstruction-gkdev";
const adminEmail = "admin@sigmaconstruction.com";
const adminPassword = "SigmaAdmin2026!";

async function test() {
  console.log("1. Authenticating via Firebase Auth REST API...");
  let idToken = "";
  
  // Try sign in
  let authRes = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${apiKey}`, {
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
    console.log("Creating new user...");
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
  
  if (authData.idToken) {
    idToken = authData.idToken;
    console.log("✓ Authenticated! UID:", authData.localId);
  } else {
    console.error("Auth failed:", authData);
    return;
  }

  console.log("2. Testing Firestore Write via REST API...");
  const firestoreRes = await fetch(`https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/siteSettings/global`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${idToken}`
    },
    body: JSON.stringify({
      fields: {
        siteName: { stringValue: 'Sigma Construction' },
        tagline: { stringValue: 'We Build What Comes Next' }
      }
    })
  });

  const firestoreData = await firestoreRes.json();
  console.log("Firestore response:", JSON.stringify(firestoreData, null, 2));
}

test().catch(console.error);
