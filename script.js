
// ── TWEAKS DEFAULTS ──────────────────────────────────────
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentColor": "#B9FF3A",
  "bgColor": "#0d0a18"
}/*EDITMODE-END*/;

// ── CURSOR ───────────────────────────────────────────────
const cd = document.getElementById('cd'), cr = document.getElementById('cr');
let mx = -200, my = -200, rx = -200, ry = -200;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animCursor() {
  rx += (mx - rx) * 0.1; ry += (my - ry) * 0.1;
  cd.style.left = mx + 'px'; cd.style.top = my + 'px';
  cr.style.left = rx + 'px'; cr.style.top = ry + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();
document.querySelectorAll('a,button,.pi,.sc-card,.st-cell,.swatch,.chip').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('h-over'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('h-over'));
});
document.addEventListener('mousedown', () => document.body.classList.add('h-click'));
document.addEventListener('mouseup', () => document.body.classList.remove('h-click'));

// ── SCROLL PROGRESS ──────────────────────────────────────
const prog = document.getElementById('prog');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
}, { passive: true });

// ── LOADER ───────────────────────────────────────────────
const ldrN = document.getElementById('ldr-n'), ldrF = document.getElementById('ldr-f'), ldr = document.getElementById('ldr');
let count = 0;
const savedPos = localStorage.getItem('kgv3-scroll') || 0;
function tick() {
  if (count > 100) {
    ldr.classList.add('done');
    setTimeout(() => { ldr.style.display = 'none'; window.scrollTo(0, savedPos); }, 900);
    return;
  }
  ldrN.textContent = count;
  ldrF.style.width = count + '%';
  count++;
  setTimeout(tick, count < 60 ? 18 : count < 85 ? 12 : 22);
}
tick();
window.addEventListener('scroll', () => localStorage.setItem('kgv3-scroll', window.scrollY), { passive: true });

// ── NAV ──────────────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => { nav.classList.toggle('sc', window.scrollY > 50); }, { passive: true });
function scrollTo(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }
document.getElementById('to-top').addEventListener('click', e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
document.querySelectorAll('[data-to]').forEach(el => {
  el.addEventListener('click', e => { e.preventDefault(); scrollTo(el.dataset.to); });
});

// ── MARQUEE CONTENT ──────────────────────────────────────
const words1 = ['POJASEVI','SIGURNOST','KRAGUJEVAC','ECE R16','OD 1995','AUTOMOBILI','MOTO','DECA','MOTORSPORT','KVALITETA'];
const words2 = ['SRPSKA IZRADA','HOMOLOGOVANO','BEZBEDNOST','SERTIFIKAT','TRKAĆI','RETRAKTORI','SPONKE','UGRADNJA','TESTIRANJE','ISO 3043'];
function buildMarquee(words, id, lit) {
  const el = document.getElementById(id);
  const content = [...words,...words,...words].map((w,i) => `<span class="mq-item${i % (lit||3) === 0 ? ' lit' : ''}"><span class="mq-sep"></span>${w}</span>`).join('');
  el.innerHTML = content + content;
}
buildMarquee(words1, 'mq1', 4);
buildMarquee(words2, 'mq2', 3);

// ── INTERSECTION OBSERVER ─────────────────────────────────
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('v'); io.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.rv,.rv-l,.rv-r,.rv-sc').forEach(el => io.observe(el));

// ── COUNTER ANIMATION ─────────────────────────────────────
const counters = document.querySelectorAll('.cu');
const cio = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.t, dur = 1600;
    let start = null;
    function step(ts) {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.floor(ease * target);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
    cio.unobserve(el);
  });
}, { threshold: 0.3 });
counters.forEach(c => cio.observe(c));

// ── TIMELINE LINE ANIMATION ───────────────────────────────
const tlFill = document.getElementById('tl-fill');
const tlWrap = tlFill?.closest('.tl-wrap');
if (tlWrap && tlFill) {
  const tlio = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { tlFill.style.height = '100%'; tlio.disconnect(); }
  }, { threshold: 0.1 });
  tlio.observe(tlWrap);
}

// ── PRODUCT HOVER IMAGE ───────────────────────────────────
const phi = document.getElementById('phi'), phiLbl = document.getElementById('phi-lbl'), phiCat = document.getElementById('phi-cat');
let phiX = 0, phiY = 0, phiTX = 0, phiTY = 0;
function animPhi() {
  phiX += (phiTX - phiX) * 0.09;
  phiY += (phiTY - phiY) * 0.09;
  phi.style.left = phiX + 'px'; phi.style.top = phiY + 'px';
  requestAnimationFrame(animPhi);
}
animPhi();
document.querySelectorAll('.pi').forEach(item => {
  item.addEventListener('mouseenter', () => {
    phiLbl.textContent = item.dataset.label || '—';
    phiCat.textContent = item.dataset.cat || '—';
    phi.classList.add('show');
  });
  item.addEventListener('mouseleave', () => phi.classList.remove('show'));
});
document.addEventListener('mousemove', e => {
  phiTX = e.clientX + 22; phiTY = e.clientY - 160;
});

