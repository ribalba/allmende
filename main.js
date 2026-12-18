// Schematic carbon intensity over one day (relative, 0..1). Lower around midday when solar is up.
const day = [.78, .80, .82, .83, .82, .78, .70, .58, .44, .32, .24, .19, .17, .19, .25, .36, .50, .66, .80, .86, .88, .86, .83, .80];
const threshold = .35;
const bars = document.querySelector('.grid-day .bars');
if (bars) {
  for (const v of day) {
    const i = document.createElement('i');
    i.style.setProperty('--h', `${Math.round(v * 100)}%`);
    if (v <= threshold) i.className = 'on';
    bars.appendChild(i);
  }
}

// Show the people in a random order on every load, so nobody is always first.
for (const list of document.querySelectorAll('[data-shuffle]')) {
  const items = [...list.children];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  list.append(...items);
}

// Reveal on scroll.
function reveal(selector, options) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('seen');
        io.unobserve(e.target);
      }
    }
  }, options);
  document.querySelectorAll(selector).forEach((t) => io.observe(t));
}
reveal('.reveal', { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
// A claim is struck only when it is the one being read, not while the reader is still on the one above.
// READ_LINE is the share of the viewport height a thesis has to reach. The chapter numbers use it too.
const READ_LINE = 0.4;
reveal('.thesis', { rootMargin: `0px 0px -${(1 - READ_LINE) * 100}% 0px` });

// Break the hero word after load.
setTimeout(() => {
  document.querySelector('.crack')?.classList.add('broken');
}, 300);

// Chapter headings: large when the chapter starts, then they shrink and dock on the left.
// The numbers under the heading mark which point of the chapter is being read.
(() => {
  const wide = matchMedia('(min-width: 1001px)');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const BIG = 1.8;
  const chapters = [...document.querySelectorAll('.chapter')].map((ch) => ({
    ch,
    h2: ch.querySelector('.chapter-head h2'),
    count: ch.querySelector('.chapter-head .count'),
    marks: [...ch.querySelectorAll('.chapter-head .count span')],
    theses: [...ch.querySelectorAll('.thesis')],
  }));
  function update() {
    const vh = innerHeight;
    for (const c of chapters) {
      const top = c.ch.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (72 - top) / (vh * 0.2)));
      const animate = wide.matches && !still.matches;
      c.h2.style.transform = animate ? `scale(${BIG - (BIG - 1) * p})` : '';
      c.count.style.opacity = !animate || p > 0.85 ? 1 : 0;
      let n = 0;
      c.theses.forEach((t, i) => { if (t.getBoundingClientRect().top < vh * READ_LINE) n = i; });
      c.marks.forEach((m, i) => m.classList.toggle('on', i === n));
    }
  }
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();
