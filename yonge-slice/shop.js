/* Yonge Slice shared shop logic: menu data, pizza drawings, cart, pricing and orders.
   Used by the menu (index.html), checkout.html and track.html. Everything is stored
   in the browser (localStorage) so the demo works on GitHub Pages with no server. */
(function(){
  /* ---------- pizza drawings (original SVG) ---------- */
  function pie(t){
    var s = '<circle cx="100" cy="100" r="92" fill="var(--crust)"/><circle cx="100" cy="100" r="80" fill="var(--sauce)"/>';
    if (t.cheese!==false) s += '<circle cx="100" cy="100" r="74" fill="var(--cheese)"/>';
    s += toppings(t);
    return s;
  }
  function toppings(t){
    var s = '', seed = t.seed||1; function rnd(){ seed = (seed*9301+49297)%233280; return seed/233280; }
    (t.tops||[]).forEach(function(top){
      for (var i=0;i<top.n;i++){
        var a = rnd()*Math.PI*2, r = 12 + rnd()*54, x = 100+Math.cos(a)*r, y = 100+Math.sin(a)*r, X=x.toFixed(1), Y=y.toFixed(1);
        if (top.k==='pep') s += '<g class="tp"><circle cx="'+X+'" cy="'+Y+'" r="9" fill="#B3261E"/><circle cx="'+(x-2).toFixed(1)+'" cy="'+(y-2).toFixed(1)+'" r="2.5" fill="#D9553F"/></g>';
        if (top.k==='basil') s += '<ellipse class="tp" cx="'+X+'" cy="'+Y+'" rx="8" ry="4.5" fill="#2F7D32" transform="rotate('+(rnd()*180).toFixed(0)+' '+X+' '+Y+')"/>';
        if (top.k==='mush') s += '<g class="tp"><path d="M'+(x-7).toFixed(1)+' '+Y+'a7 6 0 0 1 14 0z" fill="#C9B79C"/><rect x="'+(x-2).toFixed(1)+'" y="'+Y+'" width="4" height="6" rx="1" fill="#B39E80"/></g>';
        if (top.k==='olive') s += '<circle class="tp" cx="'+X+'" cy="'+Y+'" r="5" fill="none" stroke="#2B2B2B" stroke-width="3"/>';
        if (top.k==='pepper') s += '<path class="tp" d="M'+(x-8).toFixed(1)+' '+Y+'q8 -8 16 0" fill="none" stroke="#3A9D3A" stroke-width="4" stroke-linecap="round"/>';
        if (top.k==='pine') s += '<rect class="tp" x="'+(x-5).toFixed(1)+'" y="'+(y-5).toFixed(1)+'" width="10" height="10" rx="2" fill="#F5D44B" transform="rotate(20 '+X+' '+Y+')"/>';
        if (top.k==='ham') s += '<rect class="tp" x="'+(x-6).toFixed(1)+'" y="'+(y-6).toFixed(1)+'" width="12" height="12" rx="3" fill="#E58C8C"/>';
        if (top.k==='onion') s += '<path class="tp" d="M'+(x-7).toFixed(1)+' '+Y+'a7 7 0 0 1 14 0" fill="none" stroke="#B57AB8" stroke-width="3"/>';
      }
    });
    return s;
  }
  function side(k){
    if (k==='knots') return '<circle cx="70" cy="110" r="30" fill="var(--crust)"/><circle cx="130" cy="110" r="30" fill="var(--crust)"/><circle cx="100" cy="70" r="30" fill="var(--crust)"/><path d="M55 105q15-15 30 0M115 105q15-15 30 0M85 65q15-15 30 0" stroke="#FFF3D6" stroke-width="5" fill="none" stroke-linecap="round"/>';
    if (k==='wings') return '<ellipse cx="80" cy="95" rx="34" ry="22" fill="#C2561B" transform="rotate(-20 80 95)"/><ellipse cx="125" cy="115" rx="34" ry="22" fill="#B8481A" transform="rotate(15 125 115)"/><circle cx="100" cy="150" r="16" fill="#F3EEE4"/>';
    if (k==='salad') return '<circle cx="100" cy="110" r="70" fill="#F3EEE4"/><circle cx="85" cy="100" r="22" fill="#4E9A3B"/><circle cx="120" cy="95" r="20" fill="#68B04F"/><circle cx="105" cy="125" r="20" fill="#3F8A31"/><circle cx="125" cy="125" r="8" fill="#D9442A"/><circle cx="80" cy="128" r="7" fill="#D9442A"/>';
    if (k==='pop') return '<rect x="70" y="40" width="60" height="120" rx="14" fill="#D9442A"/><rect x="70" y="80" width="60" height="30" fill="#FFF3D6"/><rect x="82" y="30" width="36" height="14" rx="4" fill="#9CA3AF"/>';
    if (k==='water') return '<path d="M85 30h30v18l12 16v96a10 10 0 0 1-10 10H83a10 10 0 0 1-10-10V64l12-16z" fill="#BFDBFE"/><rect x="73" y="90" width="54" height="30" fill="#3B82F6"/>';
    if (k==='cookie') return '<circle cx="100" cy="105" r="62" fill="#D59A55"/><circle cx="80" cy="90" r="7" fill="#4A2C17"/><circle cx="115" cy="85" r="6" fill="#4A2C17"/><circle cx="105" cy="120" r="7" fill="#4A2C17"/><circle cx="75" cy="125" r="5" fill="#4A2C17"/><circle cx="130" cy="115" r="5" fill="#4A2C17"/>';
    if (k==='cannoli') return '<rect x="40" y="85" width="120" height="40" rx="20" fill="#E3B26E" transform="rotate(-15 100 105)"/><circle cx="45" cy="117" r="17" fill="#FFF8EC"/><circle cx="155" cy="88" r="17" fill="#FFF8EC"/>';
    return '';
  }
  function artFor(i){ return typeof i.art === 'string' ? side(i.art) : pie(i.art); }

  /* ---------- menu data (example prices, CAD) ---------- */
  var menu = {
    Classics:[
      {id:'deluxe',n:'Deluxe',d:'Pepperoni, sausage, mushrooms, green peppers, onion.',p:19.49,art:{seed:21,tops:[{k:'pep',n:6},{k:'mush',n:5},{k:'pepper',n:5},{k:'onion',n:4}]},tag:'Popular'},
      {id:'meat',n:'Meat Stack',d:'Pepperoni, ham, sausage, beef and bacon.',p:20.99,art:{seed:23,tops:[{k:'pep',n:8},{k:'ham',n:7}]}},
      {id:'works',n:'The Works',d:'Six meats and five veggies on one pie.',p:21.99,art:{seed:25,tops:[{k:'pep',n:6},{k:'ham',n:4},{k:'mush',n:4},{k:'pepper',n:4},{k:'olive',n:4},{k:'onion',n:3}]}},
      {id:'pep2',n:'Double Pepperoni',d:'Two layers of cup-and-char pepperoni.',p:18.99,art:{seed:5,tops:[{k:'pep',n:14}]},tag:'Bestseller'},
      {id:'pepov',n:'Pepperoni Overload',d:'Extra pepperoni, extra cheese, parmesan.',p:19.49,art:{seed:27,tops:[{k:'pep',n:18}]}},
      {id:'canadian',n:'Canadian',d:'Pepperoni, mushrooms and bacon.',p:18.99,art:{seed:29,tops:[{k:'pep',n:7},{k:'mush',n:6}]}},
      {id:'haw',n:'Hawaiian',d:'Smoked ham and pineapple.',p:18.49,art:{seed:11,tops:[{k:'ham',n:8},{k:'pine',n:8}]}},
      {id:'philly',n:'Philly Steak',d:'Shaved steak, onions, green peppers, provolone.',p:20.49,art:{seed:31,tops:[{k:'ham',n:6},{k:'onion',n:6},{k:'pepper',n:5}]}},
      {id:'slice',n:'Cheese Slice',d:'One big slice, ready right now.',p:3.99,size:'Slice',art:{seed:2,tops:[]},tag:'$4'}
    ],
    Chicken:[
      {id:'bbq',n:'BBQ Chicken Bacon',d:'Grilled chicken, bacon, onion, smoky BBQ sauce.',p:19.99,art:{seed:33,tops:[{k:'ham',n:6},{k:'pep',n:4},{k:'onion',n:5}]}},
      {id:'alfredo',n:'Chicken Bacon Alfredo',d:'Creamy alfredo base, chicken, bacon, spinach.',p:20.49,art:{seed:35,tops:[{k:'ham',n:6},{k:'basil',n:6}]}},
      {id:'hhranch',n:'Hot Honey Chicken Ranch',d:'Chicken, bacon, jalapeños, ranch and hot honey.',p:20.49,art:{seed:37,tops:[{k:'ham',n:6},{k:'pepper',n:6}]},tag:'Spicy'},
      {id:'cbranch',n:'Chicken Bacon Ranch',d:'Chicken, bacon, tomato and ranch drizzle.',p:19.99,art:{seed:39,tops:[{k:'ham',n:7},{k:'pep',n:4}]}}
    ],
    Veggie:[
      {id:'roastveg',n:'Roasted Veggie',d:'Roasted red peppers, spinach, onion, feta, tomato.',p:18.99,art:{seed:41,tops:[{k:'pepper',n:6},{k:'basil',n:6},{k:'onion',n:4}]}},
      {id:'six',n:'Six Cheese',d:'Mozzarella, provolone, cheddar, parmesan, feta, asiago.',p:18.99,art:{seed:43,tops:[]}},
      {id:'spinfeta',n:'Spinach and Feta',d:'Spinach, feta, garlic, creamy white base.',p:18.49,art:{seed:45,tops:[{k:'basil',n:12}]}},
      {id:'veg',n:'Veggie',d:'Mushrooms, green peppers, onion, olives, tomato.',p:17.99,art:{seed:9,tops:[{k:'mush',n:6},{k:'pepper',n:6},{k:'onion',n:5},{k:'olive',n:5}]}},
      {id:'marg',n:'Margherita',d:'Tomato, fresh mozzarella, basil, olive oil.',p:16.99,art:{seed:3,tops:[{k:'basil',n:8}]},tag:'Classic'}
    ],
    Sides:[
      {id:'knots',n:'Garlic Knots',d:'Six knots, garlic butter, parmesan.',p:6.49,size:'6 pcs',art:'knots'},
      {id:'wings',n:'Honey Hot Wings',d:'Ten wings with ranch on the side.',p:13.99,size:'10 pcs',art:'wings'},
      {id:'salad',n:'House Salad',d:'Greens, cherry tomato, lemon dressing.',p:7.99,art:'salad'}
    ],
    Drinks:[
      {id:'pop',n:'Can of Pop',d:'Cola, lemon-lime or orange.',p:1.99,size:'355 ml',art:'pop'},
      {id:'water',n:'Sparkling Water',d:'Lightly carbonated, no sugar.',p:2.49,size:'500 ml',art:'water'}
    ],
    Desserts:[
      {id:'cookie',n:'Choc Chunk Cookie',d:'Baked fresh every afternoon.',p:2.99,art:'cookie'},
      {id:'cannoli',n:'Mini Cannoli',d:'Two shells, ricotta and orange zest.',p:5.49,size:'2 pcs',art:'cannoli'}
    ]
  };
  var byId = {}; Object.keys(menu).forEach(function(c){ menu[c].forEach(function(i){ i.cat = c; byId[i.id]=i; }); });
  var SIZES = [{l:'Small',in:10,d:-3},{l:'Medium',in:12,d:0},{l:'Large',in:14,d:3},{l:'X-Large',in:16,d:6}];
  var CRUSTS = ['Hand Tossed','Thin Crust'];
  function isPie(i){ return ['Classics','Chicken','Veggie'].indexOf(i.cat)>-1 && i.id!=='slice'; }
  function sizePrice(i,l){ var z = SIZES.filter(function(x){return x.l===l;})[0]||SIZES[1]; return Math.round((i.p+z.d)*100)/100; }
  /* cart line key: id or id|size|crust */
  function lineOf(k){
    var parts = k.split('|'), i = byId[parts[0]]; if (!i) return null;
    return parts.length>1 ? {id:i.id, item:i, name:i.n, detail:parts[1]+', '+parts[2], size:parts[1], crust:parts[2], price:sizePrice(i,parts[1])}
                          : {id:i.id, item:i, name:i.n, detail:i.size||'', price:i.p};
  }
  function money(v){ return (v<0?'−$':'$') + Math.abs(v).toFixed(2); }
  function r2(v){ return Math.round(v*100)/100; }

  /* ---------- storage ---------- */
  var CART_KEY = 'ys-cart-v2', ORDERS_KEY = 'ys-orders-v1';
  function read(k, d){ try { var v = JSON.parse(localStorage.getItem(k)); return v==null ? d : v; } catch(e){ return d; } }
  function write(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  var cart = {
    load: function(){ return read(CART_KEY, {}) || {}; },
    save: function(c){ write(CART_KEY, c); },
    clear: function(){ write(CART_KEY, {}); }
  };
  var orders = {
    list: function(){ return read(ORDERS_KEY, []) || []; },
    get: function(id){ return orders.list().filter(function(o){ return o.id===id; })[0] || null; },
    put: function(o){ var all = orders.list().filter(function(x){ return x.id!==o.id; }); all.unshift(o); write(ORDERS_KEY, all.slice(0,50)); },
    newId: function(){ return 'YS-' + (1000 + Math.floor(Math.random()*9000)); }
  };

  /* ---------- pricing rules (example values) ---------- */
  var RULES = {
    hst: 0.13,              /* Ontario HST */
    deliveryFee: 3.99,
    freeDeliveryOver: 40,
    deliveryMin: 15,
    /* postal code areas within about 3 km of Yonge and St Clair */
    zone: ['M4T','M4V','M5P','M5R','M4W','M4S','M5N','M4P','M4R','M6C'],
    promos: {
      SLICE10: {label:'10% off your order', kind:'pct', v:.10},
      LATENIGHT: {label:'$5 off orders over $30', kind:'amt', v:5, min:30},
      FREEDELIVERY: {label:'Free delivery', kind:'ship'}
    }
  };
  /* pricing for a checkout: c = {lines:[{qty,price}], mode, promo, tipPct, tipAmt} */
  function quote(c){
    var sub = r2(c.lines.reduce(function(s,l){ return s + l.qty*l.price; }, 0));
    var p = c.promo && RULES.promos[c.promo] ? RULES.promos[c.promo] : null, disc = 0, promoNote = '';
    if (p){
      if (p.kind==='pct') disc = r2(sub*p.v);
      if (p.kind==='amt'){ if (sub >= p.min) disc = p.v; else promoNote = 'Add ' + money(p.min - sub) + ' more to use this code.'; }
    }
    var fee = 0;
    if (c.mode==='delivery'){ fee = (sub >= RULES.freeDeliveryOver || (p && p.kind==='ship')) ? 0 : RULES.deliveryFee; }
    var taxable = Math.max(0, sub - disc) + fee;
    var tax = r2(taxable * RULES.hst);
    var tip = c.tipAmt!=null ? r2(c.tipAmt) : r2(Math.max(0, sub - disc) * (c.tipPct||0));
    return {sub:sub, disc:disc, fee:fee, tax:tax, tip:tip, total:r2(taxable + tax + tip), promo:p, promoNote:promoNote};
  }

  /* ---------- order timeline (minutes from placing the order) ---------- */
  var STAGES = {
    delivery: [
      {k:'placed',  t:0,  l:'Order placed',      s:'The kitchen has your order.'},
      {k:'making',  t:1,  l:'Making your pizza', s:'Stretching dough and adding toppings.'},
      {k:'oven',    t:5,  l:'In the oven',       s:'About eight minutes at 500°F.'},
      {k:'check',   t:13, l:'Quality check',     s:'Cut, checked and boxed.'},
      {k:'out',     t:15, l:'Out for delivery',  s:'Your driver is on the way.'},
      {k:'done',    t:28, l:'Delivered',         s:'Enjoy your pizza!'}
    ],
    pickup: [
      {k:'placed',  t:0,  l:'Order placed',      s:'The kitchen has your order.'},
      {k:'making',  t:1,  l:'Making your pizza', s:'Stretching dough and adding toppings.'},
      {k:'oven',    t:5,  l:'In the oven',       s:'About eight minutes at 500°F.'},
      {k:'check',   t:13, l:'Quality check',     s:'Cut, checked and boxed.'},
      {k:'done',    t:15, l:'Ready for pickup',  s:'Grab it from the counter.'}
    ]
  };

  window.YS = {menu:menu, byId:byId, SIZES:SIZES, CRUSTS:CRUSTS, isPie:isPie, sizePrice:sizePrice,
    pie:pie, toppings:toppings, side:side, artFor:artFor, lineOf:lineOf, money:money, r2:r2,
    cart:cart, orders:orders, RULES:RULES, quote:quote, STAGES:STAGES};
})();
