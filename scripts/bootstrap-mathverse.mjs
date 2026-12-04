import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const payloadDirectory = join(root, 'mathverse-payload');
const chunks = readdirSync(payloadDirectory)
  .filter((file) => file.startsWith('part-') && file.endsWith('.txt'))
  .sort((left, right) => left.localeCompare(right));

if (chunks.length !== 42) {
  throw new Error('MathVerse source archive is incomplete: expected 42 chunks, found ' + chunks.length);
}

const encodedArchive = chunks.map((file) => readFileSync(join(payloadDirectory, file), 'utf8')).join('');
const archivePath = join('/tmp', 'mathverse-source.tar.gz');
writeFileSync(archivePath, Buffer.from(encodedArchive, 'base64'));
execFileSync('tar', ['-xzf', archivePath, '-C', root], { stdio: 'inherit' });
rmSync(payloadDirectory, { recursive: true, force: true });
console.log('MathVerse source restored successfully.');
