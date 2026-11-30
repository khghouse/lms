/**
 * BGrid 성적부 검증 스크립트.
 * 사용: npm run build && npm run preview (다른 터미널) → npm run check
 * 결과: check-output/results.json, 스크린샷, 내보낸 파일
 */
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const BASE = process.env.BASE_URL ?? 'http://localhost:4173';
const OUT = path.resolve('check-output');
fs.mkdirSync(OUT, { recursive: true });

const results = {};
const record = (name, pass, detail) => {
  results[name] = { pass, ...detail };
  console.log(`${pass === true ? 'PASS' : pass === false ? 'FAIL' : 'INFO'}  ${name}  ${JSON.stringify(detail)}`);
};

const cell = (r, c) => `td[data-row-index="${r}"][data-column-index="${c}"]`;
const cellText = (page, r, c) => page.locator(`${cell(r, c)} .bgrid-cell-value`).first().innerText();
const COL = { name: 2, lab1: 3, lab2: 4, lab3: 5, pf1: 6, pf2: 7, talk1: 8, sumLab: 9, sumPf: 10, sumTalk: 11, total: 12, memo: 13 };

/** 화면에 보이는 한 행의 점수로 기대 환산값을 다시 계산한다(검증용 독립 구현). */
function expectedTotal(v) {
  const num = s => (s === '미제출' ? 0 : Number(s));
  const used = s => s !== '면제';
  const sum = keys => {
    const k = keys.filter(x => used(v[x]));
    return k.length ? k.reduce((t, x) => t + num(v[x]), 0) : null;
  };
  const lab = (() => { const k = ['lab1', 'lab2', 'lab3'].filter(x => used(v[x])); return k.length ? (sum(k) / (10 * k.length)) * 40 : 0; })();
  const pf = (() => { const k = ['pf1', 'pf2'].filter(x => used(v[x])); return k.length ? (k.reduce((t, x) => t + num(v[x]) / 100, 0) / k.length) * 30 : 0; })();
  const talk = used(v.talk1) ? (num(v.talk1) / 20) * 30 : 0;
  return Math.round((lab + pf + talk) * 100) / 100;
}

async function readRow(page, r) {
  const v = {};
  for (const k of ['lab1', 'lab2', 'lab3', 'pf1', 'pf2', 'talk1', 'total']) v[k] = await cellText(page, r, COL[k]);
  return v;
}

async function firePaste(page, text) {
  await page.evaluate(t => {
    const dt = new DataTransfer();
    dt.setData('text/plain', t);
    const target = document.activeElement ?? document.querySelector('[role=grid]');
    target.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  }, text);
  await page.waitForTimeout(200);
}

