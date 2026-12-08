import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const spaceGrotesk = readFileSync(
  join(root, 'node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2'),
).toString('base64')
const manrope = readFileSync(
  join(root, 'node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2'),
).toString('base64')
const logo = readFileSync(
  join(root, 'src/assets/brand/teens-it-school-logo.png'),
).toString('base64')

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: 'Space Grotesk';
    src: url(data:font/woff2;base64,${spaceGrotesk}) format('woff2-variations');
    font-weight: 300 700;
  }
  @font-face {
    font-family: 'Manrope';
    src: url(data:font/woff2;base64,${manrope}) format('woff2-variations');
    font-weight: 200 800;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    font-family: 'Manrope', sans-serif;
    background: #0a1223;
    color: #eaf6ff;
    position: relative;
  }
  .bg {
    position: absolute; inset: 0;
    background:
      radial-gradient(60% 80% at 82% 12%, rgba(19,197,238,.3), transparent 60%),
      radial-gradient(55% 70% at 6% 95%, rgba(47,123,255,.22), transparent 62%),
      linear-gradient(140deg, #101d38 0%, #0b1428 48%, #07101f 100%);
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(140,220,255,.055) 1px, transparent 1px),
      linear-gradient(90deg, rgba(140,220,255,.055) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(75% 80% at 50% 40%, #000, transparent 90%);
  }
  .ring { position: absolute; border-radius: 50%; border: 1px solid rgba(140,220,255,.09); }
  .ring.one { width: 640px; height: 640px; top: -190px; right: -90px; }
  .ring.two { width: 480px; height: 480px; top: -105px; right: -10px; border-style: dashed; }
  .grain { position: absolute; inset: 0; opacity: .035; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
  .wrap { position: relative; z-index: 2; display: flex; width: 100%; height: 100%; padding: 56px 64px; gap: 40px; }
  .left { display: flex; flex-direction: column; width: 650px; flex: none; }
  .logo-row { display: flex; align-items: center; gap: 14px; }
  .logo-row img { display: block; width: 78px; height: 78px; border-radius: 19px; box-shadow: 0 18px 34px -20px rgba(0,0,0,.8); }
  .badge { display: inline-flex; align-items: center; gap: 8px; margin-top: 26px; padding: 8px 13px; border: 1px solid rgba(19,197,238,.28); border-radius: 999px; background: rgba(19,197,238,.1); color: #8df3ff; font-size: 11px; font-weight: 800; letter-spacing: 1.6px; text-transform: uppercase; width: fit-content; }
  .badge span { width: 6px; height: 6px; border-radius: 50%; background: #13c5ee; box-shadow: 0 0 0 4px rgba(19,197,238,.14); }
  h1 { margin-top: 20px; font-family: 'Space Grotesk', sans-serif; font-size: 68px; line-height: .99; letter-spacing: -4.4px; font-weight: 600; color: #f6fbff; max-width: 620px; }
  h1 em { font-style: normal; background: linear-gradient(105deg, #67e8ff 0%, #4f8cff 70%, #8df3ff 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .desc { margin-top: 22px; max-width: 570px; color: #a9bcd4; font-size: 16px; line-height: 1.65; }
  .pills { display: flex; gap: 8px; margin-top: 26px; }
  .pill { display: inline-flex; align-items: center; gap: 7px; border: 1px solid rgba(255,255,255,.1); border-radius: 999px; background: rgba(255,255,255,.045); padding: 8px 12px; color: #cddcef; font-size: 12px; font-weight: 650; }
  .pill i { width: 5px; height: 5px; border-radius: 50%; background: #5de6ff; }
  .bottom { display: flex; align-items: center; gap: 14px; margin-top: auto; padding-top: 20px; border-top: 1px solid rgba(255,255,255,.09); color: #8fa4bf; font-size: 12px; font-weight: 550; }
  .bottom b { color: #dbeafc; font-weight: 700; }
  .dot { width: 5px; height: 5px; border-radius: 50%; background: #13c5ee; }
  .price { margin-left: auto; font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 18px; color: #8df3ff; letter-spacing: -.5px; }
  .right { position: relative; flex: 1; }
  .stage { position: absolute; inset: 20px 0 6px 22px; border: 1px solid rgba(160,230,255,.19); border-radius: 34px; background: linear-gradient(155deg, rgba(30,50,82,.46), rgba(9,18,34,.18)); box-shadow: 0 40px 90px -40px rgba(0,0,0,.8), inset 0 1px 0 rgba(255,255,255,.12); backdrop-filter: blur(8px); overflow: hidden; }
  .stage-grid { position: absolute; inset: 0; opacity: .6; background-image: linear-gradient(rgba(140,220,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(140,220,255,.08) 1px, transparent 1px); background-size: 32px 32px; mask-image: radial-gradient(circle at 50% 50%, #000, transparent 76%); }
  .orbit { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); width: 340px; height: 340px; border-radius: 50%; border: 1px dashed rgba(140,220,255,.24); }
  .orbit:after { content: ''; position: absolute; inset: 52px; border-radius: 50%; border: 1px solid rgba(140,220,255,.13); }
  .center { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%) rotate(-6deg); width: 168px; height: 168px; border-radius: 44px; border: 1px solid rgba(160,230,255,.28); background: linear-gradient(145deg, rgba(19,197,238,.3), rgba(47,123,255,.15)); box-shadow: 0 0 80px -18px rgba(19,197,238,.55), inset 0 1px 0 rgba(255,255,255,.28); display: grid; place-items: center; }
  .center span { font-family: 'Space Grotesk', sans-serif; font-size: 82px; font-weight: 600; letter-spacing: -7px; color: #d7fbff; text-shadow: 0 0 40px rgba(19,197,238,.55); transform: translateX(-2px); }
  .node { position: absolute; display: grid; place-items: center; width: 56px; height: 56px; border: 1px solid rgba(160,230,255,.22); border-radius: 17px; background: rgba(13,27,49,.7); color: #8df3ff; font-family: 'Space Grotesk', sans-serif; font-size: 17px; font-weight: 700; box-shadow: 0 18px 38px -20px rgba(0,0,0,.75); backdrop-filter: blur(8px); }
  .node.one { top: 26px; left: 42px; }
  .node.two { top: 112px; right: 8px; font-size: 15px; }
  .node.three { bottom: 112px; left: 28px; font-size: 14px; }
  .float-price { position: absolute; right: 16px; bottom: 18px; padding: 12px 16px; border: 1px solid rgba(255,255,255,.14); border-radius: 15px; background: rgba(10,22,41,.8); box-shadow: 0 20px 44px -24px #000; backdrop-filter: blur(12px); }
  .float-price span { display: block; font-size: 9px; font-weight: 750; letter-spacing: 1.2px; text-transform: uppercase; color: #8da3c0; }
  .float-price strong { display: block; margin-top: 3px; font-family: 'Space Grotesk', sans-serif; font-size: 17px; font-weight: 600; color: #f2fbff; letter-spacing: -.4px; }
  .float-loc { position: absolute; left: 16px; bottom: 18px; display: flex; align-items: center; gap: 7px; padding: 9px 12px; border: 1px solid rgba(255,255,255,.12); border-radius: 999px; background: rgba(10,22,41,.76); color: #c3d7ee; font-size: 11px; font-weight: 600; backdrop-filter: blur(12px); }
  .spark { position: absolute; border-radius: 50%; background: #13c5ee; box-shadow: 0 0 14px 3px rgba(19,197,238,.5); }
  .spark.a { width: 5px; height: 5px; top: 70px; right: 68px; }
  .spark.b { width: 3px; height: 3px; bottom: 110px; right: 48px; }
</style>
</head>
<body>
  <div class="bg"></div>
  <div class="grid"></div>
  <div class="ring one"></div>
  <div class="ring two"></div>
  <div class="grain"></div>
  <div class="wrap">
    <div class="left">
      <div class="logo-row">
        <img src="data:image/png;base64,${logo}" alt="Teens IT School" />
      </div>
      <div class="badge"><span></span>2024-yildan beri · Toshkent</div>
      <h1>Kelajagingni <em>IT</em> bilan yarat!</h1>
      <p class="desc">Robototexnika, sun'iy intellekt va dasturlash. Zamonaviy texnologiyalar olamiga Teens IT School bilan qadam qo'ying.</p>
      <div class="pills">
        <span class="pill"><i></i>Robototexnika</span>
        <span class="pill"><i></i>Sun'iy intellekt</span>
        <span class="pill"><i></i>Dasturlash</span>
      </div>
      <div class="bottom">
        <span class="dot"></span>
        <b>Novza bekati yonida</b>
        <span>·</span>
        <span>Toshkent shahri</span>
        <span class="price">950 000 so'm</span>
      </div>
    </div>
    <div class="right">
      <div class="stage">
        <div class="stage-grid"></div>
        <div class="orbit"></div>
        <div class="center"><span>&lt;/&gt;</span></div>
        <div class="node one">AI</div>
        <div class="node two">Robo</div>
        <div class="node three">Code</div>
        <span class="spark a"></span>
        <span class="spark b"></span>
        <div class="float-price"><span>Kurs narxi</span><strong>950 000 so'm</strong></div>
        <div class="float-loc"><span class="dot"></span>Novza bekati yonida</div>
      </div>
    </div>
  </div>
</body>
</html>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await page.setContent(html, { waitUntil: 'load' })
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: 'public/og-image.png' })
await browser.close()
console.log('OG image generated: public/og-image.png')
