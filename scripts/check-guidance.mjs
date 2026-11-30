import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import YAML from 'yaml';

// Consumer contract, deliberately separate from the generator's inclusion list.
const requiredContext = ['DESIGN.md', 'docs/designs.md', 'docs/polish.md', 'docs/craft.md',
  'docs/responsive.md', 'docs/identity-and-sharing.md', 'docs/foundations.md', 'docs/components.md',
  'docs/document-first.md', 'docs/games.md', 'docs/accessibility.md', 'docs/patterns.md',
  'docs/formats.md', 'docs/support.md', 'docs/content.md', 'NOTICE.md'];

// Validate the consumer artifacts independently of the generator's context list.
// This verifies distribution, not whether a model follows the written guidance.
export function checkGuidance(root, catalog, designs, readText = file => fs.readFileSync(path.join(root, file), 'utf8')) {
  const read = file => readText(file).replace(/\r\n/g, '\n').trimEnd();
  const section = (text, heading) => text.split(`## ${heading}\n`)[1]?.split('\n## ')[0].trimEnd();
  const template = read('templates/design-guide.md');
  const contractHeadings = ['Copy and design craft', 'Page composition, imagery and motion', 'Responsive Component Behavior and Visual Acceptance', 'Consumer overrides and state acceptance'];
  for (const heading of contractHeadings) assert.ok(section(template, heading), `Missing template contract: ${heading}`);
  const summary = section(template, contractHeadings[0]);
  assert.ok(summary && summary.includes('docs/craft.md') && summary.includes('docs/content.md'), 'Missing standalone craft contract');
  const bundles = [{prefix: '', modes: Object.keys(designs.find(d => d.id === catalog.defaultDesign).modes)},
    ...designs.map(d => ({prefix: `designs/${d.id}/`, modes: Object.keys(d.modes)}))];
  let contexts = 0, guides = 0, sections = 0;
  for (const {prefix, modes} of bundles) {
    const contextFile = prefix + 'llms-full.txt';
    const context = read(contextFile);
    const markers = [...context.matchAll(/^===== ([^\n]+) =====\n/gm)];
    const names = markers.map(m => m[1]);
    assert.equal(new Set(names).size, names.length, `Duplicate section in ${contextFile}`);
    for (const required of requiredContext) {
      assert.ok(names.includes(required), `Missing ${required} in ${contextFile}`);
    }
    for (let index = 0; index < markers.length; index++) {
      const marker = markers[index], name = marker[1];
      assert.match(name, /^(?:DESIGN\.md|NOTICE\.md|docs\/[a-z-]+\.md)$/, `Unexpected context source in ${contextFile}`);
      const source = name === 'DESIGN.md' ? prefix + name : name;
      const body = context.slice(marker.index + marker[0].length, markers[index + 1]?.index ?? context.length).trim();
      assert.equal(body, read(source).trim(), `Stale ${name} in ${contextFile}`);
      sections++;
    }
    contexts++;
    for (const file of ['DESIGN.md', '.stitch/DESIGN.md', ...modes.map(mode => `.stitch/${mode}.DESIGN.md`)]) {
      for (const heading of contractHeadings) {
        const guide = read(prefix + file);
        assert.equal(guide.split(`## ${heading}\n`).length, 2, `Missing or duplicate standalone contract in ${prefix + file}: ${heading}`);
        assert.equal(section(guide, heading), section(template, heading), `Missing or stale standalone contract in ${prefix + file}: ${heading}`);
      }
      guides++;
    }
  }
  const skillRoot = 'skills/pagelove-design/';
  const skill = read(skillRoot + 'SKILL.md');
  const frontmatter = YAML.parse(skill.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '');
  assert.equal(frontmatter?.name, 'pagelove-design', 'Skill name');
  assert.ok(typeof frontmatter?.description === 'string' && frontmatter.description.length > 20, 'Skill description');
  assert.equal(read(skillRoot + 'references/catalog.json'), read('designs/index.json'), 'Stale skill catalog');
  assert.equal(read(skillRoot + 'LICENSE'), read('LICENSE'), 'Stale skill license');
  assert.equal(read(skillRoot + 'references/NOTICE.txt'), read('NOTICE.md'), 'Stale skill attribution');
  const skillLinks = [...skill.matchAll(/\]\((references\/[^)]+|LICENSE)\)/g)].map(match => match[1]);
  for (const target of skillLinks) assert.ok(read(skillRoot + target), `Missing skill reference ${target}`);
  for (const design of designs) {
    const target = `references/designs/${design.id}.txt`;
    assert.ok(skillLinks.includes(target), `Missing skill route for ${design.id}`);
    assert.equal(read(skillRoot + target), read(`designs/${design.id}/llms-full.txt`), `Stale skill context for ${design.id}`);
  }
  return {contexts, guides, sections, standaloneContracts: contractHeadings.length * guides, skillContexts: designs.length};
}

