
function requireAuth() {
  return new Promise((resolve, reject) => {
    const unsub = auth().onAuthStateChanged(u => { unsub(); u ? resolve(u) : location.href='login.html'; }, reject);
  });
}
async function getMyRole() {
  const u = auth().currentUser;
  if (!u) return null;
  const doc = await db().collection('users').doc(u.uid).get();
  return doc.exists ? (doc.data().role || null) : null;
}
function signOut() { auth().signOut().then(() => location.href='login.html'); }
