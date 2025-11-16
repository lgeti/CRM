// Fill these values with your Firebase project config
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "",
  appId: ""
}

// Example init (uncomment when firebase installed)
/*
This file contains the Firebase project config used by the client. Fill values from
the Firebase console (Project settings). Example usage is implemented in
`src/services/firestoreClient.ts` which safely skips initialization when these
values are left as placeholders.

To enable full Firestore behavior:
1. Replace the placeholder values above with your project values.
2. Install firebase SDK (`npm install firebase`).
3. Optionally run the Firebase Emulator Suite for local testing.

The old init helper is intentionally removed; use the wrapper in
`src/services/firestoreClient.ts` instead.
*/
