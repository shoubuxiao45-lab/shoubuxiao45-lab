// Run with node scripts/build-sky.mjs. No network access or package install.
import { readFileSync, writeFileSync } from 'node:fs';

const asset = name => new URL('../assets/' + name, import.meta.url);
const painting = readFileSync(asset('blue-hour.webp')).toString('base64');
const width = 2172;
const height = 724;
let seed = 1645;
const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const between = (a, b) => a + (b - a) * random();
const fixed = n => n.toFixed(2);

// Sky, clock tower and a handful of windows in the blue-hour artwork.
const glints = [
  [46, 90, .53], [152, 64, .45], [333, 77, .68], [429, 25, .75],
  [545, 80, .5], [636, 50, .8], [733, 29, .46], [863, 38, .46],
  [927, 111, .84], [991, 76, .47], [1042, 22, .79], [1190, 88, .48],
  [1284, 68, .6], [1560, 106, .56], [1637, 52, .6], [1022, 429, .5],
  [714, 503, .44], [893, 526, .62], [1093, 538, .52], [325, 523, .38]
].map(([x, y, scale]) =>
  `<g transform="translate(${x} ${y}) scale(${scale})"><use href="#spark" class="spark" style="animation-duration:${fixed(between(3.5, 7.4))}s;animation-delay:-${fixed(between(0, 8))}s"/></g>`
);

// Warm points drift up from the trees, clear of the face and signature.
const fireflies = Array.from({ length: 16 }, () => {
  const x = Math.round(between(18, 1220));
  const y = Math.round(between(526, 739));
  const r = between(1.6, 3.7);
  return `<g transform="translate(${x} ${y})"><g class="drift" style="animation-duration:${fixed(between(7, 14))}s;animation-delay:-${fixed(between(0, 12))}s"><circle r="${fixed(r * 4)}" fill="url(#halo)"/><circle r="${fixed(r)}" fill="#fff5b9"/></g></g>`;
});

const lightOnWater = Array.from({ length: 17 }, () => {
  const x = Math.round(between(423, 866));
  const y = Math.round(between(565, 616));
  const tint = random() > .45 ? '#ffefbf' : '#defaff';
  return `<g transform="translate(${x} ${y})"><ellipse class="ripple" rx="${fixed(between(6, 18))}" ry="${fixed(between(.9, 1.9))}" fill="${tint}" style="animation-duration:${fixed(between(3.5, 6.2))}s;animation-delay:-${fixed(between(0, 7))}s"/></g>`;
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title">
<title id="title">DmQ · 天台、黑猫和纸飞机</title>
<defs>
  <radialGradient id="halo"><stop stop-color="#fff8c8"/><stop offset=".24" stop-color="#ffd284" stop-opacity=".52"/><stop offset="1" stop-color="#ffb77f" stop-opacity="0"/></radialGradient>
  <linearGradient id="tail"><stop stop-color="#fff8e2"/><stop offset=".35" stop-color="#ffc777" stop-opacity=".68"/><stop offset="1" stop-color="#bcceff" stop-opacity="0"/></linearGradient>
  <g id="spark"><circle r="30" fill="url(#halo)"/><path fill="#fffce4" d="M0-24Q2-2 19 0Q2 2 0 24Q-2 2-19 0Q-2-2 0-24"/></g>
</defs>
<style>
  /* The README picture element selects the static WebP for reduced motion. */
  .spark { animation: glint 6s ease-in-out infinite }
  .drift { animation: drift 9s ease-in-out infinite; opacity: 0 }
  .ripple { animation: ripple 5s ease-in-out infinite }
  .shoot { animation: shoot 13s linear infinite; opacity:0 }
  @keyframes glint { 0%,35%,82%,100% { opacity:0;transform:scale(.25) } 54% { opacity:1;transform:scale(1.15) } 64% { opacity:.5;transform:scale(.85) } }
  @keyframes drift {
    0% { opacity:0; transform:translate(0,0) }
    23% { opacity:.86; transform:translate(16px,-33px) }
    48% { opacity:.35; transform:translate(9px,-50px) }
    67% { opacity:.94; transform:translate(23px,-83px) }
    100% { opacity:0; transform:translate(42px,-120px) }
  }
  @keyframes ripple { 0%,100% { opacity:0;transform: scaleX(.17) } 50% { opacity:.65;transform:scaleX(1.1) } }
  @keyframes shoot {
    0%,12% { opacity:0;transform:translate(1378px,-35px) }
    14% { opacity:.86 } 17% { opacity:1 }
    21%,100% { opacity:0;transform:translate(970px,127px) }
  }
</style>
<image width="${width}" height="${height}" xlink:href="data:image/webp;base64,${painting}"/>
<g class="sky">
  <g class="shoot"><g transform="rotate(-21.65)"><path d="M0 0L250-3L290 0L250 3Z" fill="url(#tail)"/><use href="#spark" transform="scale(.72)"/></g></g>
  ${[...glints,...fireflies,...lightOnWater].join('\n  ')}
</g>
</svg>`;
writeFileSync(asset('blue-hour.svg'), svg + '\n');
