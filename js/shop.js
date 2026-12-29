/* Shop page logic */
(function () {
  'use strict';

  /* =========================================================
     PRODUCTS — edit this array to add/remove/update products
     Prices are editable placeholders ('Price on request' or number)
     ========================================================= */
  const PRODUCTS = [
    { id:'p1',  name:'Solar Panel',              category:'Solar Panels',           price:'Price on request', desc:'Editable placeholder — add panel capacity and brand.',       image:'images/img1.jpeg'  },
    { id:'p2',  name:'Solar Panel (High Efficiency)', category:'Solar Panels',      price:'Price on request', desc:'Editable placeholder — add efficiency and wattage.',         image:'images/img2.jpeg'  },
    { id:'p3',  name:'Solar Panel (Compact)',    category:'Solar Panels',           price:'Price on request', desc:'Editable placeholder — add compact panel details.',          image:'images/img3.jpeg'  },
    { id:'p4',  name:'Solar Inverter',           category:'Solar Inverters',        price:'Price on request', desc:'Editable placeholder — add inverter capacity and type.',     image:'images/img4.jpeg'  },
    { id:'p5',  name:'Solar Inverter (Hybrid)',  category:'Solar Inverters',        price:'Price on request', desc:'Editable placeholder — add hybrid inverter details.',        image:'images/img5.jpeg'  },
    { id:'p6',  name:'Solar Inverter (Off-Grid)',category:'Solar Inverters',        price:'Price on request', desc:'Editable placeholder — add off-grid inverter details.',      image:'images/img6.jpeg'  },
    { id:'p7',  name:'Battery',                  category:'Batteries',              price:'Price on request', desc:'Editable placeholder — add battery type and capacity.',      image:'images/img7.jpeg'  },
    { id:'p8',  name:'Battery (Deep Cycle)',     category:'Batteries',              price:'Price on request', desc:'Editable placeholder — add deep cycle battery details.',     image:'images/img8.jpeg'  },
    { id:'p9',  name:'Battery (Tubular)',        category:'Batteries',              price:'Price on request', desc:'Editable placeholder — add tubular battery details.',        image:'images/img9.jpeg'  },
    { id:'p10', name:'Solar Charge Controller',  category:'Accessories',            price:'Price on request', desc:'Editable placeholder — add controller amperage details.',    image:'images/img10.jpeg' },
    { id:'p11', name:'Mounting Structure',       category:'Accessories',            price:'Price on request', desc:'Editable placeholder — add mounting structure details.',     image:'images/img11.jpeg' },
    { id:'p12', name:'DC / AC Cables',           category:'Accessories',            price:'Price on request', desc:'Editable placeholder — add cable gauge and length.',         image:'images/img12.jpeg' },
    { id:'p13', name:'Solar Connectors',         category:'Accessories',            price:'Price on request', desc:'Editable placeholder — add connector type details.',         image:'images/img13.jpeg' },
    { id:'p14', name:'Solar Street Light',       category:'Other Solar Equipment',  price:'Price on request', desc:'Editable placeholder — add wattage and battery details.',    image:'images/img14.jpeg' },
    { id:'p15', name:'Solar Water Pump',        category:'Other Solar Equipment',  price:'Price on request', desc:'Editable placeholder — add pump capacity and type.',          image:'images/img15.jpeg' },
    { id:'p16', name:'Solar Water Heater',       category:'Other Solar Equipment',  price:'Price on request', desc:'Editable placeholder — add heater capacity and type.',        image:'images/img16.jpeg' },
    { id:'p17', name:'Solar Lantern',            category:'Other Solar Equipment',  price:'Price on request', desc:'Editable placeholder — add lantern wattage and battery.',     image:'images/img17.jpeg' },
    { id:'p18', name:'Solar Fan',                category:'Other Solar Equipment',  price:'Price on request', desc:'Editable placeholder — add fan wattage and type.',            image:'images/img18.jpeg' }
  ];

  const state = { query:'', category:'all', sort:'default' };

  const $grid = document.getElementById('productGrid');
  const $search = document.getElementById('searchInput');
  const $cat = document.getElementById('categoryFilter');
  const $sort = document.getElementById('sortSelect');
  const $count = document.getElementById('resultCount');
  const $empty = document.getElementById('emptyState');

  function numericPrice(p) {
    const m = String(p.price).replace(/[^0-9.]/g, '');
    return m ? parseFloat(m) : Number.POSITIVE_INFINITY;
  }

  function getFiltered() {
    let list = PRODUCTS.slice();
    if (state.category !== 'all') list = list.filter(p => p.category === state.category);
    if (state.query) {
      const q = state.query.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    switch (state.sort) {
      case 'name-asc':   list.sort((a,b) => a.name.localeCompare(b.name)); break;
      case 'name-desc':  list.sort((a,b) => b.name.localeCompare(a.name)); break;
      case 'price-asc':  list.sort((a,b) => numericPrice(a) - numericPrice(b)); break;
      case 'price-desc': list.sort((a,b) => numericPrice(b) - numericPrice(a)); break;
    }
    return list;
  }

  function render() {
    const list = getFiltered();
    $grid.innerHTML = list.map(p => `
      <article class="card product-card reveal">
        <img class="card__img" src="${p.image}" alt="${p.name}" loading="lazy" width="600" height="450" />
        <div class="card__body">
          <span class="cat-tag">${p.category}</span>
          <h3 class="card__title">${p.name}</h3>
          <p class="card__desc">${p.desc}</p>
          <div class="card__price price-tag">${p.price}</div>
          <div class="card__actions">
            <button class="btn btn-primary btn-sm" data-buy="${p.name}">Buy Now</button>
          </div>
        </div>
      </article>
    `).join('');

    $count.textContent = `Showing ${list.length} of ${PRODUCTS.length} products`;
    $empty.hidden = list.length !== 0;

    // Re-run reveal for newly added cards
    $grid.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }

  function bindControls() {
    $search.addEventListener('input', () => {
      state.query = $search.value.trim();
      render();
    });
    $cat.addEventListener('change', () => {
      state.category = $cat.value;
      render();
    });
    $sort.addEventListener('change', () => {
      state.sort = $sort.value;
      render();
    });
  }

  function bindBuy() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-buy]');
      if (!btn) return;
      const name = btn.getAttribute('data-buy');
      window.KS.openWA(`Assalam-o-Alaikum! I am interested in purchasing ${name} from Khalid and Sons. Please share further details.`);
    });
  }

  function applyUrlCategory() {
    const params = new URLSearchParams(location.search);
    const cat = params.get('cat');
    if (cat) {
      const match = Array.from($cat.options).find(o => o.value === cat);
      if (match) {
        $cat.value = cat;
        state.category = cat;
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyUrlCategory();
    bindControls();
    bindBuy();
    render();

    // WhatsApp data attributes
    document.addEventListener('click', (e) => {
      const wa = e.target.closest('[data-wa]');
      if (wa) { e.preventDefault(); window.KS.openWA(wa.getAttribute('data-wa')); }
    });
  });
})();