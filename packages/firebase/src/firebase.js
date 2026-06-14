import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database'
import { getAuth, connectAuthEmulator } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyC5TPmS0RTTb2XmSpiX6sRJzKBF-G8sTSc",
  authDomain: "easybill-f390a.firebaseapp.com",
  databaseURL: "https://easybill-f390a-default-rtdb.firebaseio.com",
  projectId: "easybill-f390a",
  storageBucket: "easybill-f390a.firebasestorage.app",
  messagingSenderId: "602043685175",
  appId: "1:602043685175:web:2a222a72489cbbec1470aa"
}

const app = initializeApp(firebaseConfig)
export const db = getDatabase(app)
export const auth = getAuth(app)
