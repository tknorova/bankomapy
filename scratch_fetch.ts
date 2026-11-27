async function test() {
  const q = '[out:json][timeout:25];node["amenity"="atm"](49.8,15.0,50.2,15.5);out count;';
  const urls = [
    'https://lz4.overpass-api.de/api/interpreter',
    'https://z.overpass-api.de/api/interpreter',
    'https://overpass.kumi.systems/api/interpreter'
  ];
  for (const u of urls) {
    try {
      console.log('Testing', u);
      const res = await fetch(u, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'bankomaty-cz/1.0 (ATM finder)' },
        body: 'data=' + encodeURIComponent(q)
      });
      console.log(u, 'status:', res.status);
      const text = await res.text();
      console.log(text.slice(0, 150));
      if (res.ok) break;
    } catch (e) {
      console.log(u, 'err:', e.message);
    }
  }
}
test();
