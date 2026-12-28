import { strict as assert } from 'node:assert';
import { readdirSync } from 'node:fs';
import { LANGUAGE_CODES } from '../src/shared/languages.ts';
import { pixelLanguage } from '../src/shared/pixel-font.ts';
import { planSubsets, missingProblems } from '../scripts/lib/pixel-font/subsets.ts';
import { glossaryOf, violations } from '../scripts/lib/i18n/glossary.ts';
import { punctuationProblems, hantProblems } from '../scripts/lib/i18n/punctuation.ts';
import { javaMismatches, layoutProblems, leaves, paramMismatches, mirroredSymbols, typingProblems } from '../scripts/lib/i18n/tables.ts';
import { translationProblems } from '../scripts/lib/i18n/translations.ts';
import { en } from '../src/ui/webmcp/i18n/en.ts';
import { sources } from '../src/ui/webmcp/i18n/sources.ts';

const root = process.cwd(), dir = 'src/ui/webmcp/i18n';
assert.equal(readdirSync(dir).length, 53);
assert.equal(LANGUAGE_CODES.length, 26);
assert.deepEqual(layoutProblems(root,dir),[]);
assert.deepEqual(javaMismatches(root,en,sources), []);
assert.equal(en.WebMcp.risk,'Wait once? You could get hurt or die.');
const keys = ['title','notice','read','once','stop','cancel','risk','confirm','failed','pending','busy'];
const terms = glossaryOf();
const fonts = [], widths = [], problems = [];
for (const code of LANGUAGE_CODES) {
  const table = code==='en' ? en : (await import(`../${dir}/${code}.ts`)).default;
  const meta = code==='en' ? sources : (await import(`../${dir}/${code}.sources.ts`)).default;
  assert.deepEqual(Object.keys(table), ['WebMcp']);
  assert.deepEqual(Object.keys(table.WebMcp),keys);
  assert.deepEqual(Object.keys(meta),keys.map(key => 'WebMcp.'+key));
  assert.ok(Object.values(meta).every(v => v.own?.trim()));
  const entries = table.WebMcp;
  assert.equal(entries.title,'WebMCP');
  assert.ok(entries.notice.includes('5'));
  assert.ok(entries.failed.includes('WebMCP'));
  assert.equal(new Set(Object.values(entries)).size,keys.length);
  assert.ok(Object.values(entries).every(s=>s.trim() && s.trim()===s));
  if (code==='en') continue;
  const texts = leaves(table);
  assert.deepEqual(keys.filter(k=>entries[k]===en.WebMcp[k]), ['title']);
  assert.equal(entries.cancel, (await import(`../src/ui/windows/i18n/${code}.ts`)).default.Language.cancel);
  if (code==='zh-Hans') {
    assert.equal(entries.risk,'短按一次等待，可能受伤或死亡。要继续吗？');
    assert.ok(entries.notice.includes('游戏页确认'));
  }
  if (code.startsWith('zh-')) for(const [key,text] of texts) {
    assert.deepEqual(punctuationProblems('ui/webmcp',key,text), []);
    if (code==='zh-Hant') assert.deepEqual(hantProblems(text), []);
  }
  assert.deepEqual(paramMismatches(en,table),[]);
  assert.deepEqual(typingProblems(en,table,code),[]);
  assert.deepEqual(mirroredSymbols(table,code),[]);
  // 本项目全新词条的来源均为 own；不查阅上游仓库。
  assert.deepEqual(translationProblems(new Map(leaves(en)), new Map(texts),meta,{shattered:new Map(),espd:new Map(),remixed:new Map()}),[]);
  for (const problem of violations(code,keys.map(k=>({where:`ui/webmcp:WebMcp.${k}`,en:en.WebMcp[k],text:entries[k]})),terms)) problems.push([code,problem]);
  fonts.push(...planSubsets(root,pixelLanguage(code),Object.values(entries)));
  widths.push({code,read:entries.read.length,once:entries.once.length,notice:entries.notice.length,failed:entries.failed.length});
}
console.log('Files: 53. Locales: 26. Keys and source records: 286 each. Same as English: title only.');
console.log(`Font subsets: ${fonts.length}. Missing glyphs:`,missingProblems(fonts));
console.log('Glossary violations:',problems);
for (const k of ['read','once','notice','failed']) console.log(k, widths.toSorted((a,b)=>b[k]-a[k]).slice(0,3).map(w=>[w.code,w[k]]));
assert.deepEqual(missingProblems(fonts), []);
assert.deepEqual(problems, []);
