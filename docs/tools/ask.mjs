// Answers a list of [method, argument] calls with the JavaScript library.
// Used by reference.py: node tools/ask.mjs LIBRARY PACKS < calls.json
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [library, packs] = process.argv.slice(2);
const { Wurda, verifyPack } = await import(pathToFileURL(path.resolve(library)));
const files = fs.readdirSync(packs).filter((f) => f.endsWith('.wpk')).sort();
const read = (f) => new Uint8Array(fs.readFileSync(path.join(packs, f)));
const lexicon = files.find((f) => f.includes('lexicon'));
const wurda = Wurda.withInscriptionsPacks([read(lexicon)], files.filter((f) => f.includes('inscriptions')).map(read));

const answers = JSON.parse(fs.readFileSync(0, 'utf8')).map(([method, ...args]) => {
  if (method === 'verifyPack') return verifyPack(read(lexicon), fs.readFileSync(path.join(packs, lexicon + '.minisig'), 'utf8'));
  return wurda[method](...args);
});
process.stdout.write(JSON.stringify(answers));
