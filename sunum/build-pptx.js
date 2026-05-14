/**
 * Build the Group 7 Jest presentation PPTX.
 * Run with: node build-pptx.js
 */
const pptxgen = require('pptxgenjs');

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.3 × 7.5 inches
pres.title = 'JEST — JavaScript Testing Framework';
pres.author = 'Group 7';

// ────────────────────────────────────────────────────────────────────
// Palette — Midnight Executive (deep navy, ice blue accents)
// ────────────────────────────────────────────────────────────────────
const NAVY      = '0F172A'; // primary background
const NAVY2     = '1E293B'; // card background on dark slides
const BLUE      = '3B82F6'; // bright accent
const BLUE_DARK = '1E40AF'; // secondary accent
const ICE       = 'CBD5E1'; // muted body text on dark
const WHITE     = 'FFFFFF';
const OFFWHITE  = 'F8FAFC';
const MINT      = '34D399'; // success / pass color
const AMBER     = 'FBBF24'; // warning / highlight
const CORAL     = 'F87171'; // error / break color

const SLIDE_W = 13.3;
const SLIDE_H = 7.5;

// ────────────────────────────────────────────────────────────────────
// Helpers
// ────────────────────────────────────────────────────────────────────
function addFooter(slide, pageNum, total) {
  slide.addText(`Group 7  •  Jest Presentation  •  ${pageNum} / ${total}`, {
    x: 0.5, y: 7.05, w: 12.3, h: 0.3,
    fontSize: 9, fontFace: 'Calibri', color: ICE, align: 'left',
  });
}

function addSlideTitle(slide, title, kicker) {
  if (kicker) {
    slide.addText(kicker.toUpperCase(), {
      x: 0.6, y: 0.45, w: 12, h: 0.35,
      fontSize: 12, bold: true, fontFace: 'Calibri', color: BLUE,
      charSpacing: 4, margin: 0,
    });
  }
  slide.addText(title, {
    x: 0.6, y: kicker ? 0.8 : 0.6, w: 12, h: 0.9,
    fontSize: 38, bold: true, fontFace: 'Georgia', color: NAVY,
    margin: 0,
  });
}

const TOTAL_SLIDES = 15;
const slides = [];

// ════════════════════════════════════════════════════════════════════
// SLIDE 1 — TITLE
// ════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: NAVY };

  // Decorative diagonal stripe
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 6.8, w: SLIDE_W, h: 0.05, fill: { color: BLUE }, line: { type: 'none' },
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 6.9, w: SLIDE_W, h: 0.03, fill: { color: BLUE_DARK }, line: { type: 'none' },
  });

  s.addText('JEST', {
    x: 0.6, y: 1.0, w: 12, h: 1.6,
    fontSize: 120, bold: true, fontFace: 'Georgia',
    color: WHITE, charSpacing: 12, margin: 0,
  });

  s.addText('JavaScript Testing Framework', {
    x: 0.6, y: 2.7, w: 12, h: 0.6,
    fontSize: 28, fontFace: 'Calibri', color: BLUE, italic: true, margin: 0,
  });

  s.addText('Software Quality Assurance & Testing  •  Group 7', {
    x: 0.6, y: 3.5, w: 12, h: 0.4,
    fontSize: 16, fontFace: 'Calibri', color: ICE, margin: 0,
  });

  // Names block
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6, y: 4.5, w: 6, h: 2,
    fill: { color: NAVY2 }, line: { color: BLUE, width: 0.5 },
  });
  s.addText([
    { text: 'TEAM MEMBERS', options: { bold: true, fontSize: 11, color: BLUE, charSpacing: 3, breakLine: true } },
    { text: ' ', options: { fontSize: 6, breakLine: true } },
    { text: 'Muzaffer Furkan Kul', options: { bold: true, fontSize: 16, color: WHITE, breakLine: true } },
    { text: '20220203045', options: { fontSize: 11, color: ICE, breakLine: true } },
    { text: ' ', options: { fontSize: 4, breakLine: true } },
    { text: 'Kerem Özalay', options: { bold: true, fontSize: 16, color: WHITE, breakLine: true } },
    { text: '20210203017', options: { fontSize: 11, color: ICE, breakLine: true } },
    { text: ' ', options: { fontSize: 4, breakLine: true } },
    { text: 'Atakan Ergitürk', options: { bold: true, fontSize: 16, color: WHITE, breakLine: true } },
    { text: '20210203028', options: { fontSize: 11, color: ICE } },
  ], { x: 0.85, y: 4.65, w: 5.6, h: 1.8, fontFace: 'Calibri', margin: 0 });

  // Stats block
  s.addShape(pres.shapes.RECTANGLE, {
    x: 7.0, y: 4.5, w: 5.6, h: 2,
    fill: { color: NAVY2 }, line: { color: BLUE, width: 0.5 },
  });
  s.addText([
    { text: 'PROJECT', options: { bold: true, fontSize: 11, color: BLUE, charSpacing: 3, breakLine: true } },
    { text: ' ', options: { fontSize: 6, breakLine: true } },
    { text: 'TrendyShop', options: { bold: true, fontSize: 20, color: WHITE, breakLine: true } },
    { text: 'E-Commerce Order Engine', options: { fontSize: 13, color: ICE, italic: true, breakLine: true } },
    { text: ' ', options: { fontSize: 6, breakLine: true } },
    { text: '100 ', options: { bold: true, fontSize: 18, color: MINT } },
    { text: 'tests  •  ', options: { fontSize: 13, color: ICE } },
    { text: '97% ', options: { bold: true, fontSize: 18, color: MINT } },
    { text: 'coverage  •  ', options: { fontSize: 13, color: ICE } },
    { text: '3 ', options: { bold: true, fontSize: 18, color: MINT } },
    { text: 'modules', options: { fontSize: 13, color: ICE } },
  ], { x: 7.25, y: 4.65, w: 5.2, h: 1.8, fontFace: 'Calibri', margin: 0 });
}

