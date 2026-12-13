{
  // Product data. Add a price to an item to show it on the card; items without one show no price.
  const icons = {
    bag: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14h24l3 28H9z"/><path d="M12 14l3-6h18l3 6"/><ellipse cx="24" cy="29" rx="5" ry="7"/><path d="M22 23c3 3-1 9 2 12"/></svg>',
    bean: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><ellipse cx="24" cy="24" rx="12" ry="17" transform="rotate(30 24 24)"/><path d="M18 12c8 6 4 18 12 24"/></svg>',
    cup: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20h26v6a13 13 0 01-26 0z"/><path d="M34 22h3a4 4 0 010 8h-4"/><path d="M16 8c-2 3 2 5 0 8M22 8c-2 3 2 5 0 8M28 8c-2 3 2 5 0 8"/></svg>',
    glass: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10h24l-3 30H15z"/><path d="M13 20h22"/><circle cx="20" cy="28" r="2"/><circle cx="27" cy="32" r="2"/></svg>'
  };

  const products = [
    { cat: 'beans', icon: 'bag', tag: 'Whole beans', name: 'Ermera house roast', img: 'images/house-roast.jpg', pos: '50% 50%', alt: 'Metal scoop full of roasted coffee beans, held over a pile of beans', note: 'Medium roast, smooth and rounded', size: '250 g bag' },
    { cat: 'beans', icon: 'bean', tag: 'Whole beans', name: 'Ermera light roast', img: 'images/light-roast.jpg', pos: '50% 50%', alt: 'Roasted coffee beans in white bowls, seen from above', note: 'Bright, for filter brewing', size: '250 g bag' },
    { cat: 'beans', icon: 'bag', tag: 'Ground', name: 'Ermera ground coffee', img: 'images/ground-coffee.jpg', pos: '35% 50%', alt: 'Metal measuring scoop filled with ground coffee', note: 'Ground to order for your brewer', size: '250 g bag' },
    { cat: 'drinks', icon: 'cup', tag: 'In the shop', name: 'Espresso', price: '$1.00', img: 'images/espresso.jpg', alt: 'White cup of black coffee with crema on a saucer, with coffee beans', note: 'Short and strong', size: 'Single or double' },
    { cat: 'drinks', icon: 'cup', tag: 'In the shop', name: 'Cappuccino', price: '$1.50', img: 'images/cappuccino.jpg', pos: '50% 52%', alt: 'Takeaway coffee cup with a white lid set in roasted coffee beans', note: 'Espresso with steamed milk foam', size: 'Regular' },
    { cat: 'drinks', icon: 'glass', tag: 'In the shop', name: 'Iced coffee', price: '$2.00', img: 'images/iced-coffee.jpg', pos: '50% 58%', alt: 'Iced coffee with milk in a clear plastic cup on a white stone board', note: 'Cold, over ice', size: 'Regular' }
  ];

  const reasons = [
    { t: 'One origin', d: 'Every cup and every bag comes from Ermera, so you always know where your coffee grew.',
      i: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>' },
    { t: 'Arabica from the hills', d: 'Ermera arabica grows at altitude under shade trees, which slows the cherry as it ripens.',
      i: '<svg viewBox="0 0 24 24"><path d="M2 19l6-9 4 5 3-4 7 8z"/></svg>' },
    { t: 'Made to order', d: 'Drinks are brewed when you order them, not kept warm on a plate.',
      i: '<svg viewBox="0 0 24 24"><path d="M4 9h13v4a6.5 6.5 0 01-13 0z"/><path d="M17 10h1.5a2.5 2.5 0 010 5H17"/><path d="M8 3c-1 1.5 1 2.5 0 4M12 3c-1 1.5 1 2.5 0 4"/></svg>' },
    { t: 'Beans to take home', d: 'Buy the coffee you drank in the shop, whole or ground, and brew it yourself.',
      i: '<svg viewBox="0 0 24 24"><path d="M6 7h12l1.5 14h-15z"/><path d="M6 7l1.5-3h9L18 7"/></svg>' }
  ];

  // Render products
  const grid = document.getElementById('products');
  const renderProducts = (filter) => {
    grid.innerHTML = products
      .filter(p => filter === 'all' || p.cat === filter)
      .map(p => `
        <article class="card">
          ${p.img
            ? `<div class="card-art card-photo"><img src="${p.img}" alt="${p.alt}" loading="lazy"${p.pos ? ` style="object-position:${p.pos}"` : ''}></div>`
            : `<div class="card-art" style="color:var(--forest)" aria-hidden="true">${icons[p.icon]}</div>`}
          <p class="tag">${p.tag}</p>
          <h3>${p.name}</h3>
          <p>${p.note}</p>
          <div class="card-foot">
            ${p.price ? `<span class="price">${p.price}</span>` : ''}
            <small>${p.size}</small>
          </div>
        </article>`).join('');
  };
  renderProducts('all');

  // Filter buttons
  const filters = document.querySelectorAll('.filter');
  filters.forEach(btn => btn.addEventListener('click', () => {
    filters.forEach(b => { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('is-on');
    btn.setAttribute('aria-pressed', 'true');
    renderProducts(btn.dataset.f);
  }));

  // Render reasons
  document.getElementById('whyGrid').innerHTML = reasons.map(r => `
    <div class="why-item">${r.i}<h3>${r.t}</h3><p>${r.d}</p></div>`).join('');

  // Mobile menu
  const menuBtn = document.getElementById('menuBtn');
  const menu = document.getElementById('menu');
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Header shadow on scroll
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Highlight the nav link for the section in view
  const links = [...document.querySelectorAll('.menu a:not(.btn)')];
  const sectionSpy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => sectionSpy.observe(s));

  // Contact form: validates in the browser. It is not connected to email yet.
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fields = [...form.querySelectorAll('[required]')];
    let ok = true;
    fields.forEach(f => {
      const bad = !f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
      f.classList.toggle('invalid', bad);
      if (bad) ok = false;
    });
    if (!ok) {
      status.className = 'form-status err';
      status.textContent = 'Please fill in your name, a valid email and a message.';
      return;
    }
    status.className = 'form-status';
    status.textContent = 'Thanks. This form is not connected to an inbox yet, so your message was not sent.';
    form.reset();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
}
