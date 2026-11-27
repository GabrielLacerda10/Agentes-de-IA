const list = document.querySelector('#product-list');
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
if (!window.products.length) list.innerHTML = '<p>Em breve, novos produtos por aqui.</p>';
window.products.forEach(product => {
  const card = document.createElement('article'); card.className = 'product-card';
  const imageWrap = document.createElement('div'); imageWrap.className = 'product-image';
  if (product.image) { const image = document.createElement('img'); image.src = product.image; image.alt = product.name; image.loading = 'lazy'; image.onerror = () => { image.remove(); imageWrap.classList.add('image-missing'); }; imageWrap.append(image); } else imageWrap.classList.add('image-missing');
  if (product.tag) { const tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = product.tag; imageWrap.append(tag); }
  const category = document.createElement('p'); category.className = 'product-category'; category.textContent = product.category;
  const title = document.createElement('h3'); title.textContent = product.name;
  const bottom = document.createElement('div'); bottom.className = 'product-bottom';
  const price = document.createElement('strong'); price.textContent = currency.format(product.price);
  const button = document.createElement('button'); button.className = 'buy'; button.textContent = 'Comprar ↗'; button.setAttribute('aria-label', `Comprar ${product.name}`);
  button.addEventListener('click', () => { const toast = document.querySelector('.toast'); toast.textContent = 'Esta é uma demonstração. As compras ainda não estão disponíveis.'; toast.classList.add('show'); clearTimeout(window.toastTimer); window.toastTimer = setTimeout(() => toast.classList.remove('show'), 4500); });
  bottom.append(price, button); card.append(imageWrap, category, title, bottom); list.append(card);
});
const toggle = document.querySelector('.menu-toggle'); const nav = document.querySelector('#menu');
toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') === 'true'; toggle.setAttribute('aria-expanded', String(!open)); nav.classList.toggle('open', !open); });
nav.addEventListener('click', event => { if (event.target.closest('a')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); } });
