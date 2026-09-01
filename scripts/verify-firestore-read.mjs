import fetch from 'node-fetch';

const projectId = "sigmaconstruction-gkdev";

async function verify() {
  console.log("🔍 Verifying Firestore collections...");
  
  // 1. Projects
  const projRes = await fetch(`https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/projects`);
  const projData = await projRes.json();
  console.log(`✓ Projects in Firestore: ${projData.documents?.length || 0} documents`);
  projData.documents?.forEach((doc) => {
    const id = doc.name.split('/').pop();
    const name = doc.fields?.name?.stringValue;
    console.log(`   - [${id}] ${name}`);
  });

  // 2. Services
  const servRes = await fetch(`https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/services`);
  const servData = await servRes.json();
  console.log(`\n✓ Services in Firestore: ${servData.documents?.length || 0} documents`);
  servData.documents?.forEach((doc) => {
    const id = doc.name.split('/').pop();
    const name = doc.fields?.name?.stringValue;
    console.log(`   - [${id}] ${name}`);
  });

  // 3. Settings
  const setRes = await fetch(`https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/siteSettings/global`);
  const setData = await setRes.json();
  console.log(`\n✓ Site Settings in Firestore: siteName="${setData.fields?.siteName?.stringValue}" tagline="${setData.fields?.tagline?.stringValue}"`);
}

verify().catch(console.error);
