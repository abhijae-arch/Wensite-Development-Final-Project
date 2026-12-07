const S={wa:'918299334058',open:9,close:23,min:100};
const P=`Toned Milk 500 ml|Dairy|28|🥛
Fresh Curd 400 g|Dairy|40|🥣
Paneer 200 g|Dairy|90|🧀
Butter 100 g|Dairy|58|🧈
Eggs (6)|Dairy|54|🥚
Bread 400 g|Bakery|45|🍞
Atta 5 kg|Staples|260|🌾
Rice 1 kg|Staples|70|🍚
Toor Dal 1 kg|Staples|150|🫘
Sugar 1 kg|Staples|48|🍬
Salt 1 kg|Staples|28|🧂
Mustard Oil 1 L|Staples|165|🛢️
Tea 250 g|Staples|120|🍵
Potato Chips|Snacks|20|🥔
Biscuits 100 g|Snacks|20|🍪
Namkeen 200 g|Snacks|50|🥜
Instant Noodles|Snacks|14|🍜
Chocolate Bar|Snacks|40|🍫
Cold Drink 750 ml|Drinks|40|🥤
Fruit Juice 1 L|Drinks|110|🧃
Water 1 L|Drinks|20|💧
Potato 1 kg|Fruits & Veg|30|🥔
Onion 1 kg|Fruits & Veg|40|🧅
Tomato 500 g|Fruits & Veg|25|🍅
Banana (6)|Fruits & Veg|40|🍌
Apple 1 kg|Fruits & Veg|160|🍎
Detergent 500 g|Household|55|🧼
Dishwash 250 ml|Household|50|🧽
Toothpaste 100 g|Personal Care|60|🪥
Soap (3 pack)|Personal Care|105|🧴`.split('\n').map((l,i)=>{const[n,c,p,e]=l.split('|');return{id:i,n,c,p:+p,e}});
const C={GREEN10:{t:'pct',v:10,min:300},FIRST20:{t:'flat',v:20,min:150}};
const $=s=>document.querySelector(s),inr=n=>'₹'+n;
let cart={},coupon='';
try{cart=JSON.parse(localStorage.getItem('gg_cart')||'{}');document.documentElement.dataset.theme=localStorage.getItem('gg_theme')||'light'}catch(e){}
const save=()=>{try{localStorage.setItem('gg_cart',JSON.stringify(cart))}catch(e){}};
const ctl=id=>{const q=cart[id]||0;return q?`<button aria-label="Remove one" data-d="-1">−</button><b>${q}</b><button aria-label="Add one" data-d="1">+</button>`:`<button class="add" data-d="1">Add</button>`};
const slug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const card=p=>`<article class="card"><div class="em"><img src="assets/products/${slug(p.n)}.jpg" alt="${p.n}" loading="lazy" onerror="this.replaceWith('${p.e}')"></div><h3>${p.n}</h3><p class="mut">${p.c}</p><div class="row"><b>${inr(p.p)}</b><span class="ctl" data-id="${p.id}">${ctl(p.id)}</span></div></article>`;
function totals(){let sub=0,n=0;for(const id in cart){sub+=P[id].p*cart[id];n+=cart[id]}const c=C[coupon];let off=0;if(c&&sub>=c.min)off=c.t==='pct'?Math.round(sub*c.v/100):c.v;return{sub,n,off,total:sub-off}}
function refresh(){
  const t=totals();$('#cnt').textContent=t.n;
  $('#items').innerHTML=Object.keys(cart).map(id=>`<li class="line"><span>${P[id].e} ${P[id].n}</span><span class="ctl" data-id="${id}">${ctl(id)}</span><b>${inr(P[id].p*cart[id])}</b></li>`).join('')||'<li class="mut">Your cart is empty. Add items from the shop.</li>';
  document.querySelectorAll('main .ctl').forEach(e=>e.innerHTML=ctl(e.dataset.id));
  $('#sum').innerHTML=`<p><span>Subtotal</span><span>${inr(t.sub)}</span></p>${t.off?`<p><span>Coupon ${coupon}</span><span>-${inr(t.off)}</span></p>`:''}<p><span>Delivery</span><span class="free">Free</span></p><p><b>Total</b><b>${inr(t.total)}</b></p>`;
  const short=S.min-t.sub;$('#minmsg').textContent=t.n&&short>0?`Add ${inr(short)} more to reach the ${inr(S.min)} minimum order.`:'';
  $('#order').disabled=!t.n||short>0;
}
const change=(id,d)=>{cart[id]=Math.max(0,(cart[id]||0)+d);if(!cart[id])delete cart[id];save();refresh()};
const page=document.body.dataset.page,h=new Date().getHours(),isOpen=h>=S.open&&h<S.close;
$('#pill').textContent=isOpen?'Open now, delivery in about 5 min':'Closed, opens at 9 AM';
document.body.insertAdjacentHTML('beforeend',`<div id="back"></div><aside id="drawer" aria-label="Your cart"><div class="row"><h2>Your cart</h2><button class="chip" id="close">Close</button></div>
<ul id="items"></ul>
<div class="coupon"><input id="cin" placeholder="Coupon code" aria-label="Coupon code"><button class="btn alt" id="capply" type="button">Apply</button></div><p class="mut" id="cmsg"></p>
<div class="sum" id="sum"></div><p id="minmsg" class="mut"></p>
<form id="f" class="stack"><input name="name" placeholder="Your name" required><select name="block" required><option value="">Select your block</option><option>Block A</option><option>Block B</option><option>Block C</option><option>Block D</option></select><input name="flat" placeholder="Flat number" required>
<label><input type="radio" name="pay" value="Cash on delivery" checked> Cash on delivery</label><label><input type="radio" name="pay" value="Online payment"> Online payment</label>
<button class="btn" id="order" type="submit">Send order on WhatsApp</button></form>
<div id="eta" role="status"></div></aside>`);
const toggle=o=>{$('#drawer').classList.toggle('open',o);$('#back').classList.toggle('open',o)};
$('#cartBtn').onclick=()=>toggle(true);$('#close').onclick=$('#back').onclick=()=>toggle(false);
$('#theme').onclick=()=>{const d=document.documentElement,v=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=v;try{localStorage.setItem('gg_theme',v)}catch(e){}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b)change(b.closest('[data-id]').dataset.id,+b.dataset.d)});
$('#capply').onclick=()=>{const v=$('#cin').value.trim().toUpperCase(),c=C[v];if(!c){coupon='';$('#cmsg').textContent='That code is not valid.'}else{coupon=v;$('#cmsg').textContent=`${v} applies on orders of ${inr(c.min)} or more.`}refresh()};
$('#f').onsubmit=e=>{e.preventDefault();const t=totals(),f=new FormData(e.target);
  const lines=Object.keys(cart).map(id=>`- ${P[id].n} x ${cart[id]} = ${inr(P[id].p*cart[id])}`).join('\n');
  const msg=`New order for Green Grocery\n${lines}\nSubtotal: ${inr(t.sub)}${t.off?`\nCoupon ${coupon}: -${inr(t.off)}`:''}\nDelivery: Free\nTotal: ${inr(t.total)}\n\nName: ${f.get('name')}\n${f.get('block')}, Flat ${f.get('flat')}\nPayment: ${f.get('pay')}`;
  window.open(`https://wa.me/${S.wa}?text=${encodeURIComponent(msg)}`,'_blank');
  cart={};save();refresh();let s=300;const el=$('#eta');el.style.display='block';
  const tick=()=>{el.textContent=s>0?`Order sent. Estimated arrival in ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`:'Your order should be at your door.';if(s-->0)setTimeout(tick,1000)};tick()};
if($('#quick'))$('#quick').innerHTML=[0,1,4,5,21,22].map(i=>card(P[i])).join('');
if($('#grid')){let cat='All',q='';const cats=['All',...new Set(P.map(p=>p.c))];
  $('#chips').innerHTML=cats.map(c=>`<button class="chip ${c==='All'?'on':''}">${c}</button>`).join('');
  const draw=()=>{const r=P.filter(p=>(cat==='All'||p.c===cat)&&p.n.toLowerCase().includes(q));$('#grid').innerHTML=r.map(card).join('')||'<p class="mut">No items found. Try another name or category.</p>'};
  $('#chips').onclick=e=>{if(e.target.matches('.chip')){cat=e.target.textContent;document.querySelectorAll('#chips .chip').forEach(c=>c.classList.toggle('on',c===e.target));draw()}};
  $('#q').oninput=e=>{q=e.target.value.toLowerCase();draw()};draw()}
if($('#msgf'))$('#msgf').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);window.open(`https://wa.me/${S.wa}?text=${encodeURIComponent(`Hi, I am ${f.get('name')}. ${f.get('msg')}`)}`,'_blank')};
refresh();
