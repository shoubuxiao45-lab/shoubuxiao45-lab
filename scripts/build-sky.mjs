// Run with node scripts/build-sky.mjs. No network access or package install.
import { readFileSync, writeFileSync } from 'node:fs';

const asset = name => new URL('../assets/' + name, import.meta.url);
const painting = readFileSync(asset('starlit-campus.webp')).toString('base64');
const width = 2172;
const height = 724;
let seed = 1645;
const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const between = (a, b) => a + (b - a) * random();
const fixed = n => n.toFixed(2);

// Bright points in the original sky, bow, pendant, and lake. The painting stays still.
const glints = [
  [80, 637, 1], [153, 123, .8], [314, 91, .6], [555, 78, .53],
  [817, 95, .57], [944, 247, 1.5], [1002, 153, 1.15], [1047, 315, .49],
  [1179, 300, .6], [1253, 53, .64], [1398, 168, .55], [1742, 115, 1.25],
  [1984, 385, .67], [2115, 67, .87], [1530, 526, .88], [1633, 661, .91],
  [1411, 461, .85], [2031, 447, .95], [564, 586, .63], [833, 653, .66]
].map(([x, y, scale]) =>
  `<g transform="translate(${x} ${y}) scale(${scale})"><use href="#spark" class="spark" style="animation-duration:${fixed(between(3.5, 7.4))}s;animation-delay:-${fixed(between(0, 8))}s"/></g>`
);

// Slow, independent falling snow. Smaller flakes drift more slowly in the distance.
const snow = [];
for (let i = 0; i < 32; i++) {
  const x = between(-80, width);
  // Keep faces and the wordmark clear.
  if (x > 1280 && x < 1850) continue;
  const r = between(.95, 3.7);
  const seconds = between(21, 26) - r * 3.1;
  snow.push(`<g transform="translate(${Math.round(x)} 0)" opacity="${fixed(between(.48, .95))}"><g class="fall" style="animation-duration:${fixed(seconds)}s;animation-delay:-${fixed(between(0, seconds))}s"><circle class="sway" style="animation-duration:${fixed(between(4.8, 8.5))}s;animation-delay:-${fixed(between(0, 6))}s" r="${fixed(r)}" fill="#fff9f5"/></g></g>`);
}

const lightOnWater = Array.from({ length: 17 }, () => {
  const x = Math.round(between(240, 1110));
  const y = Math.round(between(594, 702));
  const tint = random() > .45 ? '#ffefbf' : '#defaff';
  return `<g transform="translate(${x} ${y})"><ellipse class="ripple" rx="${fixed(between(6, 18))}" ry="${fixed(between(.9, 1.9))}" fill="${tint}" style="animation-duration:${fixed(between(3.5, 6.2))}s;animation-delay:-${fixed(between(0, 7))}s"/></g>`;
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title">
<title id="title">DmQ · 樱花与星光下的校园</title>
<defs>
  <radialGradient id="halo"><stop stop-color="#fff8c8"/><stop offset=".24" stop-color="#ffd284" stop-opacity=".52"/><stop offset="1" stop-color="#ffb77f" stop-opacity="0"/></radialGradient>
  <linearGradient id="tail"><stop stop-color="#fff8e2"/><stop offset=".35" stop-color="#ffe4f5" stop-opacity=".68"/><stop offset="1" stop-color="#bcceff" stop-opacity="0"/></linearGradient>
  <g id="spark"><circle r="30" fill="url(#halo)"/><path fill="#fffce4" d="M0-24Q2-2 19 0Q2 2 0 24Q-2 2-19 0Q-2-2 0-24"/></g>
</defs>
<style>
  /* The README picture element selects the static WebP for reduced motion. */
  .spark { animation: glint 6s ease-in-out infinite }
  .fall { animation: snow 14s linear infinite }
  .sway { animation: wind 7s ease-in-out infinite }
  .ripple { animation: ripple 5s ease-in-out infinite }
  .shoot { animation: shoot 14s linear infinite; opacity:0 }
  @keyframes glint { 0%,35%,82%,100% { opacity:0;transform:scale(.25) } 54% { opacity:1;transform:scale(1.15) } 64% { opacity:.5;transform:scale(.85) } }
  @keyframes snow { from { transform: translate(0,-10px) } to { transform: translate(78px,740px) } }
  @keyframes wind { 0%,100% { transform:translateX(-16px) } 50% { transform:translateX(16px) } }
  @keyframes ripple { 0%,100% { opacity:0;transform: scaleX(.17) } 50% { opacity:.65;transform:scaleX(1.1) } }
  @keyframes shoot {
    0%,12% { opacity:0;transform:translate(1440px,-22px) }
    14% { opacity:.86 } 17% { opacity:1 }
    21%,100% { opacity:0;transform:translate(868px,227px) }
  }
</style>
<image width="${width}" height="${height}" xlink:href="data:image/webp;base64,${painting}"/>
<g class="sky">
  <g class="shoot"><g transform="rotate(-23.52)"><path d="M0 0L250-3L290 0L250 3Z" fill="url(#tail)"/><use href="#spark" transform="scale(.72)"/></g></g>
  ${[...glints,...snow,...lightOnWater].join('\n  ')}
</g>
</svg>`;
writeFileSync(asset('starlit-campus.svg'), svg + '\n');
