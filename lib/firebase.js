// lib/firebase.js
// ─────────────────────────────────────────────────────────────
// Replace the placeholder values below with your actual Firebase
// project config from: Firebase Console → Project Settings → General
// ─────────────────────────────────────────────────────────────
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, query, orderBy } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "YOUR_API_KEY",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "YOUR_AUTH_DOMAIN",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "YOUR_PROJECT_ID",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "YOUR_STORAGE_BUCKET",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "YOUR_SENDER_ID",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "YOUR_APP_ID",
};

// Prevent re-initialization in Next.js HMR
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);

// ─── Order helpers ────────────────────────────────────────────

/**
 * Generate the next sequential Order ID (HH-001, HH-002 …)
 * Reads existing orders and increments the highest numeric suffix.
 */
export async function generateOrderId() {
  const snapshot = await getDocs(collection(db, 'orders'));
  let max = 0;
  snapshot.forEach((doc) => {
    const id = doc.data().orderId || '';
    const num = parseInt(id.replace('HH-', ''), 10);
    if (!isNaN(num) && num > max) max = num;
  });
  const next = max + 1;
  return `HH-${String(next).padStart(3, '0')}`;
}

/**
 * Add a new order document to Firestore.
 * Returns the Firestore document reference.
 */
export async function addOrder(orderData) {
  return await addDoc(collection(db, 'orders'), {
    ...orderData,
    status: 'Pending',
    createdAt: new Date().toISOString(),
  });
}

/**
 * Fetch all orders, sorted by creation time (newest first).
 */
export async function getOrders() {
  const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/**
 * Update the status field of a single order.
 */
export async function updateOrderStatus(docId, status) {
  const ref = doc(db, 'orders', docId);
  return await updateDoc(ref, { status });
}

export { db };
