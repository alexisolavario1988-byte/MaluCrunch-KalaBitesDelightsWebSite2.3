const products=[
{id:'malu',name:'MaluCrunch Churros',desc:'Crispy malunggay churros with a savory-sweet twist.',price:85,category:'churros',image:'images/malunggay-churros.jpg',label:'Malunggay'},
{id:'kala',name:'KalaBites Delights',desc:'Little kalabasa pastillas, shaped with love.',price:65,category:'dessert',image:'images/kalabasa-pastillas.jpg',label:'Kalabasa'},
{id:'buko',name:'Buko Pandan Jelly',desc:'Cool, creamy pandan jelly with buko goodness.',price:75,category:'dessert',image:'images/buko-pandan.jpg',label:'Buko Pandan'},
{id:'coffee',name:'Coffee Jelly',desc:'Creamy coffee jelly for a sweet little boost.',price:80,category:'beverage',image:'images/coffee-jelly.jpg',label:'Coffee'}
];
const beverages=[products[3],{id:'tea',name:'Iced Tea',desc:'A refreshing chilled tea to pair with your treats.',price:45,category:'beverage',image:'images/buko-pandan.jpg',label:'Refreshing'}];
let cart={},filter='all';
const $=s=>document.querySelector(s);
const peso=n=>'₱'+n.toLocaleString('en-PH');
function card(p){return `<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="category">${p.label}</span></div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">${peso(p.price)}</span><button class="add" aria-label="Add ${p.name} to cart" data-add="${p.id}">+</button></div></div></article>`}
function renderProducts(){let q=$('#search').value.toLowerCase();let list=products.filter(p=>(filter==='all'||p.category===filter)&&(`${p.name} ${p.desc} ${p.label}`).toLowerCase().includes(q));$('#productGrid').innerHTML=list.map(card).join('');$('#empty').hidden=!!list.length}
function renderBeverages(){let q=$('#search').value.toLowerCase();$('#beverageGrid').innerHTML=beverages.filter(p=>(`${p.name} ${p.desc}`).toLowerCase().includes(q)).map(card).join('')}
function add(id){let p=[...products,...beverages].find(x=>x.id===id);if(!p)return;cart[id]=(cart[id]||0)+1;renderCart();toast(`${p.name} added to cart`)}
function change(id,n){cart[id]=(cart[id]||0)+n;if(cart[id]<=0)delete cart[id];renderCart()}
function renderCart(){let entries=Object.entries(cart);let count=entries.reduce((a,[,n])=>a+n,0),sum=entries.reduce((a,[id,n])=>a+([...products,...beverages].find(p=>p.id===id).price*n),0);$('#cartCount').textContent=count;$('#drawerCount').textContent=`(${count})`,$('#subtotal').textContent=peso(sum),$('#checkoutTotal').textContent=peso(sum);$('#cartItems').innerHTML=entries.length?entries.map(([id,n])=>{let p=[...products,...beverages].find(x=>x.id===id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><b>${p.name}</b><small>${peso(p.price)} each</small><div class="qty"><button data-change="${id}" data-n="-1">−</button><span>${n}</span><button data-change="${id}" data-n="1">+</button></div></div><b>${peso(p.price*n)}</b></div>`}).join(''):'<p style="text-align:center;color:#777;margin-top:45px">Your cart is empty.<br>Pick a treat to get started!</p>';$('#checkoutBtn').disabled=!count}
function openCart(){$('#cartDrawer').classList.add('open');$('#overlay').classList.add('show')}
function closeCart(){$('#cartDrawer').classList.remove('open');$('#overlay').classList.remove('show')}
let toastTimer;function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2200)}
document.addEventListener('click',e=>{let a=e.target.closest('[data-add]');if(a)add(a.dataset.add);let c=e.target.closest('[data-change]');if(c)change(c.dataset.change,+c.dataset.n);let chip=e.target.closest('[data-filter]');if(chip){filter=chip.dataset.filter;document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('selected',x===chip));renderProducts()}});
$('#search').addEventListener('input',()=>{renderProducts();renderBeverages()});
$('#openCart').onclick=openCart;$('#closeCart').onclick=closeCart;$('#overlay').onclick=closeCart;
$('#checkoutBtn').onclick=()=>{if(Object.keys(cart).length){closeCart();$('#checkoutModal').classList.add('show')}};
$('#closeCheckout').onclick=()=>$('#checkoutModal').classList.remove('show');
$('#checkoutModal').addEventListener('click',e=>{if(e.target===$('#checkoutModal'))$('#checkoutModal').classList.remove('show')});
$('#checkoutForm').addEventListener('submit',e=>{e.preventDefault();cart={};renderCart();$('#checkoutModal').classList.remove('show');e.target.reset();toast('Demo order placed! Thank you 🎉')});
$('#menuBtn').onclick=()=>$('#nav').classList.toggle('open');
$('#nav').addEventListener('click',e=>{if(e.target.tagName==='A')$('#nav').classList.remove('open')});
renderProducts();renderBeverages();renderCart();