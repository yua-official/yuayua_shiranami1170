
(function(){
 const KEY='ypc_inventory_v1';
 const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}};
 const save=o=>localStorage.setItem(KEY,JSON.stringify(o));
 function productId(card,i){return card.getAttribute('data-product-id')||card.id||('ypc-item-'+i)}
 function setupInventory(){
  const cards=[...document.querySelectorAll('[data-product],.product-card,.product-item,.item-card')];
  cards.forEach((card,i)=>{
   const id=productId(card,i), state=load(), sold=state[id]==='sold';
   if(!card.querySelector('.ypc-online-exclusive')){
    const tag=document.createElement('span');tag.className='ypc-online-exclusive';tag.textContent='ONLINE EXCLUSIVE';card.appendChild(tag);
   }
   let price=card.querySelector('.price,[data-price],.product-price');
   if(price) price.classList.add('ypc-price');
   let stock=card.querySelector('.ypc-stock');
   if(!stock){stock=document.createElement('span');stock.className='ypc-stock';card.appendChild(stock)}
   stock.classList.toggle('is-soldout',sold);stock.textContent=sold?'SOLD OUT':'IN STOCK';
   card.querySelectorAll('button,.buy-button,[data-buy]').forEach(btn=>{
    if(sold){btn.disabled=true;btn.classList.add('ypc-buy-disabled');btn.textContent=btn.textContent.trim()||'SOLD OUT'}
    else if(!btn.dataset.ypcBound){
     btn.dataset.ypcBound='1';
     btn.addEventListener('click',function(){
      const s=load();if(s[id]==='sold'){setupInventory();return}
      const ok=window.confirm('この商品を購入済みにして、在庫を売切れにしますか？（デモ購入）');
      if(!ok)return;s[id]='sold';save(s);setupInventory();
     },true);
    }
   });
  });
 }
 function shell(){
  if(!document.querySelector('.ypc-menu-toggle')){
   const toggle=document.createElement('button');toggle.className='ypc-menu-toggle';toggle.type='button';toggle.setAttribute('aria-label','メニュー');toggle.textContent='☰';
   const drawer=document.createElement('nav');drawer.className='ypc-drawer';drawer.setAttribute('aria-label','サイトメニュー');
   const links=[['HOME','index.html'],['CONTENTS','contents.html'],['OMIKUJI','omikuji.html'],['ACCESS INFO','access.html'],['SITE CREATOR','creator.html'],['TERMS','terms.html']];
   links.forEach(([label,href])=>{const a=document.createElement('a');a.textContent=label;a.href=href;drawer.appendChild(a)});
   const shade=document.createElement('div');shade.className='ypc-drawer-backdrop';
   const close=()=>{drawer.classList.remove('is-open');shade.classList.remove('is-open')};
   toggle.addEventListener('click',()=>{drawer.classList.toggle('is-open');shade.classList.toggle('is-open')});shade.addEventListener('click',close);
   document.body.append(toggle,drawer,shade);
  }
  if(!document.querySelector('.ypc-top')){
   const b=document.createElement('button');b.className='ypc-top';b.type='button';b.setAttribute('aria-label','ページ上部へ');b.textContent='↑';
   b.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));document.body.appendChild(b);
   window.addEventListener('scroll',()=>b.classList.toggle('is-visible',window.scrollY>260),{passive:true});
  }
 }
 function init(){shell();setupInventory()}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
