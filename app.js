import { mountReceipt } from './receipt.js?v=2';
import { products, scenes } from './products.js?v=2';
import { menuItems, menuSections } from './full-menu.js?v=2';
import { sound, transitionSound, unlockSound } from './soundmotion.js?v=1';

const byId = (id) => document.getElementById(id);
const experience = byId('experience');
const menu = byId('menu');
const cover = byId('cover');
const controls = byId('film-controls');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const money = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' });
const price = (cents) => money.format(cents / 100);
const image = (name) => './assets/' + name + '.webp';
const cart = byId('cart');
const key = 'take-a-break-cart-v1';
const maxQuantity = 99;
const receipt = mountReceipt({ brand: 'Take A Break', subtitle: 'Brunch & Café · Carcavelos' });
let basket = loadBasket();
let sceneIndex = -1;
let sceneTimer;
let panelAnimations = [];
let productIndex = 0;
let quantity = 1;
let productAnimation;

function loadBasket() {
  try {
    const saved = JSON.parse(localStorage.getItem(key)) || {};
    return Object.fromEntries(menuItems.flatMap(({ id }) =>
      Number.isInteger(saved[id]) && saved[id] > 0 ? [[id, Math.min(saved[id], maxQuantity)]] : []
    ));
  } catch {
    return {};
  }
}

function announce(message) {
  byId('status').textContent = message;
}

function control(label, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', onClick);
  return button;
}

const panels = scenes.map((scene, index) => {
  const section = document.createElement('section');
  section.className = 'scene panel';
  section.dataset.art = scene.product.id;
  section.setAttribute('aria-hidden', 'true');
  section.innerHTML = `
    <p class="scene-monument" aria-hidden="true">${scene.headline}</p>
    <div class="scene-copy">
      <p class="eyebrow">${scene.line}</p>
      <h2 tabindex="-1">${scene.product.name}</h2>
      <p>${scene.product.description}</p>
    </div>
    <img class="scene-hero" src="${image(scene.product.id)}" alt="${scene.product.name}, imagem ilustrativa" loading="lazy" decoding="async">
    ${scene.pieces.map((piece) => `<img class="scene-piece" src="${image(piece)}" alt="" loading="lazy" decoding="async">`).join('')}
  `;
  byId('scenes').append(section);
  const marker = control('', () => setScene(index, true));
  marker.setAttribute('aria-label', scene.product.name);
  byId('scene-progress').append(marker);
  return section;
});

const tabs = products.map(({ name }, index) => {
  const tab = control(name, () => showProduct(index, Math.sign(index - productIndex)));
  byId('product-tabs').append(tab);
  return tab;
});
const photo = byId('product-photo');
const productVisual = document.querySelector('.product-visual');
const dialogItems = byId('cart-items');
function warmScene(panel) {
  if (!panel) return;
  for (const artwork of panel.querySelectorAll('img[loading="lazy"]')) artwork.loading = 'eager';
}
const openingPhoto = cover.querySelector('.cover-pancakes');
openingPhoto.decode().catch(() => {}).then(() => {
  const warm = () => warmScene(panels[0]);
  if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 900 });
  else setTimeout(warm, 120);
});

let depthFrame = 0;
experience.addEventListener('pointermove', (event) => {
  if (reduced.matches || event.pointerType !== 'mouse' || depthFrame) return;
  const { clientX, clientY } = event;
  depthFrame = requestAnimationFrame(() => {
    depthFrame = 0;
    experience.style.setProperty('--scene-x', `${(clientX / innerWidth - .5) * 22}px`);
    experience.style.setProperty('--scene-y', `${(clientY / innerHeight - .5) * 14}px`);
  });
});
function resetDepth() {
  cancelAnimationFrame(depthFrame);
  depthFrame = 0;
  experience.style.removeProperty('--scene-x');
  experience.style.removeProperty('--scene-y');
}
experience.addEventListener('pointerleave', resetDepth);
reduced.addEventListener('change', resetDepth);

