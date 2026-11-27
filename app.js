const products = [
 {id:'pc-white',name:'White Paper Cups',category:'Paper Cups',desc:'Everyday disposable paper cups in multiple capacities.',shape:'cups',detail:'A versatile paper cup option for everyday takeaway and food-service use. Ask the team to confirm available sizes, paper specification and order quantities.'},
 {id:'pc-kraft',name:'Kraft Paper Cups',category:'Paper Cups',desc:'Natural kraft-look cups for takeaway service.',shape:'kraft',detail:'Kraft-look paper cups for cafés and takeaway service. Final sizes, construction and print options are confirmed on enquiry.'},
 {id:'coffee-single',name:'Single Wall Coffee Cups',category:'Coffee Cups',desc:'Hot beverage cups. Sizes to be confirmed.',shape:'coffee',detail:'A single-wall style cup for hot beverages. Ask about available sizes, compatible lids and custom printing.'},
 {id:'coffee-double',name:'Double Wall Coffee Cups',category:'Coffee Cups',desc:'Insulated-style cup range for hot drinks.',shape:'coffee',detail:'A double-wall style coffee cup option. Construction, sizes and availability should be confirmed with the team.'},
 {id:'cold-clear',name:'Cold Drink Cups',category:'Cold Drink Cups',desc:'Cold beverage cup options; material to be confirmed.',shape:'cold',detail:'Cold drink cup options for beverage service. Material, capacity, lid fit and availability are confirmed on request.'},
 {id:'bowl-kraft',name:'Kraft Paper Bowls',category:'Paper Bowls',desc:'Takeaway bowls for food service.',shape:'bowl',detail:'Kraft-look bowls for takeaway food service. Ask the team to confirm sizes, lining and suitable lid options.'},
 {id:'food-box',name:'Takeaway Food Boxes',category:'Food Packaging',desc:'Food packaging box styles and sizes to be confirmed.',shape:'box',detail:'Takeaway packaging box options. Available formats, dimensions and material details are confirmed when you request a quote.'},
 {id:'paper-bag',name:'Kraft Paper Bags',category:'Paper Bags',desc:'Paper carry bags for cafés and retail.',shape:'bag',detail:'Paper carry bags for retail, cafés and takeaway orders. Ask about dimensions, handle styles and custom branding.'},
 {id:'cup-lid',name:'Cup Lids & Accessories',category:'Accessories',desc:'Compatible lids and accessories; fit to be confirmed.',shape:'lids',detail:'Lids and related accessories. Compatibility must be checked against the selected cup size before ordering.'}
];
let basket=(()=>{try{return JSON.parse(localStorage.getItem('sheikhBasket')||'[]')}catch{return []}})();
const $=s=>document.querySelector(s);
function productImageClass(p){return 'pos-'+p.shape}
function renderProducts(){
 let list=[...products],cat=$('#categoryFilter').value,q=$('#searchInput').value.trim().toLowerCase();
 if(cat!=='All')list=list.filter(p=>p.category===cat);
 if(q)list=list.filter(p=>(p.name+' '+p.category+' '+p.desc+' '+p.detail).toLowerCase().includes(q));
 if($('#sortFilter').value==='az')list.sort((a,b)=>a.name.localeCompare(b.name));
 $('#productGrid').innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-visual"><div class="product-photo ${productImageClass(p)}" role="img" aria-label="${p.name} product photograph"></div></div><div class="product-info"><span class="tag">${p.category}</span><h3>${p.name}</h3><p>${p.desc}</p><button class="detail-btn" data-detail="${p.id}">View product details →</button><div class="product-bottom"><span class="quote-label">Price on request</span><button class="add-btn" data-add="${p.id}">+ Add to basket</button></div></div></article>`).join(''):'<p>No matching products found.</p>';
 document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>addToBasket(b.dataset.add));
 document.querySelectorAll('[data-detail]').forEach(b=>b.onclick=()=>showProduct(b.dataset.detail));
}
function showProduct(id){const p=products.find(x=>x.id===id);if(!p)return;$('#productDetail').innerHTML=`<div class="detail-layout"><div class="detail-image" style="background-position:${({cups:'0 0',kraft:'50% 0',coffee:'100% 0',cold:'0 50%',bowl:'50% 50%',box:'100% 50%',bag:'0 100%',lids:'50% 100%'})[p.shape]}"></div><div class="detail-copy"><span class="tag">${p.category}</span><h2 id="detailTitle">${p.name}</h2><p>${p.detail}</p><p><b>Price:</b> On request<br><b>Specifications:</b> Confirmed by enquiry</p><button class="btn primary" id="detailAdd">Add to quote basket</button></div></div>`;$('#detailAdd').onclick=()=>{addToBasket(id);closeProduct()};$('#productModalBackdrop').classList.add('open')}
function closeProduct(){$('#productModalBackdrop').classList.remove('open')}
function save(){localStorage.setItem('sheikhBasket',JSON.stringify(basket));$('#cartCount').textContent=basket.reduce((n,x)=>n+x.qty,0);renderBasket()}
function addToBasket(id){let item=basket.find(x=>x.id===id);if(item)item.qty++;else basket.push({id,qty:1});save();openDrawer()}
function renderBasket(){let root=$('#cartItems');root.innerHTML=basket.length?basket.map(x=>{let p=products.find(y=>y.id===x.id);if(!p)return '';return `<div class="cart-row"><span><b>${p.name}</b><br>Quantity: ${x.qty}</span><span class="cart-qty"><button data-minus="${x.id}" aria-label="Decrease quantity">−</button><button data-plus="${x.id}" aria-label="Increase quantity">+</button><button data-remove="${x.id}">Remove</button></span></div>`}).join(''):'<p class="empty">Your basket is empty.</p>';root.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{basket=basket.filter(x=>x.id!==b.dataset.remove);save()});root.querySelectorAll('[data-plus]').forEach(b=>b.onclick=()=>{let x=basket.find(x=>x.id===b.dataset.plus);if(x)x.qty++;save()});root.querySelectorAll('[data-minus]').forEach(b=>b.onclick=()=>{let x=basket.find(x=>x.id===b.dataset.minus);if(x)x.qty--;basket=basket.filter(x=>x.qty>0);save()})}
function openDrawer(){$('#cartDrawer').classList.add('open');$('#drawerBackdrop').classList.add('open')}
function closeDrawer(){$('#cartDrawer').classList.remove('open');$('#drawerBackdrop').classList.remove('open')}
function sendWhatsApp(message){let n=(window.SHEIKH_CONFIG?.whatsappNumber||'').replace(/\D/g,'');if(n.length<10||n.length>15){alert('Temporary WhatsApp placeholder: 1234567. This is not a working WhatsApp number. The real business number must be added before launch.');return}window.open(`https://wa.me/${n}?text=${encodeURIComponent(message)}`,'_blank','noopener')}
$('#searchForm').addEventListener('submit',e=>{e.preventDefault();$('#products').scrollIntoView();renderProducts()});
$('#searchInput').addEventListener('input',renderProducts);$('#categoryFilter').addEventListener('change',renderProducts);$('#sortFilter').addEventListener('change',renderProducts);
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{$('#categoryFilter').value=b.dataset.filter;$('#products').scrollIntoView();renderProducts()});
$('#cartOpen').onclick=openDrawer;$('#cartClose').onclick=closeDrawer;$('#drawerBackdrop').onclick=closeDrawer;$('#detailClose').onclick=closeProduct;$('#productModalBackdrop').onclick=e=>{if(e.target.id==='productModalBackdrop')closeProduct()};
$('#sendBasket').onclick=()=>{if(!basket.length){alert('Your basket is empty.');return}let lines=basket.map(x=>{let p=products.find(y=>y.id===x.id);return `${p.name} — Qty: ${x.qty}`}).join('\n');sendWhatsApp(`Sheikh Paper & Packaging — Quote Request\n\n${lines}\n\nPlease confirm prices, specifications and availability.`)};
function handleForm(form,type){form.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(form);let msg=`Sheikh Paper & Packaging — ${type}\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nProduct: ${d.get('product')||d.get('interest')}\nQuantity: ${d.get('quantity')||'Not specified'}\nDetails: ${d.get('details')||'Not specified'}\nCity: ${window.SHEIKH_CONFIG?.businessCity||'Gujranwala'}`;sendWhatsApp(msg)})}
handleForm($('#quoteForm'),'Enquiry');handleForm($('#bulkForm'),'Bulk Order Enquiry');
$('#year').textContent=new Date().getFullYear();$('#mobileMenu').onclick=()=>$('#navInner').classList.toggle('menu-open');
const translations={ur:{'Home':'ہوم','Products':'مصنوعات','Categories':'کیٹیگریز','Custom Printing':'کسٹم پرنٹنگ','Bulk Orders':'بلک آرڈرز','About':'تعارف','Contact':'رابطہ','Basket':'باسکٹ','Explore products':'مصنوعات دیکھیں','Request a quote':'قیمت معلوم کریں','Shop by category':'کیٹیگری کے لحاظ سے دیکھیں','Packaging essentials':'پیکیجنگ مصنوعات','Frequently asked questions':'اکثر پوچھے گئے سوالات','Bulk order enquiry':'بلک آرڈر کی درخواست','Tell us what':'ہمیں بتائیں','Make every serve':'ہر پیشکش کو نمایاں بنائیں'}};
let language='en';$('#langToggle').onclick=()=>{language=language==='en'?'ur':'en';document.documentElement.lang=language;document.documentElement.dir=language==='ur'?'rtl':'ltr';$('#langToggle').textContent=language==='ur'?'English':'اردو';document.querySelectorAll('.nav-inner a').forEach(a=>{let v=a.textContent.trim();if(language==='ur'&&translations.ur[v])a.textContent=translations.ur[v];else if(language==='en'){a.textContent=Object.keys(translations.ur).find(k=>translations.ur[k]===v)||v}});document.querySelectorAll('.cart-open').forEach(b=>{if(language==='ur')b.childNodes[0].textContent='باسکٹ ';else b.childNodes[0].textContent='Basket '});};
renderProducts();save();

/* Accessible auto-rotating hero slides */
(()=>{
 const slides=[...document.querySelectorAll('.hero-slide')],dots=[...document.querySelectorAll('[data-slide]')];
 if(!slides.length)return;
 let current=0,timer;
 const show=(n)=>{current=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('is-active',i===current));dots.forEach((d,i)=>d.classList.toggle('is-active',i===current));};
 const start=()=>{clearInterval(timer);timer=setInterval(()=>show(current+1),5000);};
 dots.forEach(d=>d.addEventListener('click',()=>{show(Number(d.dataset.slide));start()}));
 document.querySelector('#slidePrev')?.addEventListener('click',()=>{show(current-1);start()});
 document.querySelector('#slideNext')?.addEventListener('click',()=>{show(current+1);start()});
 start();
})();
