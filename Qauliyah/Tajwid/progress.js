// Tambahan: progres tersimpan di perangkat ini saja, dan mode offline.
(()=>{
const KEY="al-muddakir-tajwid-v1";
try{const s=JSON.parse(localStorage.getItem(KEY));
 if(s){score=+s.score||0;$("score").textContent=score;
  const rest=s.deck.map(x=>ALL.find(c=>c.x===x)).filter(Boolean);
  if(rest.length){deck=rest;n=s.n;ok=s.ok;ask()}}}catch(e){}
document.addEventListener("click",()=>{try{
 const rest=deck.map(c=>c.x);if(first)rest.push(cur.x);
 localStorage.setItem(KEY,JSON.stringify({score,n,ok,deck:rest}))}catch(e){}});
const b=el("button","Hapus progres");
b.onclick=e=>{e.stopPropagation();try{localStorage.removeItem(KEY)}catch(x){}location.reload()};
document.body.append(b);
if("serviceWorker" in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("sw.js").catch(()=>{});
})();
