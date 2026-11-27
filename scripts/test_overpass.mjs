import fs from 'node:fs';

const q = `[out:json][timeout:90];
area["ISO3166-1"="CZ"][admin_level=2]->.a;
(
  node["amenity"="atm"](area.a);
  way["amenity"="atm"](area.a);
  node["amenity"="bank"]["atm"="yes"](area.a);
  way["amenity"="bank"]["atm"="yes"](area.a);
  node["atm"="yes"](area.a);
  way["atm"="yes"](area.a);
);
out center tags qt;
`;

const urls = [
  'https://overpass.kumi.systems/api/interpreter',
  'https://z.overpass-api.de/api/interpreter',
  'https://lz4.overpass-api.de/api/interpreter'
];

async function run() {
  console.log('Starting fetch with expanded Overpass query...');
  for (const url of urls) {
    try {
      console.log('Trying URL:', url);
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'bankomaty-cz/1.0 (ATM finder database updater; contact@bankomaty.cz)'
        },
        body: 'data=' + encodeURIComponent(q)
      });
      console.log(url, 'status:', res.status);
      if (!res.ok) {
        console.log('Response not ok, text:', (await res.text()).slice(0, 200));
        continue;
      }
      const data = await res.json();
      console.log('Success! Total elements returned:', data.elements ? data.elements.length : 0);
      return data;
    } catch (e) {
      console.log('Error querying', url, e.message);
    }
  }
  throw new Error('All Overpass mirrors failed');
}

run().catch(console.error);
