/* Footer wordmark bitmap: the name is drawn in --px cells, each dithered between neighbouring shades
   of the moon, deep orange at the top of the name and pale peach at its foot. How faintly it shows
   is the CSS's. Repaints on resize. */
const MOON = ['#C94A12', '#E0561A', '#EE6018', '#F0702E', '#F28046', '#F49260', '#F6A57C'];

function cells(el, px) {
  const w = Math.ceil(el.offsetWidth / px), h = Math.ceil(el.offsetHeight / px);
  if (!w || !h) return null;
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  return { cv, ctx: cv.getContext('2d'), w, h };
}

const show = (el, px, { cv, w, h }) => el.style.setProperty('--bits', `url(${cv.toDataURL()}) 0 0/${w * px}px ${h * px}px`);

function paint(el, px, em) {
  const c = cells(el, px); if (!c) return;
  const top = 0.05 * em, foot = 0.8 * em, last = MOON.length - 1;
  for (let y = 0; y < c.h; y++) {
    const t = Math.min(last, Math.max(0, ((y + 0.5) * px - top) / (foot - top) * last));
    const low = Math.floor(t), mix = t - low;
    for (let x = 0; x < c.w; x++) {
      c.ctx.fillStyle = MOON[Math.random() < mix ? Math.min(last, low + 1) : low];
      c.ctx.fillRect(x, y, 1, 1);
    }
  }
  show(el, px, c);
}

export default function startBitmap(wm) {
  const word = wm.querySelector('.wmk+span');
  const draw = () => {
    const cs = getComputedStyle(wm);
    paint(word, parseFloat(cs.getPropertyValue('--px')) || 2, parseFloat(cs.fontSize));
  };
  const ro = new ResizeObserver(draw); ro.observe(wm);
  return () => ro.disconnect();
}