// ════════════════════════════════════════════════════════════════════
// SLIDE 2 — AGENDA
// ════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: OFFWHITE };
  addSlideTitle(s, 'Today\'s Agenda', 'Outline');

  const items = [
    ['1', 'Why Testing Matters', 'The cost of skipping tests'],
    ['2', 'What is Jest?', 'History, philosophy, ecosystem'],
    ['3', 'Jest vs Alternatives', 'Mocha, Jasmine, Vitest'],
    ['4', 'Core Concepts', 'describe, test, expect, matchers'],
    ['5', 'Live Demo — Kerem', 'Cart & Inventory module'],
    ['6', 'Live Demo — Atakan', 'Discount Engine + Snapshots'],
    ['7', 'Live Demo — Furkan', 'Mocking + Integration'],
    ['8', 'Coverage Report & Conclusion', 'Q&A'],
  ];

  const startY = 2.0;
  const rowH = 0.55;
  items.forEach((item, i) => {
    const y = startY + i * rowH;
    s.addShape(pres.shapes.OVAL, {
      x: 0.7, y: y, w: 0.42, h: 0.42,
      fill: { color: BLUE }, line: { type: 'none' },
    });
    s.addText(item[0], {
      x: 0.7, y: y, w: 0.42, h: 0.42,
      fontSize: 14, bold: true, color: WHITE, align: 'center', valign: 'middle',
      fontFace: 'Calibri', margin: 0,
    });
    s.addText(item[1], {
      x: 1.4, y: y + 0.02, w: 6.5, h: 0.4,
      fontSize: 18, bold: true, color: NAVY, fontFace: 'Calibri', margin: 0,
    });
    s.addText(item[2], {
      x: 7.9, y: y + 0.05, w: 5, h: 0.35,
      fontSize: 13, color: '64748B', fontFace: 'Calibri', italic: true, margin: 0,
    });
  });

  addFooter(s, 2, TOTAL_SLIDES);
}

// ════════════════════════════════════════════════════════════════════
// SLIDE 3 — WHY TESTING?
// ════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: OFFWHITE };
  addSlideTitle(s, 'Why Do We Test Software?', 'The Problem');

  // Three real-world disaster examples as cards
  const disasters = [
    { year: '1996', title: 'Ariane 5', cost: '$370M', desc: 'Integer overflow in flight software. Rocket destroyed itself 40 seconds after launch.' },
    { year: '1999', title: 'Mars Climate Orbiter', cost: '$125M', desc: 'Unit conversion mismatch (metric vs imperial). Spacecraft burned in the Mars atmosphere.' },
    { year: '2012', title: 'Knight Capital', cost: '$440M', desc: 'Dormant code path re-activated during deploy. Lost in 45 minutes of trading.' },
  ];

  const cardW = 4.0, cardH = 3.3, gap = 0.25;
  const startX = (SLIDE_W - (3 * cardW + 2 * gap)) / 2;
  disasters.forEach((d, i) => {
    const x = startX + i * (cardW + gap);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 2.2, w: cardW, h: cardH,
      fill: { color: WHITE }, line: { color: 'E2E8F0', width: 1 },
      shadow: { type: 'outer', color: '000000', blur: 8, offset: 2, angle: 135, opacity: 0.06 },
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 2.2, w: cardW, h: 0.08, fill: { color: CORAL }, line: { type: 'none' },
    });
    s.addText(d.year, {
      x: x + 0.3, y: 2.45, w: 2, h: 0.4,
      fontSize: 12, fontFace: 'Calibri', color: '64748B', charSpacing: 3, bold: true, margin: 0,
    });
    s.addText(d.title, {
      x: x + 0.3, y: 2.8, w: cardW - 0.6, h: 0.6,
      fontSize: 22, bold: true, fontFace: 'Georgia', color: NAVY, margin: 0,
    });
    s.addText(d.cost, {
      x: x + 0.3, y: 3.45, w: cardW - 0.6, h: 0.6,
      fontSize: 32, bold: true, fontFace: 'Georgia', color: CORAL, margin: 0,
    });
    s.addText(d.desc, {
      x: x + 0.3, y: 4.1, w: cardW - 0.6, h: 1.3,
      fontSize: 13, fontFace: 'Calibri', color: '475569', margin: 0,
    });
  });

  s.addText('Automated tests catch these failures before they reach production.', {
    x: 0.6, y: 6.0, w: 12, h: 0.6,
    fontSize: 18, italic: true, fontFace: 'Georgia', color: NAVY, align: 'center', margin: 0,
  });

  addFooter(s, 3, TOTAL_SLIDES);
}