function cancelPanelMotion() {
  panelAnimations.forEach((animation) => animation.cancel());
  panelAnimations = [];
  for (const panel of [cover, ...panels]) {
    const active = panel === (panels[sceneIndex] || cover);
    panel.classList.toggle('current', active);
    panel.setAttribute('aria-hidden', String(!active));
    panel.inert = !active;
    panel.style.zIndex = '';
  }
}

function setScene(index, manual = false, focusHeading = false) {
  if (!menu.hidden || index === sceneIndex) return;
  clearTimeout(sceneTimer);
  if (index >= scenes.length) {
    openMenu();
    return;
  }

  cancelPanelMotion();
  const outgoing = panels[sceneIndex] || cover;
  const incoming = panels[index] || cover;
  warmScene(panels[index]);
  warmScene(panels[index + 1]);
  const direction = index > sceneIndex ? 1 : -1;
  sceneIndex = index;
  outgoing.inert = true;
  outgoing.setAttribute('aria-hidden', 'true');
  incoming.classList.add('current');
  incoming.inert = false;
  incoming.setAttribute('aria-hidden', 'false');
  if (index >= 0) transitionSound(direction);

  if (reduced.matches || !incoming.animate) {
    outgoing.classList.remove('current');
  } else {
    const timing = { duration: 720, easing: 'cubic-bezier(.22,.75,.22,1)' };
    incoming.style.zIndex = '2';
    const entering = incoming.animate([
      { opacity: 0, transform: `translate3d(${direction * 3}%,0,0)` },
      { opacity: 1, transform: 'none' }
    ], timing);
    const leaving = outgoing.animate([
      { opacity: 1, transform: 'none' },
      { opacity: 0, transform: `translate3d(${direction * -2}%,0,0)` }
    ], { ...timing, fill: 'forwards' });
    panelAnimations.push(entering, leaving);
    entering.finished.then(() => {
      outgoing.classList.remove('current');
      leaving.cancel();
      incoming.style.zIndex = '';
    }).catch(() => {});
    incoming.querySelectorAll('.scene-hero,.scene-piece').forEach((item, layer) => {
      const offset = layer ? direction * (layer === 1 ? 28 : -35) : 0;
      const origin = layer ? '' : 'translate(-50%, -50%)';
      panelAnimations.push(item.animate([
        { opacity: .14, transform: `${origin} translate(${offset}px,${layer ? -38 : 32}px) scale(.91)` },
        { opacity: 1, transform: `${origin} scale(1)` }
      ], { ...timing, duration: 840 + layer * 90 }));
    });
  }

  controls.hidden = index < 0;
  [...byId('scene-progress').children].forEach((marker, position) => {
    marker.setAttribute('aria-current', String(position === index));
  });
  byId('next-scene').setAttribute('aria-label', index === scenes.length - 1 ? 'Abrir ementa' : 'Próxima cena');
  if (focusHeading) incoming.querySelector('h2, #start')?.focus({ preventScroll: true });
  if (index >= 0 && !manual && !reduced.matches) {
    sceneTimer = setTimeout(() => setScene(index + 1), 3650);
  }
}

function moveFilm(direction, focusHeading = false) {
  if (sceneIndex < 0 && direction < 0) return;
  setScene(sceneIndex + direction, sceneIndex >= 0, focusHeading);
}

function showProduct(index, direction = 0) {
  const next = (index + products.length) % products.length;
  if (direction && next === productIndex) return;
  productIndex = next;
  quantity = 1;
  const product = products[next];
  photo.src = image(product.id);
  photo.alt = product.name + ', imagem ilustrativa';
  productVisual.querySelector('.product-word').textContent = product.word;
  byId('product-category').textContent = product.category;
  byId('product-name').textContent = product.name;
  byId('product-description').textContent = product.description;
  byId('product-price').textContent = price(product.cents);
  tabs.forEach((tab, position) => tab.setAttribute('aria-current', String(next === position)));
  renderQuantity();
  if (direction) {
    transitionSound(direction);
    announce(product.name + ', ' + price(product.cents));
    productAnimation?.cancel();
    if (!reduced.matches) {
      productAnimation = photo.animate([
        { opacity: .28, transform: `translateX(${direction * 32}px) scale(.98)` },
        { opacity: 1, transform: 'none' }
      ], { duration: 420, easing: 'cubic-bezier(.2,.8,.25,1)' });
    }
  }
}

