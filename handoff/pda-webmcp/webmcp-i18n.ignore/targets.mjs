import { strict as assert } from 'node:assert';
import { readFileSync, writeFileSync } from 'node:fs';
import { LANGUAGE_CODES } from '../src/shared/languages.ts';

const extra = {
  en: 'During tile selection, they can also see possible targets on screen, even distant ones.',
  'zh-Hans': '选格时，还可读取屏幕上可见的候选目标，不限于邻格。',
  'zh-Hant': '選擇格子時，還可讀取畫面上看得到的候選目標，不限於相鄰格子。',
  ja: 'マスを選ぶときは、隣のマスに限らず、画面に見えている対象の候補も読み取れます。',
  ko: '칸을 선택할 때는 옆 칸뿐 아니라 화면에 보이는 더 먼 대상 후보도 읽을 수 있습니다.',
  ru: 'При выборе клетки им также видны возможные цели на экране, даже дальние.',
  de: 'Bei der Feldauswahl sehen sie auch mögliche Ziele auf dem Bildschirm, selbst weiter entfernte.',
  fr: "Lors du choix d'une case, ils voient aussi les cibles possibles à l'écran, même éloignées.",
  es: 'Al elegir una casilla, también pueden ver los posibles objetivos en pantalla, incluso los lejanos.',
  'pt-BR': 'Ao escolher uma célula, elas também veem os possíveis alvos na tela, mesmo os distantes.',
  it: 'Quando scegli una casella, vedono anche i possibili bersagli sullo schermo, persino quelli lontani.',
  nl: 'Bij het kiezen van een vakje zien ze ook mogelijke doelen op het scherm, zelfs verder weg.',
  pl: 'Przy wyborze pola widzą też możliwe cele na ekranie, nawet te odległe.',
  uk: 'Під час вибору клітинки їм також видно можливі цілі на екрані, навіть віддалені.',
  tr: 'Kare seçerken ekrandaki olası hedefleri, uzaktakileri bile görebilirler.',
  el: 'Κατά την επιλογή τετραγώνου βλέπουν και τους πιθανούς στόχους στην οθόνη, ακόμη και τους μακρινούς.',
  hu: 'Mezőválasztáskor a képernyőn látható lehetséges célpontokat is látják, még a távolabbiakat is.',
  id: 'Saat memilih petak, alat juga bisa melihat calon sasaran di layar, termasuk yang jauh.',
  ms: 'Semasa memilih petak, alat juga boleh melihat sasaran yang mungkin dipilih pada skrin, termasuk yang jauh.',
  vi: 'Khi chọn ô, công cụ còn thấy các mục tiêu có thể chọn trên màn hình, kể cả ở xa.',
  cs: 'Při výběru políčka vidí i možné cíle na obrazovce, včetně těch vzdálených.',
  sv: 'När du väljer en ruta ser de även möjliga mål på skärmen, också på avstånd.',
  be: 'Пры выбары клеткі ім таксама відаць магчымыя цэлі на экране, нават далёкія.',
  eo: 'Dum elekto de ĉelo ili ankaŭ vidas eblajn celojn sur la ekrano, eĉ malproksimajn.',
  ar: 'عند اختيار خانة، ترى الأدوات أيضا الأهداف المحتملة على الشاشة، حتى البعيدة منها.',
  he: 'בעת בחירת משבצת הם רואים גם מטרות אפשריות על המסך, אפילו רחוקות.',
};

assert.deepEqual(Object.keys(extra),LANGUAGE_CODES);
const path = 'src/ui/webmcp/i18n';
const changed = new Map(), original = {};
for (const code of LANGUAGE_CODES) {
  const file = `${path}/${code}.ts`;
  const mod = await import(`../${file}`);
  const table = (mod.en ?? mod.default).WebMcp;
  const text = readFileSync(file, 'utf8');
  const notice = table.notice;
  assert.equal(Object.keys(table).length,13);
  assert.ok(!notice.includes(extra[code]));
  assert.equal(text.split(notice).length,2);
  if (code==='es') assert.ok(notice.startsWith('Al activar el acceso,'));
  if (code==='de') assert.ok(notice.startsWith('Bei aktiviertem Zugriff'));
  const delim = code==='zh-Hans'?'，':code==='zh-Hant'||code==='ja'?'。':'. ';
  const split = notice.indexOf(delim);
  assert.ok(split>0);
  const insert = delim==='. '?`. ${extra[code]} `:`。${extra[code]}`;
  const updated = notice.replace(delim,insert);
  assert.ok(updated.includes(extra[code]));
  assert.equal(updated.replace(insert,delim),notice);
  original[code] = { ...table, notice: updated };
  changed.set(file, text.replace(notice,updated));
}
writeFileSync('webmcp-i18n.ignore/targets.json', JSON.stringify(original));
for (const [file,content] of changed) writeFileSync(file,content);
