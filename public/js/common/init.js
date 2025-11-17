// COMPAT (no mezclar con modular)
const firebaseConfig = {
  apiKey: "AIzaSyAqvJrrd6Q94TKsA10y03tC4hQLL2ak5wA",
  authDomain: "lab05-b824d.firebaseapp.com",
  projectId: "lab05-b824d",
  storageBucket: "lab05-b824d.appspot.com",
  appId: "1:557803941477:web:ed4232fb8ae553de41a08c"
};
if (firebase.apps.length === 0) firebase.initializeApp(firebaseConfig);
const db = () => firebase.apps[0].firestore();
const auth = () => firebase.apps[0].auth();
const storage = () => firebase.apps[0].storage();

// debug
console.log('Firebase options:', firebase.apps[0]?.options);
