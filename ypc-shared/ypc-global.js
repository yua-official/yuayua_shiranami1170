/* YPC shared UI and demo inventory */
(()=>{'use strict';
const STOCK_KEY='ypcDemoInventoryV2';
const read=()=>{try{return JSON.parse(localStorage.getItem(STOCK_KEY)||'{}')}catch(e){return{}}};
const write=v=>localStorage.setItem(STOCK_KEY,JSON.stringify(v));
const sold=id=>!!read()[id];
const stockMarkup=id=>`<span class="ypc-stock ${sold(id)?'is-sold':''}" data-ypc-stock="${id}">${sold(id)?'SOLD OUT':'IN STOCK'}</span>`;
const setSold=id=>{const s=read();s[id]=true;write(s);document.querySelectorAll(`[data-ypc-stock="${CSS.escape(id)}"]`).forEach(el=>{el.textContent='SOLD OUT';el.classList.add('is-sold')});document.querySelectorAll(`[data-ypc-buy="${CSS.escape(id)}"]`).forEach(b=>{b.disabled=true;b.classList.add('ypc-sold-button');b.textContent='SOLD OUT'})};
window.YPCInventory={isAvailable:id=>!sold(id),markSold:setSold,render:id=>stockMarkup(id),refresh(){document.querySelectorAll('[data-ypc-stock]').forEach(el=>{const id=el.dataset.ypcStock;el.textContent=sold(id)?'SOLD OUT':'IN STOCK';el.classList.toggle('is-sold',sold(id))});document.querySelectorAll('[data-ypc-buy]').forEach(b=>{if(sold(b.dataset.ypcBuy)){b.disabled=true;b.classList.add('ypc-sold-button');b.textContent='SOLD OUT'}})}};
function init(){if(!document.getElementById('ypcBackTop')){const b=document.createElement('button');b.id='ypcBackTop';b.type='button';b.setAttribute('aria-label','ページの先頭へ戻る');b.textContent='↑';b.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});document.body.appendChild(b);const vis=()=>b.classList.toggle('visible',window.scrollY>350);window.addEventListener('scroll',vis,{passive:true});vis()}
 document.querySelectorAll('.product-card').forEach(card=>{const id=card.querySelector('a[href*="product.html?id="]')?.href;const pid=id?new URL(id).searchParams.get('id'):card.dataset.productId;if(!pid)return;if(!card.querySelector('[data-ypc-stock]')){const price=card.querySelector('.price');(price||card.querySelector('.product-body')||card).insertAdjacentHTML(price?'afterend':'beforeend',stockMarkup(pid)+'<span class="ypc-exclusive">ONLINE EXCLUSIVE</span><span class="ypc-exclusive limited">LIMITED EDITION · 1</span>')}card.querySelectorAll('button').forEach(b=>{b.dataset.ypcBuy=pid;if(sold(pid)){b.disabled=true;b.classList.add('ypc-sold-button');b.textContent='SOLD OUT'}})});
 const detail=document.getElementById('productDetail');if(detail&&!detail.querySelector('[data-ypc-stock]')){const id=new URLSearchParams(location.search).get('id');if(id){const price=detail.querySelector('.price');if(price)price.insertAdjacentHTML('afterend',stockMarkup(id)+'<div><span class="ypc-exclusive">ONLINE EXCLUSIVE</span><span class="ypc-exclusive limited">LIMITED EDITION · 1</span></div>');const btn=document.getElementById('add');if(btn){btn.dataset.ypcBuy=id;if(sold(id)){btn.disabled=true;btn.textContent='SOLD OUT';btn.classList.add('ypc-sold-button')}}}}
 window.YPCInventory.refresh();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
