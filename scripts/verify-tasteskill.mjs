import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { chromium } from 'playwright';
import { probe, frame, layout, app, colourShare } from '/home/maahir/.gemini/config/skills/taste-skill/scripts/lib/probe.mjs';
import { judge, judgeLayout, judgeApp, APP_SKIP } from '/home/maahir/.gemini/config/skills/taste-skill/scripts/lib/rules.mjs';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, '.taste-skill', 'after');
fs.mkdirSync(OUT_DIR, { recursive: true });

const DEALT_FONTS = ['Switzer'];

const MOTION_RECORDER = `(() => {
  const c = { elements: 0, css: 0, transitions: 0, scripted: 0 };
  const seen = new Set();
  const note = (t, k) => { if (!(t instanceof Element) || seen.has(t)) return; seen.add(t); c.elements++; c[k]++; };
  addEventListener('animationstart', (e) => note(e.target, 'css'), true);
  addEventListener('transitionrun', (e) => note(e.target, 'transitions'), true);
  window.__motionSample = () => {
    for (const a of document.getAnimations ? document.getAnimations() : []) {
      const t = a.effect && a.effect.target;
      if (t) note(t, a.constructor && a.constructor.name === 'CSSTransition' ? 'transitions' : 'css');
    }
  };
  window.__motion = () => { window.__motionSample(); return { ...c }; };
})();`;

const TITLE_SEEN = `(() => {
  const h = document.querySelector('h1');
  if (!h) return { found: false };
  const r = h.getBoundingClientRect();
  if (r.width < 2 || r.height < 2) return { found: true, visible: false, why: 'no size' };
  let o = 1;
  for (let p = h; p && p !== document.documentElement; p = p.parentElement) {
    const cs = getComputedStyle(p);
    if (cs.visibility === 'hidden' || cs.display === 'none') return { found: true, visible: false, why: 'hidden' };
    o *= +cs.opacity;
  }
  return o >= 0.5 ? { found: true, visible: true } : { found: true, visible: false, why: 'opacity ' + o };
})()`;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0];
      const rel = cleanUrl === '/' ? 'index.html' : cleanUrl.replace(/^\/+/, '');
      const fullPath = path.resolve(ROOT, rel);
      if (!fullPath.startsWith(ROOT) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(fullPath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function measureViewport(browser, baseUrl, width, height, tag) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  await ctx.addInitScript(MOTION_RECORDER);
  const page = await ctx.newPage();
  const pageErrors = [];
  const consoleErrors = [];
  page.on('pageerror', (err) => pageErrors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((img) => (img.complete ? img.decode().catch(() => {}) : Promise.resolve())));
  });
  await page.waitForTimeout(700);

  const earlyTitle = await page.evaluate(TITLE_SEEN);
  const foldPath = path.join(OUT_DIR, `${tag}-fold.jpg`);
  await page.screenshot({ path: foldPath, type: 'jpeg', quality: 88 });
  const mInitial = await page.evaluate(probe);

  // Scroll down step by step so all reveals and transitions fire naturally
  const frameChecks = [await page.evaluate(frame)];
  const screens = Math.min(12, Math.max(0, Math.ceil(mInitial.page.height / height) - 1));
  for (let i = 1; i <= screens; i++) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), i * height);
    await page.waitForTimeout(620);
    frameChecks.push(await page.evaluate(frame));
    await page.evaluate('window.__motionSample && window.__motionSample()');
  }

  const fullPath = path.join(OUT_DIR, `${tag}-full.jpg`);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(350);
  await page.screenshot({ path: fullPath, type: 'jpeg', quality: 84, fullPage: true });

  const motion = await page.evaluate(() => (window.__motion ? window.__motion() : { elements: 0 }));
  const mAfter = await page.evaluate(probe);
  const m = mAfter.headings.length >= mInitial.headings.length ? mAfter : mInitial;
  const lay = await page.evaluate(layout);

  const findings = [...judge(m, { width, allow: [] }), ...judgeLayout(lay, { width, allow: [] })];

  if (earlyTitle.found && !earlyTitle.visible) {
    findings.push({ level: 'FAIL', id: 'late-title', width, message: `Hero h1 invisible at load (${earlyTitle.why})` });
  }

  if (width >= 1100) {
    const used = m.type.families.filter((f) => f.share >= 0.1).map((f) => f.family.toLowerCase().replace(/["']/g, ''));
    const missing = DEALT_FONTS.filter((df) => !used.some((u) => u.startsWith(df.toLowerCase())));
    if (missing.length) {
      findings.push({ level: 'WARN', id: 'font-not-dealt', width, message: `Dealt fonts missing in render: ${missing.join(', ')} (found ${used.join(', ')})` });
    }
    if (motion.elements < 8) {
      findings.push({ level: 'FAIL', id: 'still-page', width, message: `Only ${motion.elements} elements animated (< 8)` });
    }
  }

  const covered = [...new Map(frameChecks.filter(Boolean).flatMap((f) => f.covered.map((c) => [c.text, c]))).values()];
  if (covered.length) {
    findings.push({ level: 'FAIL', id: 'covered-text', width, message: `Covered headline text: ${covered.map((c) => c.text).join('; ')}` });
  }
  const clipped = [...new Map(frameChecks.filter(Boolean).flatMap((f) => (f.clipped || []).map((c) => [c.text, c]))).values()];
  if (clipped.length) {
    findings.push({ level: 'FAIL', id: 'clipped-text', width, message: `Clipped headline text: ${clipped.map((c) => c.text).join('; ')}` });
  }

  await ctx.close();
  return { tag, width, pageErrors, consoleErrors, findings, motion, m };
}

async function measureReducedMotion(browser, baseUrl) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const hiddenCount = await page.evaluate(() => {
    let count = 0;
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const rg = document.createRange();
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const t = n.nodeValue.trim();
      const el = n.parentElement;
      if (t.length < 3 || !el || el.closest('script, style, [hidden], [aria-hidden="true"]')) continue;
      rg.selectNodeContents(n);
      const r = rg.getBoundingClientRect();
      if (r.width < 2 || r.top > innerHeight || r.bottom < 0) continue;
      let o = 1;
      for (let p = el; p && p !== document.documentElement; p = p.parentElement) {
        const cs = getComputedStyle(p);
        if (cs.visibility === 'hidden' || cs.display === 'none') { o = 0; break; }
        o *= +cs.opacity;
      }
      if (o < 0.1) count++;
    }
    return count;
  });
  await ctx.close();
  return hiddenCount;
}

