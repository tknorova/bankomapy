import fs from 'node:fs';

const mirrorUrls = [
  'https://z.overpass-api.de/api/interpreter',
  'https://overpass-api.de/api/interpreter',
  'https://lz4.overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter'
];

async function queryOverpass(ql, timeoutMs = 45000) {
  for (const url of mirrorUrls) {
    console.log(`[${new Date().toISOString()}] Trying ${url}...`);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'bankomaty-cz/1.0 (ATM finder; admin@bankomaty.cz)'
        },
        body: 'data=' + encodeURIComponent(ql),
        signal: controller.signal
      });
      clearTimeout(timer);
      console.log(`Status from ${url}:`, res.status);
      if (res.ok) {
        const json = await res.json();
        return json;
      }
    } catch (err) {
      clearTimeout(timer);
      console.log(`Failed on ${url}:`, err.message);
    }
  }
  throw new Error('All mirrors failed');
}

async function main() {
  console.log('1. Testing baseline node["amenity"="atm"](area.a)...');
  const baseQL = `[out:json][timeout:30];area["ISO3166-1"="CZ"][admin_level=2]->.a;node["amenity"="atm"](area.a);out count;`;
  const baseCount = await queryOverpass(baseQL);
  console.log('Baseline count:', baseCount);

  console.log('2. Testing expanded query count...');
  const expQL = `[out:json][timeout:45];area["ISO3166-1"="CZ"][admin_level=2]->.a;
(
  node["amenity"="atm"](area.a);
  node["amenity"="bank"]["atm"="yes"](area.a);
  node["atm"="yes"](area.a);
  way["amenity"="atm"](area.a);
  way["amenity"="bank"]["atm"="yes"](area.a);
  way["atm"="yes"](area.a);
);
out count;`;
  const expCount = await queryOverpass(expQL);
  console.log('Expanded count:', expCount);
}

main().catch(console.error);
