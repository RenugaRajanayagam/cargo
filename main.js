const $ = (s, r = document) => r.querySelector(s);
const page = location.pathname.split('/').pop() || 'index.html';
const NAV = [['index.html', 'Home'], ['about.html', 'About'], ['services.html', 'Services'], ['contact.html', 'Contact']];

// Header (animated)
const bm = SITE.name.match(/^(.*?)\s*(\(Pvt\) Limited)$/i);
const brand = bm ? [bm[1], bm[2]] : [SITE.name, ''];
const navLinks = (cls, extra = '') => NAV.map(([h, l], i) => `<a href="${h}" style="--i:${i}" class="${cls} ${page === h ? 'is-active' : ''}">${l}</a>`).join('');
$('#site-header').outerHTML = `
<header id="hdr" class="hdr sticky top-0 z-40">
  <div class="wrap hdr-row flex items-center justify-between">
    <a href="index.html" class="hdr-logo-link" aria-label="${SITE.name} home"><img src="${SITE.logo}" alt="" class="hdr-logo"><span class="hdr-brand"><span class="hdr-brand-1">${brand[0]}</span>${brand[1] ? `<span class="hdr-brand-2">${brand[1]}</span>` : ''}</span></a>
    <nav class="hidden items-center gap-8 md:flex" aria-label="Main">${navLinks('nav-link')}<a href="contact.html" class="btn btn-accent btn-shine !py-2.5">Get a Quote</a></nav>
    <button id="menu-btn" class="burger md:hidden" aria-label="Toggle menu" aria-expanded="false" aria-controls="mobile-nav"><span></span><span></span><span></span></button>
  </div>
  <div id="mobile-nav" class="m-wrap md:hidden"><nav class="m-inner px-4" aria-label="Mobile">${navLinks('m-link')}<a href="contact.html" style="--i:4" class="btn btn-accent btn-shine m-link text-center !mb-5 !mt-4 !border-0 !text-white">Get a Quote</a></nav></div>
  <div id="hdr-progress" class="hdr-progress" aria-hidden="true"></div>
</header>`;
const hdr = $('#hdr'), mBtn = $('#menu-btn'), mNav = $('#mobile-nav'), bar = $('#hdr-progress');
const setMenu = (open) => { mBtn.classList.toggle('open', open); mNav.classList.toggle('open', open); mBtn.setAttribute('aria-expanded', open); };
mBtn.onclick = () => setMenu(!mBtn.classList.contains('open'));
document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
window.addEventListener('resize', () => window.innerWidth >= 768 && setMenu(false));
let ticking = false;
const onScroll = () => {
  hdr.classList.toggle('hdr-scrolled', window.scrollY > 10);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
  ticking = false;
};
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// Footer + WhatsApp
$('#site-footer').outerHTML = `
<footer class="bg-navy-950 pt-16 text-slate-300">
  <div class="wrap grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
    <div><img src="${SITE.logo}" alt="${SITE.name}" class="h-12 w-auto rounded bg-white p-1 object-contain"><p class="mt-4 text-sm">${SITE.tagline}</p></div>
    <div><h3 class="mb-4 font-bold !text-white">Quick Links</h3><ul class="space-y-2 text-sm">${NAV.map(([h, l]) => `<li><a class="hover:text-accent" href="${h}">${l}</a></li>`).join('')}</ul></div>
    <div><h3 class="mb-4 font-bold !text-white">Services</h3><ul class="space-y-2 text-sm">${SERVICES.map(s => `<li><a class="hover:text-accent" href="services.html">${s.title}</a></li>`).join('')}</ul></div>
    <div><h3 class="mb-4 font-bold !text-white">Contact</h3><ul class="space-y-3 text-sm">
      <li class="flex gap-2"><i data-lucide="map-pin" class="h-4 w-4 shrink-0 text-accent"></i>${SITE.address}</li>
      <li class="flex gap-2"><i data-lucide="phone" class="h-4 w-4 shrink-0 text-accent"></i>${SITE.phone}</li>
      <li class="flex gap-2"><i data-lucide="mail" class="h-4 w-4 shrink-0 text-accent"></i>${SITE.email}</li></ul></div>
  </div>
  <div class="border-t border-white/10 py-5 text-center text-xs">© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</div>
</footer>
<a href="https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(SITE.whatsappMessage)}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
   class="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"><i data-lucide="message-circle" class="h-7 w-7"></i></a>`;

