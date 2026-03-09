const PRODUCTS_PER_CYCLE = 3;

let PRODUCTS = [];

async function loadProducts() {
  try {
    const response = await fetch('./products.json?v=' + Date.now());
    const data = await response.json();
    PRODUCTS = data.products || [];
  } catch (error) {
    console.error('Failed to load products.json:', error);
    PRODUCTS = [
      {
        id: "lux_1",
        name: "Noir Elegance",
        price: "$450.00",
        image_url: "https://via.placeholder.com/300x400/111/d4af37?text=Noir+Elegance",
        meta: "Premium Edition"
      },
      {
        id: "lux_2",
        name: "Golden Aura",
        price: "$890.00",
        image_url: "https://via.placeholder.com/300x400/222/d4af37?text=Golden+Aura",
        meta: "Signature Series"
      },
      {
        id: "lux_3",
        name: "Obsidian Core",
        price: "$1,200.00",
        image_url: "https://via.placeholder.com/300x400/000/d4af37?text=Obsidian+Core",
        meta: "Limited Release"
      }
    ];
  }
  startCycle();
}

function getBatch(batchIndex) {
  const start = (batchIndex * PRODUCTS_PER_CYCLE) % Math.max(PRODUCTS.length, 1);
  const batch = [];
  for (let i = 0; i < PRODUCTS_PER_CYCLE; i++) {
    if (PRODUCTS.length > 0) {
      batch.push(PRODUCTS[(start + i) % PRODUCTS.length]);
    }
  }
  return batch;
}

function renderBatch(products) {
  const container = document.getElementById('products-container');
  container.innerHTML = '';

  products.forEach((product, index) => {
    const productEl = document.createElement('div');
    productEl.className = 'product';
    productEl.dataset.index = index;

    productEl.innerHTML = `
      <div class="product-image-container">
        <img class="product-image" src="${product.image_url}?v=lux123" alt="${product.name}">
      </div>
      <div class="product-info">
        <h2 class="product-name">${product.name}</h2>
        <div class="product-price">${product.price}</div>
        <div class="product-meta">${product.meta || ''}</div>
      </div>
    `;

    container.appendChild(productEl);
  });
}

function animateCycle(batchIndex) {
  const batch = getBatch(batchIndex);
  renderBatch(batch);

  const products = document.querySelectorAll('.product');
  const images = document.querySelectorAll('.product-image');
  const names = document.querySelectorAll('.product-name');
  const prices = document.querySelectorAll('.product-price');
  const metas = document.querySelectorAll('.product-meta');

  // Set initial states
  gsap.set(products, { opacity: 0, y: 150, z: -500, rotationX: 10 });
  gsap.set(images, { scale: 0.8, y: 50, filter: 'brightness(0)' });

  // Use SplitText for names
  const splitNames = [];
  names.forEach(name => {
    splitNames.push(new SplitText(name, { type: "chars" }).chars);
  });

  gsap.set(splitNames.flat(), { opacity: 0, y: 20 });
  gsap.set([prices, metas], { opacity: 0, y: 10 });

  const tl = gsap.timeline({
    onComplete: () => animateCycle(batchIndex + 1)
  });

  // Background atmosphere animation (continuous)
  gsap.to('.light-beam', {
    x: 'random(-50, 50)',
    opacity: 'random(0.3, 0.8)',
    duration: 4,
    yoyo: true,
    repeat: 3,
    ease: 'sine.inOut'
  });

  // Phase 1: Entrance
  tl.to(products, {
    opacity: 1,
    y: 0,
    z: 0,
    rotationX: 0,
    duration: 2,
    stagger: 0.3,
    ease: "power3.out"
  }, "start");

  tl.to(images, {
    scale: 1,
    y: 0,
    filter: 'brightness(1)',
    duration: 2.5,
    stagger: 0.3,
    ease: "power2.out"
  }, "start+=0.5");

  splitNames.forEach((chars, i) => {
    tl.to(chars, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.05,
      ease: "back.out(1.5)"
    }, "start+=" + (1 + i * 0.3));
  });

  tl.to(prices, {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.3,
    ease: "power2.out"
  }, "start+=1.5");

  tl.to(metas, {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.3,
    ease: "power2.out"
  }, "start+=1.7");

  // Phase 2: Living Moment (Float)
  tl.to(images, {
    y: "-=15",
    duration: 3,
    yoyo: true,
    repeat: 1,
    ease: "sine.inOut",
    stagger: 0.2
  }, "start+=2");

  // Phase 3: Exit
  tl.to(products, {
    opacity: 0,
    y: -100,
    z: -200,
    duration: 1.5,
    stagger: 0.2,
    ease: "power3.in"
  }, "+=1");
}

window.addEventListener('DOMContentLoaded', loadProducts);