import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { MARVEL_CATALOG } from '../data/marvelCatalog';
import { db, isFirebaseConfigured } from '../lib/firebase';

export const CATALOG_COLLECTION = 'marvel_catalog';

export function padDocId(id) {
  return String(id).padStart(3, '0');
}

export function normalizeCatalogItem(raw) {
  return {
    id: Number(raw.id),
    title: raw.title || '',
    format: raw.format || 'Film',
    releaseDate: raw.releaseDate || String(raw.year || ''),
    year: Number(raw.year) || new Date().getFullYear(),
    era: raw.era || '2020–2026',
    phase: raw.phase || '',
    continuity: raw.continuity || 'Sacred Timeline / Earth-616',
    chronologicalOrder: Number(raw.chronologicalOrder) || Number(raw.id) || 1,
    rating: raw.rating || '',
    runtime: raw.runtime || '',
    posterUrl: raw.posterUrl || '',
    description: raw.description || '',
  };
}

export function hasValidPosterUrl(url) {
  return Boolean(
    url &&
      typeof url === 'string' &&
      url.trim() !== '' &&
      url.trim().toUpperCase() !== 'N/A' &&
      /^https?:\/\//i.test(url.trim())
  );
}

export async function fetchCatalogFromFirestore() {
  if (!isFirebaseConfigured || !db) {
    return { items: MARVEL_CATALOG.map(normalizeCatalogItem), source: 'local' };
  }

  try {
    const q = query(collection(db, CATALOG_COLLECTION), orderBy('id', 'asc'));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      return { items: MARVEL_CATALOG.map(normalizeCatalogItem), source: 'local' };
    }

    const items = snapshot.docs.map((d) => normalizeCatalogItem(d.data()));
    return { items, source: 'firestore' };
  } catch (err) {
    console.warn('Firestore catalog fetch failed, falling back to local catalog:', err);
    return { items: MARVEL_CATALOG.map(normalizeCatalogItem), source: 'local' };
  }
}

export async function fetchFirestoreItemsOnly() {
  if (!isFirebaseConfigured || !db) return [];
  const q = query(collection(db, CATALOG_COLLECTION), orderBy('id', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => normalizeCatalogItem(d.data()));
}

export async function seedCatalogToFirestore() {
  if (!db) throw new Error('Firestore is not configured.');

  const batch = writeBatch(db);
  for (const item of MARVEL_CATALOG) {
    const payload = normalizeCatalogItem(item);
    const ref = doc(db, CATALOG_COLLECTION, padDocId(payload.id));
    batch.set(ref, payload, { merge: true });
  }
  await batch.commit();
  return MARVEL_CATALOG.length;
}

export async function saveCatalogEntry(entry) {
  if (!db) throw new Error('Firestore is not configured.');
  const payload = normalizeCatalogItem(entry);
  const ref = doc(db, CATALOG_COLLECTION, padDocId(payload.id));
  await setDoc(ref, payload, { merge: true });
  return payload;
}

export async function deleteCatalogEntry(id) {
  if (!db) throw new Error('Firestore is not configured.');
  const ref = doc(db, CATALOG_COLLECTION, padDocId(id));
  await deleteDoc(ref);
}