// ════════════════════════════════════════════════════════════════════
// SLIDE 4 — WHAT IS JEST?
// ════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: OFFWHITE };
  addSlideTitle(s, 'What is Jest?', 'Introduction');

  // Left column — definition
  s.addText('A JavaScript testing framework built by Meta (Facebook) — designed to work out of the box for any JavaScript project.', {
    x: 0.6, y: 1.9, w: 6.2, h: 1.3,
    fontSize: 17, fontFace: 'Calibri', color: NAVY, margin: 0,
  });

  const features = [
    ['Zero config', 'Works without setup files'],
    ['All-in-one', 'Assertions + mocks + coverage'],
    ['Fast', 'Parallel execution by default'],
    ['Snapshot tests', 'Capture and compare outputs'],
    ['Watch mode', 'Re-run on file save'],
  ];
  features.forEach((f, i) => {
    const y = 3.4 + i * 0.55;
    s.addShape(pres.shapes.OVAL, {
      x: 0.7, y, w: 0.32, h: 0.32, fill: { color: BLUE }, line: { type: 'none' },
    });
    s.addText('✓', {
      x: 0.7, y, w: 0.32, h: 0.32, fontSize: 14, bold: true, color: WHITE,
      align: 'center', valign: 'middle', fontFace: 'Calibri', margin: 0,
    });
    s.addText(f[0], {
      x: 1.2, y: y - 0.03, w: 2.5, h: 0.4,
      fontSize: 16, bold: true, color: NAVY, fontFace: 'Calibri', margin: 0,
    });
    s.addText(f[1], {
      x: 3.7, y: y - 0.01, w: 3.2, h: 0.4,
      fontSize: 13, color: '475569', fontFace: 'Calibri', margin: 0,
    });
  });

  // Right column — code sample
  s.addShape(pres.shapes.RECTANGLE, {
    x: 7.5, y: 1.9, w: 5.2, h: 4.5,
    fill: { color: NAVY }, line: { color: BLUE, width: 0.5 },
  });
  s.addText('YOUR FIRST JEST TEST', {
    x: 7.7, y: 2.0, w: 5, h: 0.35,
    fontSize: 10, bold: true, color: BLUE, charSpacing: 3, fontFace: 'Calibri', margin: 0,
  });

  s.addText([
    { text: 'function ', options: { color: '93C5FD' } },
    { text: 'add', options: { color: 'FBBF24' } },
    { text: '(a, b) { ', options: { color: ICE } },
    { text: 'return', options: { color: '93C5FD' } },
    { text: ' a + b; }', options: { color: ICE, breakLine: true } },
    { text: ' ', options: { breakLine: true } },
    { text: 'test', options: { color: 'FBBF24' } },
    { text: '(', options: { color: ICE } },
    { text: "'2 + 2 equals 4'", options: { color: '86EFAC' } },
    { text: ', () => {', options: { color: ICE, breakLine: true } },
    { text: '  ', options: { color: ICE } },
    { text: 'expect', options: { color: 'FBBF24' } },
    { text: '(', options: { color: ICE } },
    { text: 'add', options: { color: 'FBBF24' } },
    { text: '(2, 2)).', options: { color: ICE } },
    { text: 'toBe', options: { color: 'FBBF24' } },
    { text: '(4);', options: { color: ICE, breakLine: true } },
    { text: '});', options: { color: ICE, breakLine: true } },
    { text: ' ', options: { breakLine: true } },
    { text: '$ ', options: { color: MINT } },
    { text: 'npm test', options: { color: WHITE, breakLine: true } },
    { text: ' ', options: { breakLine: true } },
    { text: 'PASS', options: { color: NAVY, bold: true, highlight: MINT } },
    { text: '  ./add.test.js', options: { color: ICE, breakLine: true } },
    { text: '  ✓ 2 + 2 equals 4 (3 ms)', options: { color: MINT } },
  ], {
    x: 7.7, y: 2.45, w: 4.9, h: 3.9,
    fontSize: 14, fontFace: 'Consolas', margin: 0,
  });

  addFooter(s, 4, TOTAL_SLIDES);
}

// ════════════════════════════════════════════════════════════════════
// SLIDE 5 — JEST vs ALTERNATIVES
// ════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: OFFWHITE };
  addSlideTitle(s, 'Jest vs. Alternatives', 'Comparison');

  const rows = [
    [{ text: 'Feature', options: { bold: true, color: WHITE, fill: { color: NAVY } } },
     { text: 'Jest',     options: { bold: true, color: WHITE, fill: { color: BLUE_DARK } } },
     { text: 'Mocha',    options: { bold: true, color: NAVY,  fill: { color: 'E2E8F0' } } },
     { text: 'Jasmine',  options: { bold: true, color: NAVY,  fill: { color: 'E2E8F0' } } },
     { text: 'Vitest',   options: { bold: true, color: NAVY,  fill: { color: 'E2E8F0' } } }],
    ['Built-in assertions', '✓', '✗ (Chai)', '✓', '✓'],
    ['Built-in mocking',     '✓', '✗ (Sinon)', '✓', '✓'],
    ['Snapshot testing',     '✓', 'plugin',    '✗', '✓'],
    ['Coverage report',      '✓', 'plugin',    '✗', '✓'],
    ['Watch mode',           '✓', 'plugin',    '✗', '✓'],
    ['Zero config',          '✓', '✗',         '✓', '✓'],
    ['Best for',
      'React, Node general',
      'Custom setups',
      'Angular (legacy)',
      'Vite projects'],
  ];

  s.addTable(rows, {
    x: 0.6, y: 1.9, w: 12, h: 4.4,
    colW: [3.2, 2.2, 2.2, 2.2, 2.2],
    rowH: 0.55,
    fontSize: 13, fontFace: 'Calibri', align: 'center', valign: 'middle',
    border: { type: 'solid', color: 'CBD5E1', pt: 0.5 },
    color: NAVY,
  });

  s.addText('Jest is the only framework where every essential testing capability ships in the box.', {
    x: 0.6, y: 6.5, w: 12, h: 0.4,
    fontSize: 14, italic: true, color: '475569', align: 'center', fontFace: 'Georgia', margin: 0,
  });

  addFooter(s, 5, TOTAL_SLIDES);
}

