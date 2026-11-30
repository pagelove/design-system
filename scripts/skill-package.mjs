import fs from 'node:fs';
import path from 'node:path';

// Generated references keep installation independent of the checkout layout.
export function buildSkillPackage({sourceRoot, outputRoot, index}) {
  const prefix = 'skills/pagelove-design/';
  const put = (name, content) => {
    const target = path.join(outputRoot, prefix, name);
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, content);
  };
  put('SKILL.md', fs.readFileSync(path.join(sourceRoot, prefix, 'SKILL.md')));
  put('LICENSE', fs.readFileSync(path.join(sourceRoot, 'LICENSE')));
  put('references/NOTICE.txt', fs.readFileSync(path.join(sourceRoot, 'NOTICE.md')));
  put('references/catalog.json', JSON.stringify(index, null, 2) + '\n');
  for (const design of index.designs) {
    put(`references/designs/${design.id}.txt`, fs.readFileSync(path.join(outputRoot, 'designs', design.id, 'llms-full.txt')));
  }
  // Remove only obsolete generated contexts inside this explicit output folder.
  const directory = path.resolve(outputRoot, prefix, 'references/designs');
  const expected = new Set(index.designs.map(d => `${d.id}.txt`));
  for (const entry of fs.readdirSync(directory, {withFileTypes: true})) {
    if (entry.isFile() && /^[a-z0-9-]+\.txt$/.test(entry.name) && !expected.has(entry.name)) fs.unlinkSync(path.join(directory, entry.name));
  }
}
