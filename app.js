const products = [
 {id:'pc-white',name:'White Paper Cups',category:'Paper Cups',desc:'Everyday disposable paper cups in multiple capacities.',shape:'cups'},
 {id:'pc-kraft',name:'Kraft Paper Cups',category:'Paper Cups',desc:'Natural kraft-look cups for takeaway service.',shape:'kraft'},
 {id:'coffee-single',name:'Single Wall Coffee Cups',category:'Coffee Cups',desc:'Hot beverage cups. Sizes to be confirmed.',shape:'kraft'},
 {id:'coffee-double',name:'Double Wall Coffee Cups',category:'Coffee Cups',desc:'Insulated-style cup range for hot drinks.',shape:'kraft'},
 {id:'cold-clear',name:'Cold Drink Cups',category:'Cold Drink Cups',desc:'Cold beverage cup options; material to be confirmed.',shape:'cups'},
 {id:'bowl-kraft',name:'Kraft Paper Bowls',category:'Paper Bowls',desc:'Takeaway bowls for food service.',shape:'bowl'},
 {id:'food-box',name:'Takeaway Food Boxes',category:'Food Packaging',desc:'Food packaging box styles and sizes to be confirmed.',shape:'box'},
 {id:'paper-bag',name:'Kraft Paper Bags',category:'Paper Bags',desc:'Paper carry bags for cafés and retail.',shape:'bag'},
 {id:'cup-lid',name:'Cup Lids & Accessories',category:'Accessories',desc:'Compatible lids and accessories; fit to be confirmed.',shape:'cups'}
];

const productImages = {
  'pc-white': 'https://images.unsplash.com/photo-1761301356020-9444536867b1?auto=format&fit=crop&w=900&q=82',
  'pc-kraft': 'https://images.unsplash.com/photo-1648587456176-4969b0124b12?auto=format&fit=crop&w=900&q=82',
  'coffee-single': 'https://images.unsplash.com/photo-1598908314732-07113901949e?auto=format&fit=crop&w=900&q=82',
  'coffee-double': 'https://images.unsplash.com/photo-1648587456176-4969b0124b12?auto=format&fit=crop&w=900&q=82',
  'cold-clear': 'https://images.unsplash.com/photo-1771405317950-04de06a70166?auto=format&fit=crop&w=900&q=82',
  'bowl-kraft': 'https://images.unsplash.com/photo-1575833947349-69324d765146?auto=format&fit=crop&w=900&q=82',
  'food-box': 'https://images.unsplash.com/photo-1648587456176-4969b0124b12?auto=format&fit=crop&w=900&q=82',
  'paper-bag': 'https://images.unsplash.com/photo-1761793126810-58e0cd971057?auto=format&fit=crop&w=900&q=82',
  'cup-lid': 'https://images.unsplash.com/photo-1598908314732-07113901949e?auto=format&fit=crop&w=900&q=82'
};
let basket = JSON.parse(localStorage.getItem('sheikhBasket')||'[]');
const $=s=>document.querySelector(s);
function renderProducts(){let list=[...products],cat=$('#categoryFilter').value,q=$('#searchInput').value.trim().toLowerCase();if(cat!=='All')list=list.filter(p=>p.category===cat);if(q)list=list.filter(p=>(p.name+' '+p.category+' '+p.desc).toLowerCase().includes(q));if($('#sortFilter').value==='az')list.sort((a,b)=>a.name.localeCompare(b.name));$('#productGrid').innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-visual"><img class="product-photo" src="${productImages[p.id]}" alt="${p.name}" loading="lazy" decoding="async"></div><div class="product-info"><span class="tag">${p.category}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="quote-label">Price on request</span><button class="add-btn" data-add="${p.id}">+ Add to basket</button></div></div></article>`).join(''):'<p>No matching products found.</p>';document.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',()=>addToBasket(b.dataset.add)));}
function save(){localStorage.setItem('sheikhBasket',JSON.stringify(basket));$('#cartCount').textContent=basket.reduce((n,x)=>n+x.qty,0);renderBasket()}
function addToBasket(id){let item=basket.find(x=>x.id===id);if(item)item.qty++;else basket.push({id,qty:1});save();openDrawer()}
function renderBasket(){let root=$('#cartItems');root.innerHTML=basket.length?basket.map(x=>{let p=products.find(y=>y.id===x.id);return `<div class="cart-row"><span><b>${p.name}</b><br>Quantity: ${x.qty}</span><span><button data-remove="${x.id}">Remove</button></span></div>`}).join(''):'<p class="empty">Your basket is empty.</p>';root.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{basket=basket.filter(x=>x.id!==b.dataset.remove);save()})}
function openDrawer(){$('#cartDrawer').classList.add('open');$('#drawerBackdrop').classList.add('open')};function closeDrawer(){$('#cartDrawer').classList.remove('open');$('#drawerBackdrop').classList.remove('open')}
function sendWhatsApp(message){let n=(window.SHEIKH_CONFIG?.whatsappNumber||'').replace(/\D/g,'');if(n.length<10||n.length>15){alert('Temporary WhatsApp placeholder: 1234567. This is not a working WhatsApp number. The real business number must be added before launch.');return}window.open(`https://wa.me/${n}?text=${encodeURIComponent(message)}`,'_blank','noopener')}
$('#searchForm').addEventListener('submit',e=>{e.preventDefault();$('#products').scrollIntoView();renderProducts()});$('#searchInput').addEventListener('input',renderProducts);$('#categoryFilter').addEventListener('change',renderProducts);$('#sortFilter').addEventListener('change',renderProducts);document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{$('#categoryFilter').value=b.dataset.filter;$('#products').scrollIntoView();renderProducts()});$('#cartOpen').onclick=openDrawer;$('#cartClose').onclick=closeDrawer;$('#drawerBackdrop').onclick=closeDrawer;$('#sendBasket').onclick=()=>{if(!basket.length){alert('Your basket is empty.');return}let lines=basket.map(x=>{let p=products.find(y=>y.id===x.id);return `${p.name} — Qty: ${x.qty}`}).join('\n');sendWhatsApp(`Sheikh Paper & Packaging — Quote Request\n\n${lines}\n\nPlease confirm prices, specifications and availability.`)};
$('#quoteForm').addEventListener('submit',e=>{e.preventDefault();let d=new FormData(e.currentTarget);let msg=`Sheikh Paper & Packaging — Enquiry\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nInterest: ${d.get('interest')}\nDetails: ${d.get('details')||'Not specified'}\nCity: ${window.SHEIKH_CONFIG?.businessCity||'Gujranwala'}`;sendWhatsApp(msg)});$('#year').textContent=new Date().getFullYear();renderProducts();save();