// ── CHIPS ─────────────────────────────────────────────────
document.querySelectorAll('[data-chip]').forEach(c => {
  c.addEventListener('click', () => c.classList.toggle('on'));
});

// ── FORM ─────────────────────────────────────────────────
document.getElementById('f-btn')?.addEventListener('click', () => {
  const ime = document.getElementById('f-ime').value.trim();
  const email = document.getElementById('f-email').value.trim();
  const msg = document.getElementById('f-msg').value.trim();
  if (!ime || !/\S+@\S+\.\S+/.test(email) || msg.length < 8) {
    document.getElementById('f-btn').textContent = 'MOLIMO POPUNITE SVA POLJA →';
    setTimeout(() => { document.getElementById('f-btn').textContent = 'POŠALJI PORUKU →'; }, 2000);
    return;
  }
  document.getElementById('f-btn').textContent = 'ŠALJEM…';
  setTimeout(() => {
    document.getElementById('form-wrap').style.display = 'none';
    document.getElementById('form-sent').style.display = 'block';
  }, 1200);
});
function resetForm() {
  document.getElementById('form-wrap').style.display = 'block';
  document.getElementById('form-sent').style.display = 'none';
  document.getElementById('f-ime').value = '';
  document.getElementById('f-email').value = '';
  document.getElementById('f-tel').value = '';
  document.getElementById('f-msg').value = '';
  document.getElementById('f-btn').textContent = 'POŠALJI PORUKU →';
}

// ── TWEAKS ───────────────────────────────────────────────
let tweakOpen = false;
window.addEventListener('message', e => {
  if (e.data?.type === '__activate_edit_mode') { tweakOpen = true; document.getElementById('tw').classList.add('open'); }
  if (e.data?.type === '__deactivate_edit_mode') { tweakOpen = false; document.getElementById('tw').classList.remove('open'); }
});
window.addEventListener('message', () => {});
window.parent.postMessage({ type: '__edit_mode_available' }, '*');

document.querySelectorAll('#sw-colors .swatch').forEach(sw => {
  sw.addEventListener('click', () => {
    document.querySelectorAll('#sw-colors .swatch').forEach(s => s.classList.remove('on'));
    sw.classList.add('on');
    const c = sw.dataset.color;
    document.documentElement.style.setProperty('--acc', c);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { accentColor: c } }, '*');
  });
});
document.querySelectorAll('#sw-bgs .swatch').forEach(sw => {
  sw.addEventListener('click', () => {
    document.querySelectorAll('#sw-bgs .swatch').forEach(s => s.classList.remove('on'));
    sw.classList.add('on');
    const b = sw.dataset.bg;
    document.documentElement.style.setProperty('--bg', b);
    document.body.style.background = b;
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { bgColor: b } }, '*');
  });
});

// Apply saved tweaks
if (TWEAK_DEFAULTS.accentColor) document.documentElement.style.setProperty('--acc', TWEAK_DEFAULTS.accentColor);
if (TWEAK_DEFAULTS.bgColor) document.documentElement.style.setProperty('--bg', TWEAK_DEFAULTS.bgColor);

// ── PARALLAX HERO ─────────────────────────────────────────
const hGrid = document.querySelector('.h-grid');
const hBlob = document.querySelector('.h-blob');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (hGrid) hGrid.style.transform = `translateY(${y * 0.3}px)`;
  if (hBlob) hBlob.style.transform = `translate(${y * 0.04}px, ${y * 0.15}px)`;
}, { passive: true });

// ── BACK TO TOP ───────────────────────────────────────────
const btt = document.getElementById('btt');
if (btt) {
  btt.addEventListener('click', (e) => {
    e.preventDefault();
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch(err) {}
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  });
  btt.addEventListener('mouseenter', () => document.body.classList.add('h-over'));
  btt.addEventListener('mouseleave', () => document.body.classList.remove('h-over'));
  window.addEventListener('scroll', () => {
    btt.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });
}

// ── MOBILE SIDE MENU ──────────────────────────────────────
const nBurger = document.getElementById('n-burger');
const nLinks = document.getElementById('n-links');
const nBackdrop = document.getElementById('n-backdrop');
// Move menu out of <nav> so backdrop-filter on nav.sc doesn't affect it
if (nLinks && nLinks.parentNode.tagName === 'NAV') {
  document.body.appendChild(nLinks);
}
function closeMenu(){ nBurger?.classList.remove('open'); nLinks?.classList.remove('open'); nBackdrop?.classList.remove('show'); document.body.style.overflow=''; }
function openMenu(){ nBurger?.classList.add('open'); nLinks?.classList.add('open'); nBackdrop?.classList.add('show'); document.body.style.overflow='hidden'; }
if (nBurger) {
  nBurger.addEventListener('click', () => {
    if (nBurger.classList.contains('open')) closeMenu(); else openMenu();
  });
}
if (nBackdrop) nBackdrop.addEventListener('click', closeMenu);
if (nLinks) {
  nLinks.querySelectorAll('a, button').forEach(el => el.addEventListener('click', () => {
    if (nLinks.classList.contains('open')) closeMenu();
  }));
}