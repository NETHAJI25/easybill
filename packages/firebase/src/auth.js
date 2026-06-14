import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'

export function onAuthChange(callback) {
  return onAuthStateChanged(auth, (user) => {
    callback(user ? { uid: user.uid, email: user.email, displayName: user.displayName } : null)
  })
}

export async function login(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password)
  return { uid: cred.user.uid, email: cred.user.email }
}

export async function signup(email, password) {
  const cred = await createUserWithEmailAndPassword(auth, email, password)
  return { uid: cred.user.uid, email: cred.user.email }
}

export async function logout() {
  await signOut(auth)
}
