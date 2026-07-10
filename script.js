/* ============================================
   TECHSTORE — JAVASCRIPT PRINCIPAL
   ============================================ */

/* --------------------------------------------
   CATÁLOGO DE PRODUCTOS
   -------------------------------------------- */
const products = [
  {
    id: 1,
    name: 'MacBook Pro 14"',
    price: 1999.99,
    description: 'Chip M3 Pro · 18GB RAM · 512GB SSD',
    image: 'https://picsum.photos/seed/macbook/400/300'
  },
  {
    id: 2,
    name: 'iPhone 15 Pro Max',
    price: 1199.99,
    description: 'Titanio natural · 256GB · Cámara 48MP',
    image: 'https://picsum.photos/seed/iphone/400/300'
  },
  {
    id: 3,
    name: 'AirPods Pro 2',
    price: 249.99,
    description: 'Cancelación activa de ruido · USB‑C',
    image: 'https://picsum.photos/seed/airpods/400/300'
  },
  {
    id: 4,
    name: 'iPad Air M2',
    price: 699.99,
    description: 'Chip M2 · 11" Liquid Retina · 128GB',
    image: 'https://picsum.photos/seed/ipad/400/300'
  },
  {
    id: 5,
    name: 'Apple Watch Ultra 2',
    price: 799.99,
    description: '49mm · GPS + Cellular · Titanio',
    image: 'https://picsum.photos/seed/watch/400/300'
  },
  {
    id: 6,
    name: 'Sony WH-1000XM5',
    price: 349.99,
    description: 'Audífonos inalámbricos · ANC · 30h batería',
    image: 'https://picsum.photos/seed/sony/400/300'
  },
  {
    id: 7,
    name: 'Samsung Galaxy S24 Ultra',
    price: 1299.99,
    description: 'Galaxy AI · 256GB · S Pen · 200MP',
    image: 'https://picsum.photos/seed/galaxy/400/300'
  },
  {
    id: 8,
    name: 'Xbox Series X',
    price: 499.99,
    description: '1TB SSD · 4K · 120 FPS · Game Pass',
    image: 'https://picsum.photos/seed/xbox/400/300'
  }
];

/* --------------------------------------------
   DOM REFERENCES
   -------------------------------------------- */
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const searchInfo = document.getElementById('searchResults');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

/* --------------------------------------------
   RENDER PRODUCTOS
   -------------------------------------------- */
function renderProducts(items) {
  if (!items.length) {
    productsGrid.innerHTML = '<div class="no-results">No se encontraron productos.</div>';
    searchInfo.textContent = '0 resultados';
    return;
  }

  productsGrid.innerHTML = items.map(product => `
    <div class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="product-price">$${product.price.toFixed(2)}</p>
        <p class="product-desc">${product.description}</p>
        <button class="btn-product">Ver producto</button>
      </div>
    </div>
  `).join('');

  searchInfo.textContent = items.length < products.length
    ? `${items.length} resultado${items.length !== 1 ? 's' : ''} encontrado${items.length !== 1 ? 's' : ''}`
    : '';
}

/* --------------------------------------------
   BUSCADOR
   -------------------------------------------- */
function filterProducts(query) {
  const q = query.toLowerCase().trim();
  if (!q) {
    renderProducts(products);
    return;
  }
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(q)
  );
  renderProducts(filtered);
}

searchInput.addEventListener('input', () => {
  filterProducts(searchInput.value);
});

/* --------------------------------------------
   MENÚ MÓVIL
   -------------------------------------------- */
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* --------------------------------------------
   INICIALIZACIÓN
   -------------------------------------------- */
renderProducts(products);
