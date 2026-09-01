import fetch from 'node-fetch';

async function trigger() {
  console.log("📡 Triggering /api/seed-direct on http://localhost:3000/api/seed-direct...");
  const res = await fetch("http://localhost:3000/api/seed-direct");
  const data = await res.json();
  console.log("Response:", JSON.stringify(data, null, 2));
}

trigger().catch(console.error);
