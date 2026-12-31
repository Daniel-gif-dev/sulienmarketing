const time = zone => new Intl.DateTimeFormat([], { hour: '2-digit', minute: '2-digit', timeZone: zone }).format(new Date());
function tick() {
  document.getElementById('yours').textContent = time(undefined);
  document.getElementById('ours').textContent = time('Africa/Lagos');
}
tick();
setInterval(tick, 15000);

document.querySelectorAll('[data-cur]').forEach(button => button.addEventListener('click', () => {
  const cur = button.dataset.cur;
  document.querySelectorAll('[data-cur]').forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('[data-usd]').forEach(price => price.textContent = price.dataset[cur]);
}));

document.getElementById('enquiry').addEventListener('submit', event => {
  event.preventDefault();
  const f = new FormData(event.target);
  const body = `Name: ${f.get('name')}\nBusiness: ${f.get('business')}\nPage: ${f.get('link')}\n\n${f.get('need')}`;
  location.href = `mailto:airen@sulienmarketing.com.ng?subject=${encodeURIComponent('Enquiry from ' + f.get('business'))}&body=${encodeURIComponent(body)}`;
  document.getElementById('status').textContent = 'If your email app did not open, write to airen@sulienmarketing.com.ng.';
});

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const watch = new IntersectionObserver(list => list.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.08 });
  document.querySelectorAll('h1, h2, ol li, .promise p, blockquote').forEach(el => { el.classList.add('rise'); watch.observe(el); });
}
