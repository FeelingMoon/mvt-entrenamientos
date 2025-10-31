import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyD4yw63ClmwMTZdghqW-Dv5h0Bi9HoW',
  authDomain: 'mvt-entrenamientos.firebaseapp.com',
  projectId: 'mvt-entrenamientos',
  storageBucket: 'mvt-entrenamientos.firebasestorage.app',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
}

// Inicializar Firebase
const app = initializeApp(firebaseConfig)

// Inicializar Firestore
const db = getFirestore(app)

export { db }
