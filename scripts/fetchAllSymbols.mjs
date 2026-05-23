// Script lấy tất cả mã chứng khoán từ VNDirect API
// Chạy: node scripts/fetchAllSymbols.mjs

const BASE = 'https://dchart-api.vndirect.com.vn/dchart/search';
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('');

async function fetchAll() {
  const map = new Map();

  for (const c of CHARS) {
    try {
      const res = await fetch(`${BASE}?query=${c}&limit=500`, {
        headers: { 'User-Agent': 'Mozilla/5.0' }
      });
      const data = await res.json();
      const items = Array.isArray(data) ? data : (data.value || []);
      for (const item of items) {
        if (item.symbol && !map.has(item.symbol)) {
          map.set(item.symbol, {
            symbol: item.symbol,
            name: item.description || item.full_name || '',
            exchange: item.exchange || '',
            type: item.type || '',
          });
        }
      }
    } catch (e) {
      console.error(`Error fetching ${c}:`, e.message);
    }
  }

  const all = [...map.values()].sort((a, b) => a.symbol.localeCompare(b.symbol));
  const hose = all.filter(s => s.exchange === 'HOSE');
  const hnx = all.filter(s => s.exchange === 'HNX');
  const upcom = all.filter(s => s.exchange === 'UPCOM');

  console.log(`\n=== Tổng số mã chứng khoán ===`);
  console.log(`Tổng cộng: ${all.length}`);
  console.log(`HOSE: ${hose.length}`);
  console.log(`HNX: ${hnx.length}`);
  console.log(`UPCOM: ${upcom.length}`);
  console.log(`\n=== Xuất file JSON ===`);

  // Write to src/data/allSymbols.json
  const fs = await import('fs');
  const output = { total: all.length, hose: hose.length, hnx: hnx.length, upcom: upcom.length, stocks: all };
  fs.writeFileSync('./src/data/allSymbols.json', JSON.stringify(output, null, 2), 'utf-8');
  console.log(`Đã lưu ${all.length} mã vào src/data/allSymbols.json`);

  // Print first 30
  console.log(`\n=== 30 mã đầu tiên (HOSE) ===`);
  hose.slice(0, 30).forEach(s => console.log(`  ${s.symbol.padEnd(6)} | ${s.name}`));
}

fetchAll();
