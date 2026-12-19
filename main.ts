// Entry text for the judged JSON-cleanup contest: a complete Node program.
import { writeFileSync, mkdirSync, chmodSync } from 'node:fs';

const entry = `// JSON cleanup: first record per id wins, then sort by numeric id.
// One pass into a Map (O(n)), one sort; records pass through untouched,
// so every field is preserved and an empty array stays empty.
import { readFileSync } from 'node:fs';

const records = JSON.parse(readFileSync(0, 'utf8')); // all of stdin
const firstById = new Map();
for (const record of records) {
  // Later duplicates, whatever data they carry, are dropped.
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}
// Compare rather than subtract: exact ordering for negative ids and
// for large safe integers near the edge of double precision.
const sorted = [...firstById.values()]
  .sort((a, b) => (a.id > b.id) - (a.id < b.id));
process.stdout.write(JSON.stringify(sorted)); // exactly the array
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(outDir + '/entry.txt', entry, { mode: 0o644 });
chmodSync(outDir + '/entry.txt', 0o644);
