
requireAuth().then(async()=>{
  if(await getMyRole()!=='admin') return location.href='index.html';
  const s=await db().collection('orders').orderBy('id').limit(100).get();
  list.innerHTML = s.docs.map(d=>{const o=d.data(); const lines=(o.details||[]).map(l=>`<li>${l.productName||l.productId} × ${l.quantity} — ₡${(l.lineTotal||0).toFixed(2)}</li>`).join('');
    return `<div class="col-md-6"><div class="card"><div class="card-body"><b>#${o.id}</b> — ${o.customer?.companyName||o.customer?.id||''}<ul>${lines}</ul><div class="fw-bold">Subtotal: ₡${(o.subTotal||0).toFixed(2)} · Flete: ₡${(o.freight||0).toFixed(2)} · Total: ₡${(o.grandTotal||0).toFixed(2)}</div></div></div></div>`;
  }).join('');
});