// ════════════════════════════════════════════════════════════════════
// SLIDE 6 — CORE CONCEPTS
// ════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: OFFWHITE };
  addSlideTitle(s, 'Core Concepts', 'The Vocabulary');

  const concepts = [
    { kw: 'describe()', short: 'Grouping', long: 'Logical container for related tests. Can be nested.' },
    { kw: 'test() / it()', short: 'A single assertion', long: 'Defines one test case with a human-readable label.' },
    { kw: 'expect()', short: 'The assertion', long: 'The thing you are verifying — paired with a matcher.' },
    { kw: 'matchers', short: 'The comparison', long: 'toBe, toEqual, toThrow, toContain, toMatch, ...' },
    { kw: 'beforeEach', short: 'Setup', long: 'Runs before every test in the describe block.' },
    { kw: 'jest.mock()', short: 'Mocking', long: 'Replace a real dependency with a fake — most powerful tool.' },
  ];

  const cardW = 4.0, cardH = 1.5, gap = 0.18;
  concepts.forEach((c, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 0.65 + col * (cardW + gap);
    const y = 1.95 + row * (cardH + gap);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: cardW, h: cardH,
      fill: { color: WHITE }, line: { color: 'E2E8F0', width: 1 },
      shadow: { type: 'outer', color: '000000', blur: 6, offset: 1, angle: 135, opacity: 0.05 },
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 0.1, h: cardH, fill: { color: BLUE }, line: { type: 'none' },
    });
    s.addText(c.kw, {
      x: x + 0.25, y: y + 0.15, w: cardW - 0.4, h: 0.4,
      fontSize: 18, bold: true, color: NAVY, fontFace: 'Consolas', margin: 0,
    });
    s.addText(c.short.toUpperCase(), {
      x: x + 0.25, y: y + 0.55, w: cardW - 0.4, h: 0.3,
      fontSize: 9, color: BLUE_DARK, charSpacing: 2, bold: true, fontFace: 'Calibri', margin: 0,
    });
    s.addText(c.long, {
      x: x + 0.25, y: y + 0.85, w: cardW - 0.4, h: 0.55,
      fontSize: 12, color: '475569', fontFace: 'Calibri', margin: 0,
    });
  });

  s.addText('These six keywords cover ~80% of all Jest code you will ever write.', {
    x: 0.6, y: 5.6, w: 12, h: 0.4,
    fontSize: 14, italic: true, color: '475569', align: 'center', fontFace: 'Georgia', margin: 0,
  });

  addFooter(s, 6, TOTAL_SLIDES);
}

// ════════════════════════════════════════════════════════════════════
// SLIDE 7 — PROJECT ARCHITECTURE
// ════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: OFFWHITE };
  addSlideTitle(s, 'TrendyShop Architecture', 'Our Project');

  // Three module boxes in a row
  const moduleW = 3.4, moduleH = 2.0, gap = 0.4;
  const totalW = 3 * moduleW + 2 * gap;
  const startX = (SLIDE_W - totalW) / 2;

  const mods = [
    { name: 'Cart & Inventory',  owner: 'Kerem',  files: 'Cart.js · Inventory.js', tests: '40 tests' },
    { name: 'Discount Engine',   owner: 'Atakan', files: 'DiscountEngine.js · Coupon.js', tests: '22 tests' },
    { name: 'Payment & Order',   owner: 'Furkan', files: 'Payment · Shipping · Order', tests: '38 tests' },
  ];

  mods.forEach((m, i) => {
    const x = startX + i * (moduleW + gap);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.9, w: moduleW, h: moduleH,
      fill: { color: NAVY }, line: { type: 'none' },
      shadow: { type: 'outer', color: '000000', blur: 8, offset: 2, angle: 135, opacity: 0.15 },
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.9, w: moduleW, h: 0.1, fill: { color: BLUE }, line: { type: 'none' },
    });
    s.addText(`MODULE ${i + 1}`, {
      x: x + 0.2, y: 2.05, w: 2, h: 0.3, fontSize: 10, bold: true,
      color: BLUE, charSpacing: 3, fontFace: 'Calibri', margin: 0,
    });
    s.addText(m.name, {
      x: x + 0.2, y: 2.4, w: moduleW - 0.4, h: 0.55,
      fontSize: 22, bold: true, color: WHITE, fontFace: 'Georgia', margin: 0,
    });
    s.addText(m.owner.toUpperCase(), {
      x: x + 0.2, y: 3.0, w: moduleW - 0.4, h: 0.35,
      fontSize: 13, color: MINT, bold: true, fontFace: 'Calibri', charSpacing: 2, margin: 0,
    });
    s.addText(m.files, {
      x: x + 0.2, y: 3.35, w: moduleW - 0.4, h: 0.3,
      fontSize: 11, color: ICE, fontFace: 'Consolas', margin: 0,
    });
    s.addText(m.tests, {
      x: x + 0.2, y: 3.65, w: moduleW - 0.4, h: 0.25,
      fontSize: 13, color: WHITE, bold: true, fontFace: 'Calibri', margin: 0,
    });
  });

  // Integration test box (bottom, spanning all three)
  s.addShape(pres.shapes.RECTANGLE, {
    x: startX, y: 4.3, w: totalW, h: 1.5,
    fill: { color: BLUE_DARK }, line: { type: 'none' },
  });
  s.addText('integration.test.js', {
    x: startX + 0.3, y: 4.45, w: 6, h: 0.5,
    fontSize: 20, bold: true, color: WHITE, fontFace: 'Consolas', margin: 0,
  });
  s.addText('End-to-end test using REAL Cart, Inventory, DiscountEngine, OrderService — only the outermost HTTP layer is mocked.', {
    x: startX + 0.3, y: 4.95, w: totalW - 0.6, h: 0.75,
    fontSize: 13, color: ICE, italic: true, fontFace: 'Calibri', margin: 0,
  });

  s.addText('100 tests total  •  97% line coverage  •  All green', {
    x: 0.6, y: 6.15, w: 12, h: 0.5,
    fontSize: 18, bold: true, color: NAVY, align: 'center', fontFace: 'Georgia', margin: 0,
  });

  addFooter(s, 7, TOTAL_SLIDES);
}