async function verifyInteractiveAndApp(browser, baseUrl) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  // 1. Showcase tab click updates output brief sheet
  await page.click('[data-brief="cheque"]');
  const chequeTitle = await page.textContent('#sheetTitle');
  if (!chequeTitle.includes('Dishonoured cheque')) {
    throw new Error(`Showcase switch failed: ${chequeTitle}`);
  }

  // 2. Concordance search input & city selector updates live readout
  await page.fill('#concordanceQuery', '498A');
  await page.selectOption('#concordanceCity', 'Mumbai');
  const mappedCode = await page.textContent('#readoutNewCode');
  const advText = await page.textContent('#readoutAdvName');
  if (!mappedCode.includes('BNS 85') || !advText.includes('Mumbai')) {
    throw new Error(`Concordance lookup failed: ${mappedCode} / ${advText}`);
  }

  // 3. Submit XSS payload into Hero triage form -> switches to #chat safely
  const xssPayload = 'Cheque 138 in Delhi <img src=x onerror="window.__xss=1"><script>window.__xss=2</script>';
  await page.fill('#heroAskInput', xssPayload);
  await page.click('#heroAskForm button[type="submit"]');
  await page.waitForSelector('#workspaceView:not([hidden])');
  await page.waitForTimeout(250);

  const xssExecuted = await page.evaluate(() => Boolean(window.__xss));
  if (xssExecuted) throw new Error('XSS payload executed!');

  // Measure workspace screen under judgeApp
  const chatPath = path.join(OUT_DIR, 'desktop-chat.jpg');
  const chatB64 = (await page.screenshot({ path: chatPath, type: 'jpeg', quality: 88 })).toString('base64');
  const appMetrics = await page.evaluate(app);
  const probeMetrics = await page.evaluate(probe);
  appMetrics.colourShare = await page.evaluate(colourShare, 'data:image/jpeg;base64,' + chatB64);

  let appFindings = judgeApp(appMetrics, probeMetrics, { width: 1440, allow: [] });
  appFindings = appFindings.filter((f) => !APP_SKIP.has(f.id));

  // 4. Verify New Consultation + starter card + Mobile sidebar drawer at 390px
  await page.click('#wsNewBtn');
  if (!(await page.isVisible('#wsEmpty'))) throw new Error('New consultation did not open empty welcome view');
  await page.click('.ws-starter-card[data-query*="Mumbai"]');
  await page.waitForTimeout(200);
  if ((await page.locator('.ws-msg-ai').count()) !== 1) throw new Error('Expected AI card response');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(150);
  await page.click('#wsDrawerToggle');
  await page.waitForTimeout(250);
  if ((await page.locator('#wsSidebar.is-open').count()) !== 1) throw new Error('Mobile drawer failed to open');
  await page.screenshot({ path: path.join(OUT_DIR, 'mobile-chat-drawer.jpg'), type: 'jpeg', quality: 88 });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  if ((await page.locator('#wsSidebar.is-open').count()) !== 0) throw new Error('Escape failed to close drawer');

  await ctx.close();
  return { errors, appFindings, appMetrics };
}

