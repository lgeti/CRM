import { firebaseConfig } from '../firebaseConfig'
import { initializeApp } from 'firebase/app'
import { getFirestore, doc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore'
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth'

let db: ReturnType<typeof getFirestore> | null = null
let auth: ReturnType<typeof getAuth> | null = null
let currentUid: string | null = null

function isConfigured() {
  return !!firebaseConfig && !firebaseConfig.apiKey.includes('YOUR_API_KEY')
}

export function initFirebaseIfNeeded() {
  if (!isConfigured()) return { db: null, auth: null }
  if (db && auth) return { db, auth }

  const app = initializeApp(firebaseConfig)
  db = getFirestore(app)
  auth = getAuth(app)

  // sign in anonymously for MVP if no auth provided
  signInAnonymously(auth).catch(() => { /* ignore */ })
  onAuthStateChanged(auth, (u) => { currentUid = u ? u.uid : null })

  return { db, auth }
}

export async function writeStartEntry(entry: any) {
  const { db } = initFirebaseIfNeeded()
  if (!db) {
    console.log('[firestore] writeStartEntry skipped (not configured)', entry.id)
    return
  }
  const ref = doc(db, 'timeEntries', entry.id)
  // write the provided fields; set createdAt server-side
  await setDoc(ref, { ...entry, createdAt: serverTimestamp() })
}

export async function writeStopEntry(id: string, patch: any) {
  const { db } = initFirebaseIfNeeded()
  if (!db) {
    console.log('[firestore] writeStopEntry skipped (not configured)', id, patch)
    return
  }
  const ref = doc(db, 'timeEntries', id)
  await updateDoc(ref, { ...patch, finalizedAt: serverTimestamp() })
}