// Service cards (#services-grid, optional data-limit)
const grid = $('#services-grid');
if (grid) grid.innerHTML = SERVICES.slice(0, +grid.dataset.limit || 99).map(s => `
<article class="reveal card group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
  <div class="imgbox aspect-[16/10]"><img data-img="${s.img}" alt="${s.title} service" loading="lazy"></div>
  <div class="relative p-6">
    <span class="absolute -top-7 right-6 flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-white shadow-lg"><i data-lucide="${s.icon}" class="h-6 w-6"></i></span>
    <h3 class="text-xl font-bold">${s.title}</h3><p class="mt-2 text-slate-600">${s.text}</p>
    <a href="contact.html" class="mt-4 inline-flex items-center gap-1 font-bold text-accent hover:gap-2">Learn More <i data-lucide="arrow-right" class="h-4 w-4"></i></a>
  </div></article>`).join('');

// Stats
const st = $('#stats');
if (st) st.innerHTML = STATS.map(s => `<div><dd class="text-3xl font-extrabold text-white">${s.value}</dd><dt class="text-sm text-slate-300">${s.label}</dt></div>`).join('');

// Images from config (hide if broken)
document.querySelectorAll('img[data-img]').forEach(i => { i.src = IMAGES[i.dataset.img]; i.onerror = () => (i.style.display = 'none'); });

// Fade-in
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Contact form
const form = $('#contact-form');
if (form) {
  $('#map-box').innerHTML = SITE.mapEmbedUrl ? `<iframe title="Our location" src="${SITE.mapEmbedUrl}" class="h-full w-full border-0" loading="lazy"></iframe>` : `<div class="flex h-full items-center justify-center p-6 text-center text-sm text-slate-500">Google Maps placeholder. Add mapEmbedUrl in js/config.js.</div>`;
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your full name.',
    email: v => /^\S+@\S+\.\S+$/.test(v) || 'Please enter a valid email address.',
    phone: v => /^[+\d][\d\s()-]{6,}$/.test(v.trim()) || 'Please enter a valid phone number.',
    subject: v => v.trim().length >= 3 || 'Please enter a subject.',
    message: v => v.trim().length >= 10 || 'Message should be at least 10 characters.',
  };
  const status = $('#form-status');
  const show = (ok, text) => { status.className = `rounded-lg p-4 text-sm ${ok ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`; status.textContent = text; };
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); status.className = 'hidden';
    let valid = true;
    for (const k in rules) {
      const f = form.elements[k], r = rules[k](f.value), err = $(`[data-err="${k}"]`);
      err.textContent = r === true ? '' : r; f.classList.toggle('border-red-400', r !== true); if (r !== true) valid = false;
    }
    if (!valid) return;
    if (!SITE.formEndpoint) return show(false, 'This form is not connected to a backend yet. Set formEndpoint in js/config.js. Meanwhile, please email or call us.');
    const btn = form.querySelector('button'); btn.disabled = true; btn.textContent = 'Sending…';
    try {
      const res = await fetch(SITE.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!res.ok) throw 0;
      show(true, 'Thank you! Your enquiry has been sent. We will reply shortly.'); form.reset();
    } catch { show(false, 'Something went wrong. Please try again or contact us directly.'); }
    btn.disabled = false; btn.textContent = 'Send Message';
  });
}
const info = $("#info");
if (info) info.innerHTML = [["map-pin","Address",SITE.address],["phone","Telephone",SITE.phone],["mail","Email",SITE.email],["clock","Business Hours",SITE.hours]].map(([i,t,d]) => `<li class="flex gap-4"><span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-accent"><i data-lucide="${i}" class="h-5 w-5"></i></span><div><p class="font-bold text-navy-900">${t}</p><p class="text-slate-600">${d}</p></div></li>`).join("");
lucide.createIcons();