function openMenu() {
  if (!menu.hidden) return;
  clearTimeout(sceneTimer);
  cancelPanelMotion();
  experience.hidden = true;
  menu.hidden = false;
  showProduct(0);
  window.scrollTo(0, 0);
  byId('menu-title').focus({ preventScroll: true });
}

function replay() {
  clearTimeout(sceneTimer);
  menu.hidden = true;
  experience.hidden = false;
  sceneIndex = -1;
  cancelPanelMotion();
  controls.hidden = true;
  byId('start').focus({ preventScroll: true });
}

function renderQuantity() {
  byId('quantity').value = quantity;
  byId('minus').disabled = quantity <= 1;
  byId('plus').disabled = quantity >= maxQuantity;
  byId('add').textContent = 'Adicionar';
}

function renderBasket(focusId, focusDelta) {
  const entries = menuItems.filter(({ id }) => basket[id] > 0);
  const count = entries.reduce((sum, { id }) => sum + basket[id], 0);
  byId('basket-count').textContent = count;
  byId('basket').setAttribute('aria-label', `Carrinho, ${count} ${count === 1 ? 'artigo' : 'artigos'}`);
  byId('cart-checkout').hidden = !count;
  dialogItems.replaceChildren();

  if (!count) {
    const empty = document.createElement('p');
    empty.textContent = 'O carrinho está vazio.';
    dialogItems.append(empty);
    if (cart.open && focusId) byId('close-cart').focus();
    return;
  }

  const total = entries.reduce((sum, { id, cents }) => sum + basket[id] * cents, 0);
  let nextFocus;
  for (const product of entries) {
    const countForProduct = basket[product.id];
    const row = document.createElement('div');
    row.className = 'cart-row';
    const name = document.createElement('span');
    name.textContent = product.name;
    const stepper = document.createElement('div');
    stepper.className = 'cart-quantity';
    const amount = document.createElement('span');
    amount.textContent = countForProduct;
    const decrease = control('−', () => changeBasket(product, -1, true));
    decrease.setAttribute('aria-label', 'Retirar uma unidade de ' + product.name);
    const increase = control('+', () => changeBasket(product, 1, true));
    increase.setAttribute('aria-label', 'Adicionar uma unidade de ' + product.name);
    increase.disabled = countForProduct >= maxQuantity;
    stepper.append(decrease, amount, increase);
    row.append(name, stepper);
    dialogItems.append(row);
    if (focusId === product.id) nextFocus = focusDelta < 0 || increase.disabled ? decrease : increase;
  }
  byId('cart-total').textContent = price(total);
  const lines = entries.map(({ id, name, cents }) => `${basket[id]} × ${name} — ${price(basket[id] * cents)}`);
  const message = ['Demonstração Take A Break | NINEBOOT LIVEON', '', ...lines, '', 'Total: ' + price(total)].join('\n');
  byId('whatsapp').href = 'https://wa.me/?text=' + encodeURIComponent(message);
  if (cart.open && focusId) (nextFocus || byId('close-cart')).focus();
}

function changeBasket(product, delta, keepFocus = false) {
  const current = basket[product.id] || 0;
  const next = Math.max(0, Math.min(maxQuantity, current + delta));
  if (next === current) return false;
  basket[product.id] = next;
  try { localStorage.setItem(key, JSON.stringify(basket)); } catch {}
  renderBasket(keepFocus ? product.id : undefined, delta);
  announce(product.name + ', ' + next + ' no carrinho');
  return true;
}

