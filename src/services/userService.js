import { doc, getDoc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, storage } from '../firebase/config';
import { compressImage } from '../utils/image';

export async function getUserProfile(uid) {
  const snapshot = await getDoc(doc(db, 'users', uid));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export async function updateUserProfile(uid, data) {
  await updateDoc(doc(db, 'users', uid), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function uploadAvatar(uid, file) {
  const compressed = await compressImage(file, 700, 0.82);
  const avatarRef = ref(storage, `avatars/${uid}/${Date.now()}-${compressed.name}`);
  await uploadBytes(avatarRef, compressed);
  return getDownloadURL(avatarRef);
}