const browser = await chromium.launch();
try {
  // ---------- 데스크톱 기본 ----------
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true, locale: 'ko-KR', permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));

  let t0 = Date.now();
  await page.goto(BASE);
  await page.waitForSelector(cell(0, COL.name));
  record('render.40x6', true, { ms: Date.now() - t0, renderedRows: await page.locator('[role=rfdg-body] tr').count() });

  // 1) 환산 계산이 독립 구현과 일치하는가 (40행 전부)
  {
    let mismatches = [];
    for (let r = 0; r < 40; r++) {
      await page.evaluate(() => 0);
      const loc = page.locator(cell(r, COL.total));
      if ((await loc.count()) === 0) {
        await page.locator(cell(Math.max(0, r - 1), COL.lab1)).click();
        await page.keyboard.press('ArrowDown');
        await page.waitForTimeout(50);
      }
      const v = await readRow(page, r);
      if (Number(v.total) !== expectedTotal(v)) mismatches.push({ r, shown: v.total, expected: expectedTotal(v) });
    }
    record('grading.total-matches-independent-calc', mismatches.length === 0, { rows: 40, mismatches });
    await page.keyboard.press('Control+Home');
  }

  // 2) 키보드로 점수 입력 → 환산 재계산
  {
    await page.locator(cell(0, COL.lab1)).click();
    await page.keyboard.type('3');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    const v = await readRow(page, 0);
    record('edit.keyboard-number', v.lab1 === '3' && Number(v.total) === expectedTotal(v), { lab1: v.lab1, total: v.total, expected: expectedTotal(v) });
  }

  // 3) 범위 밖 값 입력(10점 만점에 15)
  {
    await page.locator(cell(1, COL.lab1)).click();
    const before = await cellText(page, 1, COL.lab1);
    await page.keyboard.type('15');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    const editorOpen = await page.locator('[role=grid] input').count();
    const after = await cellText(page, 1, COL.lab1);
    record('edit.out-of-range-rejected', after === before, { before, after, editorStillOpen: editorOpen > 0, note: 'parseValue가 예외를 던질 때의 동작' });
    await page.keyboard.press('Escape');
  }

  // 4) 빈 값 입력 = 미제출
  {
    await page.locator(cell(2, COL.lab2)).click();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    const after = await cellText(page, 2, COL.lab2);
    record('edit.blank-means-missing', after === '미제출', { after });
  }

  // 5) 엑셀에서 복사한 2x3 블록 붙여넣기
  {
    await page.locator(cell(4, COL.lab1)).click();
    await firePaste(page, '9\t8\t7\r\n6\t5\t4\r\n');
    const r4 = await readRow(page, 4), r5 = await readRow(page, 5);
    const ok = [r4.lab1, r4.lab2, r4.lab3, r5.lab1, r5.lab2, r5.lab3].join(',') === '9,8,7,6,5,4';
    record('paste.excel-block-2x3', ok && Number(r4.total) === expectedTotal(r4), { row4: [r4.lab1, r4.lab2, r4.lab3], row5: [r5.lab1, r5.lab2, r5.lab3], total4: r4.total });
  }

  // 6) 잘못된 값 붙여넣기는 거부되고 오류가 보고되는가
  {
    await page.locator(cell(6, COL.lab1)).click();
    const before = await cellText(page, 6, COL.lab1);
    await firePaste(page, '99');
    const after = await cellText(page, 6, COL.lab1);
    const msg = await page.getByTestId('message').innerText();
    record('paste.invalid-rejected-with-error', after === before && msg.includes('parseValueFailed'), { before, after, message: msg });
  }

  // 7) 범위 복사(Ctrl+C) → 엑셀 형식(탭, 줄바꿈) 텍스트
  {
    await page.locator(cell(4, COL.lab1)).click();
    await page.keyboard.press('Shift+ArrowRight');
    await page.keyboard.press('Shift+ArrowDown');
    await page.keyboard.press('Control+c');
    await page.waitForTimeout(300);
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    const cells = copied.split(/\r\n|\r|\n/).filter(Boolean).map(l => l.split('\t'));
    record('copy.range-as-tsv', JSON.stringify(cells) === JSON.stringify([['9', '8'], ['6', '5']]), {
      copied: JSON.stringify(copied), note: '줄 구분 문자는 OS 클립보드가 바꿀 수 있어 셀 값만 비교',
    });
    await page.keyboard.press('Escape');
  }

  // 8) 한글 입력: (a) 셀 선택 후 바로 한글 입력(조합 시작)  (b) Enter로 편집기 연 뒤 한글 입력
  const cdp = await ctx.newCDPSession(page);
  const imeType = async syllables => {
    // 실제 IME처럼 자모 조합 과정을 흉내 낸다: 각 음절을 조합 중 상태로 보낸 뒤 확정(insertText)
    for (const s of syllables) {
      for (const partial of s.steps) {
        await cdp.send('Input.imeSetComposition', { text: partial, selectionStart: partial.length, selectionEnd: partial.length });
        await page.waitForTimeout(30);
      }
      await cdp.send('Input.insertText', { text: s.final });
      await page.waitForTimeout(30);
    }
  };
  const 한글 = [{ steps: ['ㅎ', '하', '한'], final: '한' }, { steps: ['ㄱ', '그', '글'], final: '글' }];
  {
    await page.locator(cell(0, COL.memo)).click();
    await imeType(한글);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    const a = await cellText(page, 0, COL.memo);
    record('ime.type-hangul-without-opening-editor', a === '한글', { got: JSON.stringify(a), expected: '한글', note: 'CDP 조합 이벤트로 흉내 낸 결과. 실제 OS 입력기로 재확인 필요' });

    await page.locator(cell(1, COL.memo)).click();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(100);
    await imeType(한글);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    const b = await cellText(page, 1, COL.memo);
    record('ime.type-hangul-after-enter', b === '한글', { got: JSON.stringify(b), expected: '한글' });

    await page.locator(cell(2, COL.memo)).dblclick();
    await page.waitForTimeout(100);
    await imeType(한글);
    // 조합 중(아직 확정 전)에 Enter. 그리드가 편집을 끝내지 않고 조합 확정을 기다리는지 본다.
    // 자동 환경에서는 Enter가 조합을 확정하지 못하므로 결과는 참고용(INFO)이다.
    await cdp.send('Input.imeSetComposition', { text: '다', selectionStart: 1, selectionEnd: 1 });
    await page.keyboard.press('Enter');
    await page.waitForTimeout(200);
    const editorValue = await page.evaluate(() => document.querySelector('[role=grid] input')?.value ?? null);
    const c = await cellText(page, 2, COL.memo);
    await page.keyboard.press('Escape');
    record('ime.enter-during-composition', null, {
      editorKeptOpen: editorValue !== null, editorValue, cellAfterEnter: JSON.stringify(c),
      note: '조합 중 Enter를 편집 종료로 처리하지 않음(중복 입력 방지 동작). 실제 입력기에서 Enter 한 번에 확정, 저장되는지는 수동 확인 필요',
    });
  }

  // 9) 엑셀, CSV 내보내기
  {
    const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: '엑셀(xlsx) 내보내기' }).click()]);
    const xlsx = path.join(OUT, 'export.xlsx');
    await dl.saveAs(xlsx);
    const list = execFileSync('unzip', ['-l', xlsx]).toString();
    let sheetText = '';
    for (const f of ['xl/sharedStrings.xml', 'xl/worksheets/sheet1.xml']) {
      try { sheetText += execFileSync('unzip', ['-p', xlsx, f]).toString(); } catch {}
    }
    record('export.xlsx', sheetText.includes('김민준') && sheetText.includes('미제출'), {
      suggestedFileName: dl.suggestedFilename(), fileNameNote: '헤드리스 Chromium은 한글 download 파일명을 "download"로 바꿈(직접 만든 a[download]도 동일, 라이브러리 문제 아님)', bytes: fs.statSync(xlsx).size,
      parts: list.split('\n').filter(l => l.includes('xl/')).map(l => l.trim().split(/\s+/).pop()),
      hasKoreanName: sheetText.includes('김민준'), hasMissingLabel: sheetText.includes('미제출'),
    });

    const [dl2] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'CSV 내보내기' }).click()]);
    const csv = path.join(OUT, 'export.csv');
    await dl2.saveAs(csv);
    const buf = fs.readFileSync(csv);
    const bom = buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf;
    record('export.csv-utf8-bom', bom, { firstLine: buf.toString('utf8').split(/\r?\n/)[0].replace('﻿', ''), bom });
  }

  // 10) 접근성 자동 점검(axe-core)과 접근성 트리
  {
    await page.goto(BASE);
    await page.waitForSelector(cell(0, COL.name));
    await page.addScriptTag({ content: AXE });
    const axe = await page.evaluate(async () => {
      const r = await window.axe.run(document.querySelector('.app-grid'), { resultTypes: ['violations'] });
      return r.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help }));
    });
    record('a11y.axe-violations', axe.length === 0, { count: axe.length, violations: axe });
    const tree = await page.locator('[role=grid]').ariaSnapshot().catch(e => String(e));
    fs.writeFileSync(path.join(OUT, 'aria-snapshot.txt'), tree);
    const hasRows = /- row/.test(tree), hasCells = /- (gridcell|cell)/.test(tree), hasColumnHeaders = /- columnheader/.test(tree);
    record('a11y.tree-has-rows-cells-headers', hasRows && hasCells && hasColumnHeaders, { hasRows, hasCells, hasColumnHeaders, firstLines: tree.split('\n').slice(0, 8) });
  }

  // 11) 키보드만으로 이동, 편집
  {
    await page.locator('[role=grid]').focus();
    await page.keyboard.press('Control+Home');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.type('6');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    const v = await cellText(page, 1, COL.lab1);
    record('a11y.keyboard-only-edit', v === '6', { cell: 'r1 lab1', got: v });
  }

  record('runtime.errors', errors.length === 0, { errors: errors.slice(0, 5) });

  await page.screenshot({ path: path.join(OUT, 'desktop.png') });
  const shotCtx = await browser.newContext({ viewport: { width: 1440, height: 760 }, deviceScaleFactor: 2 });
  const shot = await shotCtx.newPage();
  await shot.goto(BASE);
  await shot.waitForSelector(cell(0, COL.name));
  await shot.locator(cell(0, COL.pf2)).click();
  await shot.screenshot({ path: path.join(OUT, 'gradebook.png') });
  await shotCtx.close();
  await ctx.close();

  // ---------- 태블릿 터치 ----------
  {
    const tctx = await browser.newContext({ viewport: { width: 1180, height: 820 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
    const tp = await tctx.newPage();
    await tp.goto(BASE);
    await tp.waitForSelector(cell(0, COL.name));
    await tp.locator(cell(3, COL.lab1)).tap();
    const selected = await tp.evaluate(s => {
      const el = document.querySelector(s);
      return { cls: el?.className, attrs: el ? [...el.attributes].map(a => a.name).filter(n => /active|select|focus/.test(n)) : [] };
    }, cell(3, COL.lab1));
    await tp.locator(cell(3, COL.lab1)).tap();
    await tp.waitForTimeout(80);
    await tp.locator(cell(3, COL.lab1)).tap();
    await tp.waitForTimeout(250);
    const editorOpened = (await tp.locator('[role=grid] input').count()) > 0;
    // 가로 스크롤(터치 스와이프)
    const sc = tp.locator('[role=rfdg-scroll-container]').first();
    const box = await sc.boundingBox();
    const before = await tp.evaluate(() => document.querySelector('[role=rfdg-scroll-container]')?.scrollLeft ?? -1);
    if (box) {
      const c = await tp.context().newCDPSession(tp);
      const y = box.y + 120, x0 = box.x + box.width - 50, x1 = box.x + 200;
      await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y }] });
      for (let i = 1; i <= 10; i++) await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 - ((x0 - x1) * i) / 10, y }] });
      await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await tp.waitForTimeout(400);
    }
    const after = await tp.evaluate(() => document.querySelector('[role=rfdg-scroll-container]')?.scrollLeft ?? -1);
    record('touch.tablet', editorOpened, { selectionOnTap: selected, doubleTapOpensEditor: editorOpened, swipeScrollLeft: { before, after } });
    await tp.screenshot({ path: path.join(OUT, 'tablet.png') });
    await tctx.close();
  }

  // ---------- 성능 ----------
  for (const [students, extra] of [[40, 24], [1000, 24]]) {
    const pctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const pp = await pctx.newPage();
    t0 = Date.now();
    await pp.goto(`${BASE}/?students=${students}&extra=${extra}`);
    await pp.waitForSelector(cell(0, COL.name));
    const loadMs = Date.now() - t0;
    const cols = 6 + extra;
    await pp.locator(cell(0, COL.lab1)).click();
    t0 = Date.now();
    for (let i = 0; i < 30; i++) await pp.keyboard.press('ArrowDown');
    await pp.waitForTimeout(16);
    const arrowMs = (Date.now() - t0) / 30;
    t0 = Date.now();
    await pp.keyboard.type('5');
    await pp.keyboard.press('Enter');
    await pp.waitForFunction(s => document.querySelector(s)?.textContent === '5', cell(30, COL.lab1), { timeout: 5000 }).catch(() => {});
    const editMs = Date.now() - t0;
    const domRows = await pp.locator('[role=rfdg-body] tr').count();
    record(`perf.${students}students-x-${cols}cols`, loadMs < 3000 && editMs < 500, { loadMs, arrowKeyAvgMs: Math.round(arrowMs), editCommitMs: editMs, renderedDomRows: domRows });
    await pctx.close();
  }
} finally {
  await browser.close();
  fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(results, null, 2));
}
