import { strict as assert } from 'node:assert';
import { readdirSync } from 'node:fs';
import { LANGUAGE_CODES } from '../src/shared/languages.ts';
import { pixelLanguage } from '../src/shared/pixel-font.ts';
import { planSubsets, missingProblems } from '../scripts/lib/pixel-font/subsets.ts';
import { glossaryOf, violations, uses } from '../scripts/lib/i18n/glossary.ts';
import preserved from './unchanged.json' with {type: 'json'};
import targets from './targets.json' with {type: 'json'};
import { punctuationProblems, hantProblems } from '../scripts/lib/i18n/punctuation.ts';
import { javaMismatches, layoutProblems, leaves, paramMismatches, mirroredSymbols, typingProblems } from '../scripts/lib/i18n/tables.ts';
import { translationProblems } from '../scripts/lib/i18n/translations.ts';
import { en } from '../src/ui/webmcp/i18n/en.ts';
import { sources } from '../src/ui/webmcp/i18n/sources.ts';

const root = process.cwd(), dir = 'src/ui/webmcp/i18n';
assert.equal(readdirSync(dir).length, 53);
assert.equal(LANGUAGE_CODES.length, 26);
assert.deepEqual(layoutProblems(root,dir),[]);
assert.ok(Object.values(sources).every(v => v.own?.trim()));
assert.deepEqual(javaMismatches(root,en,sources), []);
assert.equal(en.WebMcp.read,'Observe only');
assert.equal(en.WebMcp.operate,'Allow actions');
const extra = ['off','read','operate','allow','notice','risk','availability'];
const keys = ['title','notice','off','read','operate','stop','cancel','risk','allow','failed','pending','busy','trial','availability'];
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
  const { availability, ...rest } = entries;
  assert.deepEqual(rest,targets[code],code);
  assert.equal(availability.split('WebMCP').length,2,code);
  assert.match(availability,/[.。]$/,code);
  assert.equal(entries.title,'WebMCP');
  assert.deepEqual(Object.entries(entries).filter(([k])=>!extra.includes(k)),Object.entries(preserved[code]));
  assert.equal(Object.values(preserved[code]).length,7);
  assert.ok(!Object.values(entries).some(t=>/\p{N}/u.test(t)));
  assert.match(entries.risk,/[?？;؛؟]$/);
  assert.ok(entries.failed.includes('WebMCP'));
  assert.equal(new Set(Object.values(entries)).size,keys.length);
  assert.ok(Object.values(entries).every(s=>s.trim() && s.trim()===s && !/[{}]/.test(s)));
  widths.push({code, ...Object.fromEntries(keys.map(k=>[k,[...entries[k]].length]))});
  if (code==='en') {
    assert.equal(pixelLanguage(code),null);
    for(const k of [...extra,'trial']) assert.match(entries[k],/^[\x20-\x7e]+$/);
    continue;
  }
  fonts.push(...planSubsets(root,pixelLanguage(code),Object.values(entries)));
  const texts = leaves(table);
  assert.deepEqual(keys.filter(k=>entries[k]===en.WebMcp[k]), ['title']);
  assert.equal(entries.cancel, (await import(`../src/ui/windows/i18n/${code}.ts`)).default.Language.cancel);
  if (code==='zh-Hans') {
    assert.equal(entries.risk,'本局允许工具连续操作，包括使用物品和作出选择，不再逐项询问。可能消费金币、导致死亡或修改存档。确认开启吗？');
    assert.equal(entries.trial, '临时测试局 · 不存档');
    assert.equal(entries.availability,'只有支持 WebMCP 的浏览器在直接打开地牢时才提供这一项。默认关闭，允许操作可能导致死亡或改动存档。');
    assert.equal(entries.notice,'工具可读取你能看到的生命值、邻格和当前窗口。选格时，还可读取屏幕上可见的候选目标，不限于邻格。客户端可能外发或记录；停止无法收回。仅本局有效。');
    assert.deepEqual(['off','read','operate','allow'].map(k=>entries[k]),['关闭','仅观察','允许操作','确认开启']);
  } else {
    for (const key of extra) assert.equal(meta['WebMcp.'+key].own, '自译，未经母语者审校');
  }
  if (code.startsWith('zh-')) for(const [key,text] of texts) {
    assert.deepEqual(punctuationProblems('ui/webmcp',key,text), []);
    if (code==='zh-Hant') assert.deepEqual(hantProblems(text), []);
  }
  assert.deepEqual(paramMismatches(en,table),[]);
  assert.deepEqual(typingProblems(en,table,code),[]);
  assert.deepEqual(mirroredSymbols(table,code),[]);
  // All these entries are original UI strings. No upstream access needed.
  assert.deepEqual(translationProblems(new Map(leaves(en)), new Map(texts),meta,{shattered:new Map(),espd:new Map(),remixed:new Map()}),[]);
  for (const p of violations(code,keys.map(k=>({where:`ui/webmcp:WebMcp.${k}`,en:en.WebMcp[k],text:entries[k]})),terms)) problems.push([code,p.where,p.term,p.use,p.text]);
  for(const [word,key] of [['gold','risk'],['run','notice'],['run','risk']]) {
    const forms = terms.find(t=>t.en===word).tr[code];
    if (!uses(code, entries[key], forms)) console.log('Inspect inflection:',code,key,word,entries[key]);
  }
}
console.log(`Files: 53. Locales: 26. Keys and source records: ${keys.length*26} each. Same as English: title only.`);
console.log(`Font subsets: ${fonts.length}. Missing glyphs:`,missingProblems(fonts));
console.log('Glossary violations (all languages):',problems);
for (const k of [...extra,'trial']) console.log(k, widths.toSorted((a,b)=>b[k]-a[k]).slice(0,3).map(w=>[w.code,w[k]]));
assert.deepEqual(missingProblems(fonts), []);
assert.deepEqual(problems, []);