for (const event of ['pointerdown', 'touchend', 'keydown', 'wheel']) {
  window.addEventListener(event, unlockSound, { passive: true, capture: true });
}
for (const button of document.querySelectorAll('[data-menu]')) button.addEventListener('click', openMenu);
for (const button of document.querySelectorAll('[data-replay]')) button.addEventListener('click', replay);
byId('home').addEventListener('click', (event) => {
  event.preventDefault();
  replay();
});
byId('start').addEventListener('click', () => moveFilm(1, true));
byId('prev-scene').addEventListener('click', () => moveFilm(-1));
byId('next-scene').addEventListener('click', () => moveFilm(1));
document.querySelector('.product-prev').addEventListener('click', () => showProduct(productIndex - 1, -1));
document.querySelector('.product-next').addEventListener('click', () => showProduct(productIndex + 1, 1));
byId('minus').addEventListener('click', () => { quantity--; renderQuantity(); sound('touch'); });
byId('plus').addEventListener('click', () => { quantity++; renderQuantity(); sound('touch'); });
byId('add').addEventListener('click', () => {
  if (changeBasket(products[productIndex], quantity)) {
    sound('add');
    byId('add').textContent = 'Adicionado';
  } else {
    announce('Limite de 99 unidades por produto.');
  }
});
byId('basket').addEventListener('click', () => {
  renderBasket();
  cart.showModal();
});
byId('print-receipt').addEventListener('click', () => {
  const items = menuItems.filter(({ id }) => basket[id] > 0).map(({ id, name, cents }) => ({
    name, unitCents: cents, quantity: basket[id]
  }));
  receipt.open({ items, checkoutUrl: byId('whatsapp').href });
});
byId('close-cart').addEventListener('click', () => cart.close());
cart.addEventListener('click', (event) => {
  if (event.target !== cart) return;
  const box = cart.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) cart.close();
});

function readSwipe(element, handle, horizontalOnly = false) {
  let start;
  element.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest('button,a')) return;
    start = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  window.addEventListener('pointerup', (event) => {
    if (start?.id !== event.pointerId) return;
    const dx = start.x - event.clientX;
    const dy = start.y - event.clientY;
    start = null;
    const horizontal = Math.abs(dx) >= Math.abs(dy);
    if (horizontalOnly && !horizontal) return;
    const movement = horizontal ? dx : dy;
    if (Math.abs(movement) >= 30) handle(Math.sign(movement));
  });
  window.addEventListener('pointercancel', () => { start = null; });
}
readSwipe(experience, moveFilm);
readSwipe(productVisual, (direction) => showProduct(productIndex + direction, direction), true);

// The LIVEON momentum guard consumes one gesture until the wheel burst ends.
let wheelDistance = 0;
let wheelTime = -Infinity;
let wheelDirection = 0;
let wheelConsumed = false;
experience.addEventListener('wheel', (event) => {
  if (!menu.hidden || event.ctrlKey) return;
  event.preventDefault();
  const now = performance.now();
  const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
  const multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
  if (!delta) return;
  const direction = Math.sign(delta);
  if (now - wheelTime > 160) {
    wheelDistance = 0;
    wheelConsumed = false;
  }
  wheelTime = now;
  if (wheelConsumed) return;
  if (direction !== wheelDirection) wheelDistance = 0;
  wheelDirection = direction;
  wheelDistance += Math.min(45, Math.abs(delta * multiplier));
  if (wheelDistance >= 20) {
    moveFilm(direction);
    wheelConsumed = true;
  }
}, { passive: false });

window.addEventListener('keydown', (event) => {
  if (cart.open || event.repeat || event.altKey || event.metaKey || event.ctrlKey) return;
  const direction = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
  if (!direction) return;
  if (menu.hidden) {
    event.preventDefault();
    moveFilm(direction, true);
  } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    if (window.scrollY > productVisual.offsetTop + productVisual.offsetHeight) return;
    event.preventDefault();
    showProduct(productIndex + direction, direction);
  }
});