// ════════════════════════════════════════════════════════════════════
// SLIDE 8 — KEREM'S MODULE
// ════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: OFFWHITE };
  addSlideTitle(s, 'Module 1 — Cart & Inventory', 'Kerem Özalay');

  // Left: feature list
  s.addText('FEATURES', {
    x: 0.6, y: 1.85, w: 6, h: 0.3,
    fontSize: 11, bold: true, color: BLUE, charSpacing: 3, fontFace: 'Calibri', margin: 0,
  });

  const feats = [
    'Add / remove / update items',
    'Auto-merge duplicate products',
    'Stock reservation with rollback',
    'Subtotal & item count calculation',
    'Validation for invalid quantities',
  ];
  feats.forEach((f, i) => {
    const y = 2.3 + i * 0.45;
    s.addShape(pres.shapes.OVAL, {
      x: 0.7, y, w: 0.3, h: 0.3, fill: { color: BLUE }, line: { type: 'none' },
    });
    s.addText(f, {
      x: 1.15, y: y - 0.02, w: 5.5, h: 0.35,
      fontSize: 15, color: NAVY, fontFace: 'Calibri', margin: 0,
    });
  });

  // Right: jest features used
  s.addText('JEST FEATURES SHOWCASED', {
    x: 7.0, y: 1.85, w: 6, h: 0.3,
    fontSize: 11, bold: true, color: BLUE, charSpacing: 3, fontFace: 'Calibri', margin: 0,
  });

  const jestFeats = [
    { kw: 'describe / test', desc: 'Grouping and naming' },
    { kw: 'beforeEach', desc: 'Reset cart between tests' },
    { kw: 'toBe / toEqual', desc: 'Equality matchers' },
    { kw: 'toHaveLength', desc: 'Array length checks' },
    { kw: 'toThrow', desc: 'Error assertion' },
    { kw: 'test.each', desc: 'Parameterized test rows' },
  ];
  jestFeats.forEach((f, i) => {
    const y = 2.3 + i * 0.45;
    s.addText(f.kw, {
      x: 7.0, y, w: 2.7, h: 0.35,
      fontSize: 14, bold: true, color: NAVY, fontFace: 'Consolas', margin: 0,
    });
    s.addText(f.desc, {
      x: 9.7, y, w: 3.5, h: 0.35,
      fontSize: 13, color: '475569', fontFace: 'Calibri', margin: 0,
    });
  });

  // Bottom: stats banner
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6, y: 6.0, w: 12.1, h: 0.85,
    fill: { color: NAVY }, line: { type: 'none' },
  });
  s.addText([
    { text: '40 ', options: { fontSize: 32, bold: true, color: MINT } },
    { text: 'tests   ', options: { fontSize: 14, color: ICE } },
    { text: '•   ', options: { fontSize: 14, color: BLUE } },
    { text: '98.5% ', options: { fontSize: 32, bold: true, color: MINT } },
    { text: 'coverage   ', options: { fontSize: 14, color: ICE } },
    { text: '•   ', options: { fontSize: 14, color: BLUE } },
    { text: 'src/cart/', options: { fontSize: 14, color: ICE, fontFace: 'Consolas' } },
  ], { x: 0.6, y: 6.0, w: 12.1, h: 0.85, align: 'center', valign: 'middle', fontFace: 'Calibri', margin: 0 });

  addFooter(s, 8, TOTAL_SLIDES);
}

// ════════════════════════════════════════════════════════════════════
// SLIDE 9 — ATAKAN'S MODULE
// ════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: OFFWHITE };
  addSlideTitle(s, 'Module 2 — Discount Engine', 'Atakan Ergitürk');

  // Left: code snippet showing test.each table
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6, y: 1.85, w: 7.0, h: 4.0,
    fill: { color: NAVY }, line: { color: BLUE, width: 0.5 },
  });
  s.addText('test.each — TABLE-DRIVEN TESTS', {
    x: 0.8, y: 1.95, w: 6.5, h: 0.3,
    fontSize: 10, bold: true, color: BLUE, charSpacing: 3, fontFace: 'Calibri', margin: 0,
  });

  s.addText([
    { text: 'test.each', options: { color: 'FBBF24' } },
    { text: '`', options: { color: '86EFAC', breakLine: true } },
    { text: '  subtotal | percent | expected', options: { color: '93C5FD', breakLine: true } },
    { text: '  ${100}   | ${10}   | ${10}', options: { color: ICE, breakLine: true } },
    { text: '  ${250}   | ${20}   | ${50}', options: { color: ICE, breakLine: true } },
    { text: '  ${500}   | ${15}   | ${75}', options: { color: ICE, breakLine: true } },
    { text: '  ${1000}  | ${50}   | ${500}', options: { color: ICE, breakLine: true } },
    { text: '`', options: { color: '86EFAC' } },
    { text: '(', options: { color: ICE } },
    { text: "'$percent% off → $expected'", options: { color: '86EFAC', breakLine: true } },
    { text: ', ({...}) => {', options: { color: ICE, breakLine: true } },
    { text: '   ', options: { color: ICE } },
    { text: 'expect', options: { color: 'FBBF24' } },
    { text: '(...).', options: { color: ICE } },
    { text: 'toBeCloseTo', options: { color: 'FBBF24' } },
    { text: '(expected);', options: { color: ICE, breakLine: true } },
    { text: '});', options: { color: ICE } },
  ], {
    x: 0.8, y: 2.3, w: 6.6, h: 3.4,
    fontSize: 13, fontFace: 'Consolas', margin: 0,
  });

  // Right: snapshot testing explanation
  s.addText('SNAPSHOT TESTING', {
    x: 8.0, y: 1.85, w: 5, h: 0.3,
    fontSize: 11, bold: true, color: BLUE, charSpacing: 3, fontFace: 'Calibri', margin: 0,
  });

  s.addText('Captures the full invoice object as a "photograph" on disk.', {
    x: 8.0, y: 2.2, w: 4.8, h: 0.6,
    fontSize: 14, color: NAVY, fontFace: 'Calibri', margin: 0,
  });

  s.addText('On every subsequent run, the output is compared against the saved snapshot — any drift fails the test instantly.', {
    x: 8.0, y: 2.85, w: 4.8, h: 1.3,
    fontSize: 12, color: '475569', italic: true, fontFace: 'Calibri', margin: 0,
  });

  s.addShape(pres.shapes.RECTANGLE, {
    x: 8.0, y: 4.1, w: 4.8, h: 1.7,
    fill: { color: NAVY }, line: { color: BLUE, width: 0.5 },
  });
  s.addText([
    { text: 'expect', options: { color: 'FBBF24' } },
    { text: '(invoice).', options: { color: ICE } },
    { text: 'toMatchSnapshot', options: { color: 'FBBF24' } },
    { text: '();', options: { color: ICE, breakLine: true } },
    { text: ' ', options: { breakLine: true } },
    { text: '// Catches regressions in', options: { color: '6EE7B7', breakLine: true } },
    { text: '// every field of the output', options: { color: '6EE7B7' } },
  ], {
    x: 8.2, y: 4.25, w: 4.6, h: 1.5,
    fontSize: 13, fontFace: 'Consolas', margin: 0,
  });

  // Bottom stats
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6, y: 6.0, w: 12.1, h: 0.85,
    fill: { color: NAVY }, line: { type: 'none' },
  });
  s.addText([
    { text: '22 ', options: { fontSize: 32, bold: true, color: MINT } },
    { text: 'tests   ', options: { fontSize: 14, color: ICE } },
    { text: '•   ', options: { fontSize: 14, color: BLUE } },
    { text: '2 ', options: { fontSize: 32, bold: true, color: MINT } },
    { text: 'snapshots   ', options: { fontSize: 14, color: ICE } },
    { text: '•   ', options: { fontSize: 14, color: BLUE } },
    { text: '5 ', options: { fontSize: 32, bold: true, color: MINT } },
    { text: 'coupon types', options: { fontSize: 14, color: ICE } },
  ], { x: 0.6, y: 6.0, w: 12.1, h: 0.85, align: 'center', valign: 'middle', fontFace: 'Calibri', margin: 0 });

  addFooter(s, 9, TOTAL_SLIDES);
}

