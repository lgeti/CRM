// Cloud Functions stub: finalizeEntry
// This is a minimal example demonstrating a server-side finalize operation.
// To use it locally, install Firebase Functions emulator and deploy or run emulators.

const functions = require('firebase-functions')
const admin = require('firebase-admin')

try {
  admin.initializeApp()
} catch (e) {
  // already initialized in emulator or other env
}

const db = admin.firestore()

exports.finalizeEntry = functions.https.onCall(async (data, context) => {
  // security: ensure authenticated
  if (!context.auth) {
    throw new functions.https.HttpsError('permission-denied', 'Authentication required')
  }

  const { id, end, durationSeconds, description, isBillable } = data || {}
  if (!id) throw new functions.https.HttpsError('invalid-argument', 'Missing id')

  const ref = db.collection('timeEntries').doc(id)
  await ref.update({ end: admin.firestore.Timestamp.fromDate(new Date(end)), durationSeconds, description, isBillable, finalizedAt: admin.firestore.FieldValue.serverTimestamp() })
  return { ok: true }
})