const existingMenuPhotos = new Set([...products.map(({ id }) => id), 'avocado']);
const categoryNav = byId('full-menu-nav');
const gallery = byId('full-menu-categories');

for (const [index, section] of menuSections.entries()) {
  const id = `categoria-${index + 1}`;
  const label = document.createElement('h3');
  label.id = id;
  label.textContent = section.name;
  const link = document.createElement('a');
  link.href = `#${id}`;
  link.textContent = section.name;
  const linkItem = document.createElement('li');
  linkItem.append(link);
  categoryNav.append(linkItem);

  const category = document.createElement('section');
  category.className = 'full-menu-category';
  category.setAttribute('aria-labelledby', id);
  const list = document.createElement('ul');
  list.className = 'full-menu-list';
  for (const item of section.items) {
    const row = document.createElement('li');
    const imageFrame = document.createElement('div');
    imageFrame.className = 'full-menu-image';
    const picture = document.createElement('img');
    picture.src = existingMenuPhotos.has(item.id) ? image(item.id) : image(`menu/${item.id}`);
    picture.alt = '';
    picture.loading = 'lazy';
    picture.decoding = 'async';
    picture.width = 480;
    picture.height = 360;
    imageFrame.append(picture);
    const copy = document.createElement('div');
    copy.className = 'full-menu-copy';
    const name = document.createElement('h4');
    name.textContent = item.name;
    copy.append(name);
    if (item.description) {
      const description = document.createElement('p');
      description.textContent = item.description;
      copy.append(description);
    }
    const order = document.createElement('div');
    order.className = 'full-menu-order';
    const cost = document.createElement('span');
    cost.className = 'full-price';
    cost.textContent = price(item.cents);
    const add = control('+', () => {
      if (!changeBasket(item, 1)) return;
      sound('add');
      if (!reduced.matches) add.animate?.([{ transform: 'scale(.88)' }, { transform: 'scale(1)' }], 210);
    });
    add.className = 'full-menu-add';
    add.setAttribute('aria-label', 'Adicionar ' + item.name);
    order.append(cost, add);
    row.append(imageFrame, copy, order);
    list.append(row);
  }
  category.append(label, list);
  gallery.append(category);
}

const galleryArt = document.querySelector('.gallery-cover-art');
let galleryVisible = false;
let galleryFrame = 0;
function moveGalleryArt() {
  if (!galleryVisible || galleryFrame || reduced.matches) return;
  galleryFrame = requestAnimationFrame(() => {
    galleryFrame = 0;
    const { top, height } = galleryArt.getBoundingClientRect();
    const offset = Math.max(-1, Math.min(1, (innerHeight / 2 - top - height / 2) / innerHeight));
    galleryArt.style.setProperty('--gallery-travel', `${offset * 30}px`);
    galleryArt.style.setProperty('--gallery-drift', `${offset * -42}px`);
  });
}
new IntersectionObserver(([entry]) => {
  galleryVisible = entry.isIntersecting;
  moveGalleryArt();
}).observe(galleryArt);
addEventListener('scroll', moveGalleryArt, { passive: true });
reduced.addEventListener('change', () => {
  if (reduced.matches) {
    galleryArt.style.removeProperty('--gallery-travel');
    galleryArt.style.removeProperty('--gallery-drift');
  } else moveGalleryArt();
});

// A direct link to the ementa (or a category) also opens the menu from the cover.
const initialSection = location.hash.slice(1);
if (initialSection === 'ementa-completa' || /^categoria-\d{1,2}$/.test(initialSection)) {
  const target = byId(initialSection);
  if (target) {
    openMenu();
    requestAnimationFrame(() => target.scrollIntoView());
  }
}

byId('back-to-featured').addEventListener('click', () => {
  byId('menu-title').focus({ preventScroll: true });
  window.scrollTo(0, 0);
});

showProduct(0);
renderBasket();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js?v=4').catch(() => {});
}