// ════════════════════════════════════════════════════════════════════
// SLIDE 10 — FURKAN'S MODULE
// ════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: OFFWHITE };
  addSlideTitle(s, 'Module 3 — Payment & Order', 'Muzaffer Furkan Kul');

  // Left: code with jest.mock
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6, y: 1.85, w: 7.0, h: 4.0,
    fill: { color: NAVY }, line: { color: BLUE, width: 0.5 },
  });
  s.addText('jest.mock — REPLACE EXTERNAL DEPENDENCIES', {
    x: 0.8, y: 1.95, w: 6.5, h: 0.3,
    fontSize: 10, bold: true, color: BLUE, charSpacing: 3, fontFace: 'Calibri', margin: 0,
  });

  s.addText([
    { text: 'jest.', options: { color: ICE } },
    { text: 'mock', options: { color: 'FBBF24' } },
    { text: '(', options: { color: ICE } },
    { text: "'axios'", options: { color: '86EFAC' } },
    { text: ');', options: { color: ICE, breakLine: true } },
    { text: ' ', options: { breakLine: true } },
    { text: 'axios.post', options: { color: ICE } },
    { text: '  // now a fake function', options: { color: '6EE7B7', breakLine: true } },
    { text: '  .', options: { color: ICE } },
    { text: 'mockRejectedValueOnce', options: { color: 'FBBF24' } },
    { text: '(', options: { color: ICE } },
    { text: 'new', options: { color: '93C5FD' } },
    { text: ' Error(', options: { color: ICE } },
    { text: "'ECONNRESET'", options: { color: '86EFAC' } },
    { text: '))', options: { color: ICE, breakLine: true } },
    { text: '  .', options: { color: ICE } },
    { text: 'mockResolvedValueOnce', options: { color: 'FBBF24' } },
    { text: '({', options: { color: ICE, breakLine: true } },
    { text: '    data: { transactionId: ', options: { color: ICE } },
    { text: "'TXN-ok'", options: { color: '86EFAC' } },
    { text: ' }', options: { color: ICE, breakLine: true } },
    { text: '  });', options: { color: ICE, breakLine: true } },
    { text: ' ', options: { breakLine: true } },
    { text: 'expect', options: { color: 'FBBF24' } },
    { text: '(result.attempt).', options: { color: ICE } },
    { text: 'toBe', options: { color: 'FBBF24' } },
    { text: '(2);', options: { color: ICE, breakLine: true } },
    { text: ' ', options: { breakLine: true } },
    { text: '// Retry logic verified without real network', options: { color: '6EE7B7' } },
  ], {
    x: 0.8, y: 2.3, w: 6.6, h: 3.4,
    fontSize: 12, fontFace: 'Consolas', margin: 0,
  });

  // Right: feature list
  s.addText('CAPABILITIES', {
    x: 8.0, y: 1.85, w: 5, h: 0.3,
    fontSize: 11, bold: true, color: BLUE, charSpacing: 3, fontFace: 'Calibri', margin: 0,
  });

  const caps = [
    'Luhn-validated card numbers',
    'HTTP gateway mocking',
    'Automatic retry on transient errors',
    '4xx vs 5xx error distinction',
    'Stock rollback on failure',
    'End-to-end integration test',
  ];
  caps.forEach((c, i) => {
    const y = 2.3 + i * 0.5;
    s.addShape(pres.shapes.OVAL, {
      x: 8.0, y, w: 0.3, h: 0.3, fill: { color: BLUE }, line: { type: 'none' },
    });
    s.addText('✓', {
      x: 8.0, y, w: 0.3, h: 0.3, fontSize: 11, bold: true, color: WHITE,
      align: 'center', valign: 'middle', fontFace: 'Calibri', margin: 0,
    });
    s.addText(c, {
      x: 8.45, y: y - 0.02, w: 4.5, h: 0.35,
      fontSize: 13, color: NAVY, fontFace: 'Calibri', margin: 0,
    });
  });

  // Bottom stats
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6, y: 6.0, w: 12.1, h: 0.85,
    fill: { color: NAVY }, line: { type: 'none' },
  });
  s.addText([
    { text: '38 ', options: { fontSize: 32, bold: true, color: MINT } },
    { text: 'tests   ', options: { fontSize: 14, color: ICE } },
    { text: '•   ', options: { fontSize: 14, color: BLUE } },
    { text: '100% ', options: { fontSize: 32, bold: true, color: MINT } },
    { text: 'function coverage   ', options: { fontSize: 14, color: ICE } },
    { text: '•   ', options: { fontSize: 14, color: BLUE } },
    { text: 'zero ', options: { fontSize: 32, bold: true, color: MINT } },
    { text: 'real HTTP calls', options: { fontSize: 14, color: ICE } },
  ], { x: 0.6, y: 6.0, w: 12.1, h: 0.85, align: 'center', valign: 'middle', fontFace: 'Calibri', margin: 0 });

  addFooter(s, 10, TOTAL_SLIDES);
}

