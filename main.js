/* =============================================
   $DINODOGS — main.js
   ============================================= */

// ===== CUSTOM CURSOR =====
const cursor    = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';

  setTimeout(() => {
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top  = e.clientY + 'px';
  }, 80);
});

document.querySelectorAll('a, button, [class*="btn"]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform  = 'translate(-50%, -50%) scale(1.8)';
    cursor.style.background = 'rgba(126,211,33,0.2)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform  = 'translate(-50%, -50%) scale(1)';
    cursor.style.background = '';
  });
});

// ===== TICKER TAPE =====
const tickerInner = document.getElementById('tickerInner');
const tickerItems = [
  '$DINODOGS TO THE MOON',
  'SOLANA ALPHA',
  'ZERO TAX',
  'DIAMOND PAWS',
  'BUY $DINODOGS',
  '65M YEAR LEGACY',
  'DINO GANG',
  'WOOF RAWR'
];

// Quadruple the items so the seamless loop has plenty of content
const repeated = [...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems];
tickerInner.innerHTML = repeated
  .map(item => `<span class="ticker-item">${item}</span>`)
  .join('');

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));

// ===== COPY CONTRACT ADDRESS =====
function copyCA() {
  const addr = document.getElementById('caAddress').textContent;
  const btn  = document.getElementById('copyBtn');

  navigator.clipboard.writeText(addr).then(() => {
    btn.textContent = 'COPIED!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'COPY';
      btn.classList.remove('copied');
    }, 2000);
  }).catch(() => {
    // Fallback for browsers that block clipboard access
    const range = document.createRange();
    range.selectNode(document.getElementById('caAddress'));
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    document.execCommand('copy');
    window.getSelection().removeAllRanges();
    btn.textContent = 'COPIED!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'COPY';
      btn.classList.remove('copied');
    }, 2000);
  });
}

// ===== LIVE HOLDER COUNT ANIMATION =====
let holderCount = 14200;

setInterval(() => {
  holderCount += Math.floor(Math.random() * 3);
  const el = document.getElementById('holders');
  if (el) el.textContent = (holderCount / 1000).toFixed(1) + 'K';
}, 3000);

// ===== SMOOTH SCROLL FOR NAV CTA =====
document.querySelector('.nav-cta')?.addEventListener('click', () => {
  document.getElementById('buy').scrollIntoView({ behavior: 'smooth' });
});