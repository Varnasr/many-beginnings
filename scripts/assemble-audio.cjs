// Verify checked-in binary chunks and assemble finished narration at build time.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const root = path.join(__dirname, '..', 'narration-assets');
const output = path.join(__dirname, '..', 'docs', 'audio');
const entries = require('../narration-assets/manifest.json');
for (const { file, count, bytes, sha256 } of entries) {
  if (!/^[a-z0-9-]+-(?:male|female)\.mp3$/.test(file) || !Number.isSafeInteger(count) || count < 1 || count > 100) {
    throw Error('Invalid narration metadata: ' + file);
  }
  const parts = Array.from({ length: count }, (_, i) =>
    fs.readFileSync(path.join(root, file + '.part-' + String(i).padStart(3, '0'))));
  const audio = Buffer.concat(parts);
  if (audio.length !== bytes || createHash('sha256').update(audio).digest('hex') !== sha256) {
    throw Error('Incomplete narration asset: ' + file);
  }
  fs.mkdirSync(output, { recursive: true });
  fs.writeFileSync(path.join(output, file), audio);
}

module.exports = Object.fromEntries(entries.map(({ file, sha256 }) => [file, sha256.slice(0, 12)]));