// ════════════════════════════════════════════════════════════════════
// SLIDE 11 — MOCKING DEEP DIVE
// ════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: OFFWHITE };
  addSlideTitle(s, 'Why Mocking Matters', 'The Killer Feature');

  // Two-column layout: with-mocks vs without-mocks
  const colW = 5.8, colY = 1.9, colH = 4.7;

  // Without mocks (left, problematic)
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6, y: colY, w: colW, h: colH,
    fill: { color: WHITE }, line: { color: CORAL, width: 1.5 },
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6, y: colY, w: colW, h: 0.55, fill: { color: CORAL }, line: { type: 'none' },
  });
  s.addText('WITHOUT MOCKING', {
    x: 0.8, y: colY + 0.12, w: colW - 0.4, h: 0.35,
    fontSize: 14, bold: true, color: WHITE, charSpacing: 3, fontFace: 'Calibri', margin: 0,
  });

  const probs = [
    'Real money charged on test runs',
    'Tests fail when third-party APIs are down',
    'Slow execution (network round trips)',
    'Hard to test rare error paths',
    'Non-deterministic results',
  ];
  probs.forEach((p, i) => {
    const y = colY + 0.85 + i * 0.65;
    s.addText('✗', {
      x: 0.85, y, w: 0.3, h: 0.3, fontSize: 16, bold: true, color: CORAL,
      fontFace: 'Calibri', margin: 0,
    });
    s.addText(p, {
      x: 1.2, y, w: colW - 0.7, h: 0.55,
      fontSize: 14, color: NAVY, fontFace: 'Calibri', margin: 0,
    });
  });

  // With mocks (right, solution)
  const rx = 0.6 + colW + 0.4;
  s.addShape(pres.shapes.RECTANGLE, {
    x: rx, y: colY, w: colW, h: colH,
    fill: { color: WHITE }, line: { color: MINT, width: 1.5 },
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: rx, y: colY, w: colW, h: 0.55, fill: { color: '047857' }, line: { type: 'none' },
  });
  s.addText('WITH jest.mock()', {
    x: rx + 0.2, y: colY + 0.12, w: colW - 0.4, h: 0.35,
    fontSize: 14, bold: true, color: WHITE, charSpacing: 3, fontFace: 'Calibri', margin: 0,
  });

  const sols = [
    'Fully isolated unit tests',
    'No external dependencies needed',
    'Sub-millisecond execution',
    'Trigger any error scenario at will',
    'Deterministic, repeatable results',
  ];
  sols.forEach((p, i) => {
    const y = colY + 0.85 + i * 0.65;
    s.addText('✓', {
      x: rx + 0.25, y, w: 0.3, h: 0.3, fontSize: 16, bold: true, color: MINT,
      fontFace: 'Calibri', margin: 0,
    });
    s.addText(p, {
      x: rx + 0.6, y, w: colW - 0.7, h: 0.55,
      fontSize: 14, color: NAVY, fontFace: 'Calibri', margin: 0,
    });
  });

  addFooter(s, 11, TOTAL_SLIDES);
}

// ════════════════════════════════════════════════════════════════════
// SLIDE 12 — LIVE DEMO INTRO
// ════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: NAVY };

  s.addText('LIVE DEMO', {
    x: 0.6, y: 2.7, w: 12, h: 1,
    fontSize: 88, bold: true, fontFace: 'Georgia', color: WHITE,
    align: 'center', charSpacing: 8, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.65, y: 3.85, w: 2, h: 0.05, fill: { color: BLUE }, line: { type: 'none' },
  });
  s.addText('Switching to the terminal…', {
    x: 0.6, y: 4.1, w: 12, h: 0.5,
    fontSize: 24, italic: true, fontFace: 'Georgia', color: ICE,
    align: 'center', margin: 0,
  });

  // Three terminal-style command cards
  const cmdY = 5.3, cmdH = 0.9;
  const cmds = [
    { cmd: 'npm run test:cart',     who: 'Kerem' },
    { cmd: 'npm run test:discount', who: 'Atakan' },
    { cmd: 'npm run test:payment',  who: 'Furkan' },
  ];
  const cardW = 4.0, gap = 0.2;
  const startX = (SLIDE_W - (3 * cardW + 2 * gap)) / 2;
  cmds.forEach((c, i) => {
    const x = startX + i * (cardW + gap);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: cmdY, w: cardW, h: cmdH,
      fill: { color: NAVY2 }, line: { color: BLUE, width: 0.5 },
    });
    s.addText([
      { text: '$ ', options: { color: MINT } },
      { text: c.cmd, options: { color: WHITE, fontFace: 'Consolas' } },
    ], { x: x + 0.2, y: cmdY + 0.15, w: cardW - 0.4, h: 0.4, fontSize: 16, margin: 0 });
    s.addText(c.who.toUpperCase(), {
      x: x + 0.2, y: cmdY + 0.55, w: cardW - 0.4, h: 0.3,
      fontSize: 10, bold: true, color: BLUE, charSpacing: 3, fontFace: 'Calibri', margin: 0,
    });
  });
}

