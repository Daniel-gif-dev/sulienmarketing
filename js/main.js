const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

const loader = document.getElementById('loader');
let n = 0;
const load = setInterval(() => {
  n = Math.min(100, n + 4);
  loader.firstElementChild.textContent = n + '%';
  if (n === 100) { clearInterval(load); loader.classList.add('done'); }
}, 40);

const menu = document.getElementById('menu');
const toggle = open => { document.body.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => toggle(!document.body.classList.contains('open')));
document.querySelectorAll('#nav a').forEach(a => a.addEventListener('click', () => toggle(false)));

const door = document.querySelector('.door');
const phone = document.querySelector('.phone');
function move() {
  if (calm) return;
  const p = Math.min(1, Math.max(0, scrollY / (door.offsetHeight - innerHeight)));
  phone.style.setProperty('--z', 1 + Math.pow(p, 2.5) * 24);
  document.querySelectorAll('.word').forEach(w => {
    const r = w.getBoundingClientRect();
    const off = (r.top + r.height / 2 - innerHeight / 2);
    w.style.setProperty('--y', off * 0.25 + 'px');
    w.querySelector('h2').style.opacity = Math.max(0.12, 1 - Math.abs(off) / (innerHeight * 0.55));
  });
}
addEventListener('scroll', move, { passive: true });
move();

document.querySelectorAll('[data-cur]').forEach(button => button.addEventListener('click', () => {
  const cur = button.dataset.cur;
  document.querySelectorAll('[data-cur]').forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('[data-usd]').forEach(price => price.textContent = price.dataset[cur]);
}));

document.getElementById('enquiry').addEventListener('submit', event => {
  event.preventDefault();
  const f = new FormData(event.target);
  const body = `Name: ${f.get('name')}\nBusiness: ${f.get('business')}\nPage: ${f.get('link')}\n\n${f.get('need')}`;
  location.href = `mailto:hello@sulienmarketing.com.ng?subject=${encodeURIComponent('Enquiry from ' + f.get('business'))}&body=${encodeURIComponent(body)}`;
  document.getElementById('status').textContent = 'If your email app did not open, write to hello@sulienmarketing.com.ng.';
});
