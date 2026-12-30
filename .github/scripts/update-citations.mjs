import { writeFile } from 'node:fs/promises';

const url = 'https://scholar.google.com/citations?user=S34nWz0AAAAJ&hl=en';
const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
if (!response.ok) throw new Error('Scholar HTTP ' + response.status);
const html = await response.text();
const table = html.match(/<table\b[^>]*id="gsc_rsb_st"[^>]*>([\s\S]*?)<\/table>/)?.[1];
const row = table?.match(/<tbody>\s*<tr>([\s\S]*?)<\/tr>/)?.[1];
const total = row?.match(/>Citations<\/a><\/td>\s*<td class="gsc_rsb_std">([\d,]+)<\/td>/)?.[1];
const citations = Number(total?.replaceAll(',', ''));
if (!table?.includes('>All</th>') || !Number.isSafeInteger(citations) || citations <= 0) {
  throw new Error('Missing Scholar citation total. Keeping previous snapshot.');
}
await writeFile('citations.json', JSON.stringify({ citations }) + '\n');
console.log('Total citations:', citations);
