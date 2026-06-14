import { ref, get, set, push, update, remove, onValue, off, query, orderByChild, equalTo } from 'firebase/database'
import { db } from './firebase'

export function createListener(path, callback) {
  const dbRef = ref(db, path)
  const listener = onValue(dbRef, (snapshot) => {
    callback(snapshot.val())
  })
  return () => off(dbRef, 'value', listener)
}

export async function getData(path) {
  const snapshot = await get(ref(db, path))
  return snapshot.val()
}

export async function setData(path, data) {
  await set(ref(db, path), data)
}

export async function pushData(path, data) {
  const newRef = push(ref(db, path))
  await set(newRef, data)
  return newRef.key
}

export async function updateData(path, data) {
  await update(ref(db, path), data)
}

export async function removeData(path) {
  await remove(ref(db, path))
}

export async function pushDataWithId(path, id, data) {
  await set(ref(db, `${path}/${id}`), data)
}

export async function queryData(path, field, value) {
  const q = query(ref(db, path), orderByChild(field), equalTo(value))
  const snapshot = await get(q)
  return snapshot.val()
}

export function listenCollection(path, callback) {
  const dbRef = ref(db, path)
  const listener = onValue(dbRef, (snapshot) => {
    const val = snapshot.val()
    if (val) {
      const items = Object.entries(val).map(([key, data]) => ({ id: key, ...data }))
      callback(items)
    } else {
      callback([])
    }
  })
  return () => off(dbRef, 'value', listener)
}

export function listenObject(path, callback) {
  const dbRef = ref(db, path)
  const listener = onValue(dbRef, (snapshot) => {
    callback(snapshot.val())
  })
  return () => off(dbRef, 'value', listener)
}