export function checkGuidanceRegressions(root, catalog, designs) {
  const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
  const removeSection = (text, name) => {
    const start = text.indexOf(`===== ${name} =====\n`);
    assert.ok(start >= 0, 'Regression fixture section exists');
    const end = text.indexOf('\n===== ', start + 1);
    return text.slice(0, start) + (end < 0 ? '' : text.slice(end));
  };
  const named = `designs/${designs[0].id}/llms-full.txt`;
  const modeGuide = `designs/${designs[0].id}/.stitch/${Object.keys(designs[0].modes)[0]}.DESIGN.md`;
  const cases = [
    ['missing root craft guidance', 'llms-full.txt', text => removeSection(text, 'docs/craft.md'), /Missing docs\/craft\.md/],
    ['missing named-design content guidance', named, text => removeSection(text, 'docs/content.md'), /Missing docs\/content\.md/],
    ['duplicate context section', named, text => text + '\n===== docs/craft.md =====\nDuplicate\n', /Duplicate section/],
    ['stale source in context', named, text => text.replace('===== docs/content.md =====\n', '===== docs/content.md =====\nStale copy\n'), /Stale docs\/content\.md/],
    ['missing standalone handoff', modeGuide, text => text.replace('## Copy and design craft', '## Removed contract'), /Missing or duplicate standalone/],
    ['stale standalone handoff', '.stitch/DESIGN.md', text => text.replace('## Copy and design craft\n', '## Copy and design craft\nOutdated copy\n'), /Missing or stale standalone/]
  ];
  for (const heading of ['Page composition, imagery and motion', 'Responsive Component Behavior and Visual Acceptance', 'Consumer overrides and state acceptance']) {
    cases.push([`missing ${heading}`, modeGuide, text => text.replace(`## ${heading}`, '## Removed contract'), /Missing or duplicate standalone/]);
    cases.push([`stale ${heading}`, '.stitch/DESIGN.md', text => text.replace(`## ${heading}\n`, `## ${heading}\nOutdated copy\n`), /Missing or stale standalone/]);
  }
  cases.push(
    ['stale skill catalog', 'skills/pagelove-design/references/catalog.json', text => JSON.stringify({...JSON.parse(text), defaultDesign:'stale'}), /Stale skill catalog/],
    ['stale skill context', `skills/pagelove-design/references/designs/${designs[0].id}.txt`, text => text + '\nStale copy', /Stale skill context/],
    ['missing skill route', 'skills/pagelove-design/SKILL.md', text => text.replace(`(${`references/designs/${designs[0].id}.txt`})`, ''), /Missing skill route/],
    ['missing skill attribution', 'skills/pagelove-design/references/NOTICE.txt', () => '', /Stale skill attribution/]
  );
  // Prove that losing any supporting guide is rejected, even if a build would
  // deterministically reproduce the omission. Exercise both delivery locations.
  for (const file of ['llms-full.txt', named]) for (const source of requiredContext) {
    if (file === 'llms-full.txt' && source === 'docs/craft.md' || file === named && source === 'docs/content.md') continue;
    cases.push([`missing ${source} in ${file}`, file, text => removeSection(text, source), /Missing /]);
  }
  for (const [name, target, mutate, expected] of cases) {
    assert.throws(() => checkGuidance(root, catalog, designs, file => file === target ? mutate(read(file)) : read(file)), expected, name);
  }
  return cases.map(([name]) => name);
}
