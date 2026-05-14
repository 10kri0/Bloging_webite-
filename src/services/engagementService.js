import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  increment,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from '../firebase/config';

export function commentsQuery(blogId) {
  return query(collection(db, 'comments'), where('blogId', '==', blogId), orderBy('createdAt', 'asc'));
}

export async function addComment(blogId, user, text) {
  await addDoc(collection(db, 'comments'), {
    blogId,
    text: text.trim(),
    author: {
      uid: user.uid,
      displayName: user.displayName || 'Reader',
      photoURL: user.photoURL || '',
    },
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  await updateDoc(doc(db, 'blogs', blogId), { commentCount: increment(1) });
}

export async function deleteComment(commentId, blogId) {
  await deleteDoc(doc(db, 'comments', commentId));
  await updateDoc(doc(db, 'blogs', blogId), { commentCount: increment(-1) });
}

export async function toggleLike(blogId, userId) {
  const likeId = `${blogId}_${userId}`;
  const likeRef = doc(db, 'likes', likeId);
  const snapshot = await getDoc(likeRef);

  if (snapshot.exists()) {
    await deleteDoc(likeRef);
    await updateDoc(doc(db, 'blogs', blogId), { likeCount: increment(-1) });
    return false;
  }

  await setDoc(likeRef, {
    blogId,
    userId,
    createdAt: serverTimestamp(),
  });
  await updateDoc(doc(db, 'blogs', blogId), { likeCount: increment(1) });
  return true;
}

export async function isBlogLiked(blogId, userId) {
  if (!userId) return false;
  const snapshot = await getDoc(doc(db, 'likes', `${blogId}_${userId}`));
  return snapshot.exists();
}

export async function toggleBookmark(blogId, userId) {
  const bookmarkId = `${blogId}_${userId}`;
  const bookmarkRef = doc(db, 'bookmarks', bookmarkId);
  const snapshot = await getDoc(bookmarkRef);

  if (snapshot.exists()) {
    await deleteDoc(bookmarkRef);
    await updateDoc(doc(db, 'blogs', blogId), { bookmarkCount: increment(-1) });
    return false;
  }

  await setDoc(bookmarkRef, {
    blogId,
    userId,
    createdAt: serverTimestamp(),
  });
  await updateDoc(doc(db, 'blogs', blogId), { bookmarkCount: increment(1) });
  return true;
}

export async function isBlogBookmarked(blogId, userId) {
  if (!userId) return false;
  const snapshot = await getDoc(doc(db, 'bookmarks', `${blogId}_${userId}`));
  return snapshot.exists();
}