// ════════════════════════════════════════════════════════════════════
// SLIDE 13 — COVERAGE REPORT
// ════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: OFFWHITE };
  addSlideTitle(s, 'Code Coverage Report', 'Quality Metric');

  // Big number stat block
  s.addText('97.27%', {
    x: 0.6, y: 1.95, w: 6, h: 1.8,
    fontSize: 130, bold: true, color: MINT, fontFace: 'Georgia',
    align: 'center', margin: 0,
  });
  s.addText('LINE COVERAGE', {
    x: 0.6, y: 3.7, w: 6, h: 0.4,
    fontSize: 14, bold: true, color: '475569', charSpacing: 4, align: 'center',
    fontFace: 'Calibri', margin: 0,
  });

  // Right: breakdown by module
  const rows = [
    [{ text: 'Module',           options: { bold: true, color: WHITE, fill: { color: NAVY } } },
     { text: 'Statements',       options: { bold: true, color: WHITE, fill: { color: NAVY } } },
     { text: 'Branches',         options: { bold: true, color: WHITE, fill: { color: NAVY } } },
     { text: 'Functions',        options: { bold: true, color: WHITE, fill: { color: NAVY } } }],
    ['Cart / Inventory',  '98.5%', '94.2%', '100%'],
    ['Discount Engine',   '91.9%', '86.0%', '100%'],
    ['Payment / Order',   '100%',  '95.7%', '100%'],
    [{ text: 'OVERALL', options: { bold: true, fill: { color: 'E0F2FE' } } },
     { text: '97.3%',   options: { bold: true, fill: { color: 'E0F2FE' } } },
     { text: '92.2%',   options: { bold: true, fill: { color: 'E0F2FE' } } },
     { text: '100%',    options: { bold: true, fill: { color: 'E0F2FE' } } }],
  ];
  s.addTable(rows, {
    x: 7.0, y: 1.95, w: 5.8, h: 2.5,
    colW: [2.2, 1.2, 1.2, 1.2],
    rowH: 0.5,
    fontSize: 12, fontFace: 'Calibri', align: 'center', valign: 'middle',
    border: { type: 'solid', color: 'CBD5E1', pt: 0.5 },
    color: NAVY,
  });

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6, y: 5.0, w: 12.1, h: 1.6,
    fill: { color: NAVY }, line: { type: 'none' },
  });
  s.addText('Why not 100%?', {
    x: 0.85, y: 5.15, w: 11.6, h: 0.45,
    fontSize: 18, bold: true, color: WHITE, fontFace: 'Georgia', margin: 0,
  });
  s.addText('Because 100% coverage ≠ 100% correctness. The remaining 3% are theoretical branches whose absence does not weaken the test suite. Chasing 100% creates "tests written for coverage, not for value."', {
    x: 0.85, y: 5.6, w: 11.6, h: 0.95,
    fontSize: 13, color: ICE, italic: true, fontFace: 'Calibri', margin: 0,
  });

  addFooter(s, 13, TOTAL_SLIDES);
}

// ════════════════════════════════════════════════════════════════════
// SLIDE 14 — KEY TAKEAWAYS
// ════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: OFFWHITE };
  addSlideTitle(s, 'Key Takeaways', 'Conclusion');

  const takeaways = [
    { num: '01', title: 'All-in-One',     desc: 'Jest replaces 4-5 tools with one package — assertions, mocking, snapshots, coverage.' },
    { num: '02', title: 'Living Documentation', desc: 'Well-written tests describe behavior. Reading them teaches a new developer what the code does.' },
    { num: '03', title: 'Confidence to Change', desc: 'Refactoring becomes safe. The test suite catches anything you break in seconds.' },
    { num: '04', title: 'Mocks Unlock Isolation', desc: 'Test any scenario — network failures, edge cases, rare errors — without leaving your laptop.' },
  ];

  takeaways.forEach((t, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.6 + col * 6.15;
    const y = 1.95 + row * 2.15;
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 5.95, h: 1.95,
      fill: { color: WHITE }, line: { color: 'E2E8F0', width: 1 },
      shadow: { type: 'outer', color: '000000', blur: 6, offset: 1, angle: 135, opacity: 0.06 },
    });
    s.addText(t.num, {
      x: x + 0.3, y: y + 0.2, w: 1.2, h: 0.6,
      fontSize: 36, bold: true, color: BLUE, fontFace: 'Georgia', margin: 0,
    });
    s.addText(t.title, {
      x: x + 1.5, y: y + 0.25, w: 4.2, h: 0.5,
      fontSize: 20, bold: true, color: NAVY, fontFace: 'Georgia', margin: 0,
    });
    s.addText(t.desc, {
      x: x + 1.5, y: y + 0.8, w: 4.2, h: 1,
      fontSize: 12, color: '475569', fontFace: 'Calibri', margin: 0,
    });
  });

  addFooter(s, 14, TOTAL_SLIDES);
}

// ════════════════════════════════════════════════════════════════════
// SLIDE 15 — THANK YOU
// ════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: NAVY };

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0.6, w: SLIDE_W, h: 0.05, fill: { color: BLUE }, line: { type: 'none' },
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0.7, w: SLIDE_W, h: 0.03, fill: { color: BLUE_DARK }, line: { type: 'none' },
  });

  s.addText('Thank You.', {
    x: 0.6, y: 1.7, w: 12, h: 1.5,
    fontSize: 100, bold: true, fontFace: 'Georgia', color: WHITE,
    align: 'center', margin: 0,
  });
  s.addText('Questions?', {
    x: 0.6, y: 3.4, w: 12, h: 0.7,
    fontSize: 32, italic: true, fontFace: 'Georgia', color: BLUE,
    align: 'center', margin: 0,
  });

  s.addShape(pres.shapes.RECTANGLE, {
    x: 2.5, y: 4.7, w: 8.3, h: 1.8,
    fill: { color: NAVY2 }, line: { color: BLUE, width: 0.5 },
  });
  s.addText([
    { text: 'GROUP 7', options: { bold: true, fontSize: 12, color: BLUE, charSpacing: 3, breakLine: true } },
    { text: ' ', options: { fontSize: 5, breakLine: true } },
    { text: 'Muzaffer Furkan Kul', options: { bold: true, fontSize: 16, color: WHITE, breakLine: true } },
    { text: 'Kerem Özalay', options: { bold: true, fontSize: 16, color: WHITE, breakLine: true } },
    { text: 'Atakan Ergitürk', options: { bold: true, fontSize: 16, color: WHITE } },
  ], { x: 2.5, y: 4.85, w: 8.3, h: 1.65, align: 'center', fontFace: 'Calibri', margin: 0 });
}

// ════════════════════════════════════════════════════════════════════
pres.writeFile({ fileName: 'Group7-Jest-Presentation.pptx' }).then((fileName) => {
  console.log('Wrote: ' + fileName);
});
