import { getApps, initializeApp, type FirebaseApp, type FirebaseOptions } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

/** Firebase Web client config. It intentionally does not fall back to Android config or embed credentials. */
export type FirebaseWebEnv = {
  VITE_FIREBASE_API_KEY?: string
  VITE_FIREBASE_APP_ID?: string
  VITE_FIREBASE_AUTH_DOMAIN?: string
  VITE_FIREBASE_PROJECT_ID?: string
  VITE_FIREBASE_STORAGE_BUCKET?: string
  VITE_FIREBASE_MESSAGING_SENDER_ID?: string
  VITE_FIREBASE_MEASUREMENT_ID?: string
}

const REQUIRED_FIELDS: Array<keyof FirebaseWebEnv> = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_APP_ID',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
]

export function missingFirebaseWebFields(env: FirebaseWebEnv): string[] {
  return REQUIRED_FIELDS.filter((key) => !env[key]?.trim())
}

export function firebaseWebOptions(env: FirebaseWebEnv): FirebaseOptions | null {
  if (missingFirebaseWebFields(env).length) return null
  return {
    apiKey: env.VITE_FIREBASE_API_KEY!.trim(),
    appId: env.VITE_FIREBASE_APP_ID!.trim(),
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN!.trim(),
    projectId: env.VITE_FIREBASE_PROJECT_ID!.trim(),
    storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET!.trim(),
    messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID!.trim(),
    ...(env.VITE_FIREBASE_MEASUREMENT_ID?.trim()
      ? { measurementId: env.VITE_FIREBASE_MEASUREMENT_ID.trim() }
      : {}),
  }
}

const webEnv: FirebaseWebEnv = {
  VITE_FIREBASE_API_KEY: import.meta.env.VITE_FIREBASE_API_KEY,
  VITE_FIREBASE_APP_ID: import.meta.env.VITE_FIREBASE_APP_ID,
  VITE_FIREBASE_AUTH_DOMAIN: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  VITE_FIREBASE_PROJECT_ID: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  VITE_FIREBASE_STORAGE_BUCKET: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  VITE_FIREBASE_MESSAGING_SENDER_ID: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  VITE_FIREBASE_MEASUREMENT_ID: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

/** Returns no initialized app until the owner supplies the Firebase Web config. */
export function getFirebaseWebConfigStatus() {
  const missing = missingFirebaseWebFields(webEnv)
  return { configured: missing.length === 0, missing }
}

/** Initialize Firebase only when a future Firebase-backed module explicitly asks for it. */
export function getFirebaseWebServices(): { app: FirebaseApp; auth: Auth; firestore: Firestore } {
  const options = firebaseWebOptions(webEnv)
  if (!options) {
    const missing = missingFirebaseWebFields(webEnv)
    throw new Error(`Firebase Web n’est pas configuré. Variables manquantes : ${missing.join(', ')}. Le google-services.json Android ne configure pas le Web.`)
  }
  const app = getApps().find((candidate) => candidate.options.projectId === options.projectId) ?? initializeApp(options)
  return { app, auth: getAuth(app), firestore: getFirestore(app) }
}
