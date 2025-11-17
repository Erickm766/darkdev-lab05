
requireAuth().then(async()=>{
  if(await getMyRole()!=='admin') return location.href='index.html';
  async function refresh(){
    const s = await db().collection('categories').orderBy('name').get();
    list.innerHTML = s.docs.map(d=>{
      const c=d.data(); const img=c.imageUrl?`<img class="card-img-top" src="${c.imageUrl}">`:'';
      return `<div class="col-md-3"><div class="card">${img}<div class="card-body"><b>${c.name}</b><div class="small">${c.description||''}</div><div class="small text-muted">ID:${c.id}</div></div></div></div>`;
    }).join('');
  } await refresh();
  save.onclick = async()=>{
    if(!id.value||!name.value) return alert('ID y Nombre');
    const ref=db().collection('categories').doc(String(id.value));
    await ref.set({id:Number(id.value),name:name.value,description:desc.value,updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});
    const f=img.files[0]; if(f){ const dest=`categories/${id.value}.jpg`; await storage().ref(dest).put(f); const url=await storage().ref(dest).getDownloadURL(); await ref.update({imagePath:dest,imageUrl:url}); }
    alert('Guardado'); await refresh();
  };
  del.onclick = async()=>{ if(!id.value) return alert('ID'); await db().collection('categories').doc(String(id.value)).delete(); alert('Eliminado'); await refresh(); };
});