(async () => {
  const { server, baseUrl } = await startStaticServer();
  const browser = await chromium.launch({ args: ['--no-sandbox'] });

  try {
    const reports = [];
    reports.push(await measureViewport(browser, baseUrl, 1440, 900, 'desktop'));
    reports.push(await measureViewport(browser, baseUrl, 768, 1024, 'tablet'));
    reports.push(await measureViewport(browser, baseUrl, 390, 844, 'mobile'));

    const reducedHidden = await measureReducedMotion(browser, baseUrl);
    const rApp = await verifyInteractiveAndApp(browser, baseUrl);

    console.log('\n=== TASTESKILL V2 + INTERACTIVE VERIFICATION ===');
    let totalFails = 0;

    for (const r of reports) {
      const fails = r.findings.filter((f) => f.level === 'FAIL');
      const warns = r.findings.filter((f) => f.level === 'WARN');
      totalFails += fails.length + r.pageErrors.length + r.consoleErrors.length;
      const fontsStr = r.m.type.families.filter((f) => f.share >= 0.02).map((f) => `${f.family} ${Math.round(f.share * 100)}%`).join(', ');
      console.log(`\n[${r.tag} ${r.width}px] FAIL=${fails.length} WARN=${warns.length} | motion=${r.motion.elements} | fonts=(${fontsStr}) | sizes=${r.m.type.sizes.join('/')} | imgs=${r.m.page.img} | err=${r.pageErrors.length + r.consoleErrors.length}`);
      for (const f of r.findings) {
        console.log(`  ${f.level} [${f.id}]: ${f.message}`);
      }
      if (r.pageErrors.length || r.consoleErrors.length) {
        console.log('  Errors:', r.pageErrors, r.consoleErrors);
      }
    }

    console.log(`\n[reduced-motion 1440px] invisibleAboveFoldText=${reducedHidden}`);
    if (reducedHidden >= 2) totalFails++;

    const appFails = rApp.appFindings.filter((f) => f.level === 'FAIL');
    const appWarns = rApp.appFindings.filter((f) => f.level === 'WARN');
    totalFails += appFails.length + rApp.errors.length;
    console.log(`\n[workspace #chat 1440px] FAIL=${appFails.length} WARN=${appWarns.length} | errors=${rApp.errors.length}`);
    for (const f of rApp.appFindings) {
      console.log(`  ${f.level} [${f.id}]: ${f.message}`);
    }

    if (totalFails > 0) {
      process.exitCode = 1;
    }
  } finally {
    await browser.close();
    server.close();
  }
})();
