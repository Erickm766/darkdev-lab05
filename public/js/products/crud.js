
requireAuth().then(async()=>{
  if(await getMyRole()!=='admin') return location.href='index.html';
  async function refresh(){
    const s=await db().collection('products').orderBy('name').limit(200).get();
    list.innerHTML=s.docs.map(d=>{const p=d.data();return `<div class="col-md-3"><div class="card"><div class="card-body"><b>${p.name}</b><div class="small">Cat:${p.categoryId} • ₡${(p.unitPrice||0).toFixed(2)}</div><div class="small">Stock:${p.unitsInStock||0} ${p.discontinued?'<span class=\'badge bg-danger\'>Disc.</span>':''}</div></div></div></div>`}).join('');
  } await refresh();
  save.onclick=async()=>{
    if(!id.value||!name.value) return alert('ID y Nombre');
    await db().collection('products').doc(String(id.value)).set({
      id:Number(id.value),name:name.value,categoryId:Number(cat.value||0),unitPrice:Number(price.value||0),unitsInStock:Number(stock.value||0),quantityPerUnit:qpu.value||'',discontinued:disc.checked,
      updatedAt:firebase.firestore.FieldValue.serverTimestamp()
    },{merge:true}); alert('Guardado'); await refresh();
  };
  del.onclick=async()=>{ if(!id.value) return alert('ID'); await db().collection('products').doc(String(id.value)).delete(); alert('Eliminado'); await refresh();
  };
});
