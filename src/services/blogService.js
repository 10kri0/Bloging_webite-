import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  increment,
  query,
  serverTimestamp,
  updateDoc,
  where,
  limit,
} from 'firebase/firestore';
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { getSampleBlogById, isSampleBlogId } from '../data/sampleBlogs';
import { db, storage } from '../firebase/config';
import { BLOG_STATUS } from '../utils/constants';
import { createExcerpt, estimateReadingTime, slugify } from '../utils/formatters';
import { removeUndefined } from '../utils/firestoreData';
import { compressImage } from '../utils/image';

const blogsCollection = collection(db, 'blogs');

export function publishedBlogsQuery(limitCount = 12) {
  return query(blogsCollection, where('status', '==', BLOG_STATUS.PUBLISHED), limit(limitCount));
}

export function categoryBlogsQuery(category, limitCount = 12) {
  return publishedBlogsQuery(category && category !== 'All' ? limitCount * 5 : limitCount);
}

export function trendingBlogsQuery(limitCount = 6) {
  return publishedBlogsQuery(limitCount * 4);
}

export function userBlogsQuery(uid) {
  return query(blogsCollection, where('author.uid', '==', uid));
}

export async function uploadThumbnail(uid, file) {
  if (!file) return '';
  const compressed = await compressImage(file);
  const thumbnailRef = ref(storage, `blog-thumbnails/${uid}/${Date.now()}-${compressed.name}`);
  await uploadBytes(thumbnailRef, compressed);
  return getDownloadURL(thumbnailRef);
}

async function uploadOptionalThumbnail(uid, file, fallbackUrl = '') {
  if (!file) return { thumbnailUrl: fallbackUrl || '', uploadWarning: '' };

  try {
    return {
      thumbnailUrl: await uploadThumbnail(uid, file),
      uploadWarning: '',
    };
  } catch (error) {
    if (error?.code === 'storage/quota-exceeded') {
      return {
        thumbnailUrl: fallbackUrl || '',
        uploadWarning: 'Storage quota is exceeded, so the post was saved without the selected thumbnail.',
      };
    }

    throw error;
  }
}

export async function getBlogById(id) {
  if (isSampleBlogId(id)) return getSampleBlogById(id);

  const snapshot = await getDoc(doc(db, 'blogs', id));
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() };
}

export async function createBlog({ data, user, thumbnailFile }) {
  if (!user?.uid) throw new Error('Please log in before saving a blog.');

  const { thumbnailUrl, uploadWarning } = await uploadOptionalThumbnail(user.uid, thumbnailFile, data.thumbnailUrl);
  const content = data.content || '';
  const status = data.status || BLOG_STATUS.PUBLISHED;
  const title = data.title.trim() || 'Untitled draft';

  const payload = removeUndefined({
    title,
    slug: slugify(title) || `draft-${Date.now()}`,
    content,
    excerpt: data.excerpt?.trim() || createExcerpt(content),
    category: data.category,
    tags: data.tags || [],
    thumbnailUrl,
    status,
    readingTime: estimateReadingTime(content),
    author: {
      uid: user.uid,
      displayName: user.displayName || 'Anonymous Writer',
      email: user.email || '',
      photoURL: user.photoURL || '',
    },
    viewCount: 0,
    likeCount: 0,
    commentCount: 0,
    bookmarkCount: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    publishedAt: status === BLOG_STATUS.DRAFT ? null : serverTimestamp(),
  });

  const docRef = await addDoc(blogsCollection, payload);
  return { docRef, uploadWarning };
}

export async function updateBlog({ id, data, user, thumbnailFile }) {
  const existing = await getBlogById(id);
  if (!existing) throw new Error('Blog post not found.');
  if (existing.author.uid !== user.uid) throw new Error('You can only edit your own posts.');

  const { thumbnailUrl, uploadWarning } = await uploadOptionalThumbnail(user.uid, thumbnailFile, data.thumbnailUrl);
  const content = data.content || '';
  const status = data.status || BLOG_STATUS.PUBLISHED;
  const title = data.title.trim() || 'Untitled draft';

  await updateDoc(doc(db, 'blogs', id), removeUndefined({
    title,
    slug: slugify(title) || existing.slug || `draft-${Date.now()}`,
    content,
    excerpt: data.excerpt?.trim() || createExcerpt(content),
    category: data.category,
    tags: data.tags || [],
    thumbnailUrl: thumbnailUrl || '',
    status,
    readingTime: estimateReadingTime(content),
    updatedAt: serverTimestamp(),
    publishedAt: status === BLOG_STATUS.DRAFT ? existing.publishedAt || null : existing.publishedAt || serverTimestamp(),
  }));

  return { uploadWarning };
}

export async function deleteBlog(id, user) {
  if (isSampleBlogId(id)) throw new Error('Sample posts cannot be deleted.');

  const existing = await getBlogById(id);
  if (!existing) throw new Error('Blog post not found.');
  if (existing.author.uid !== user.uid) throw new Error('You can only delete your own posts.');

  await deleteDoc(doc(db, 'blogs', id));

  if (existing.thumbnailPath) {
    await deleteObject(ref(storage, existing.thumbnailPath)).catch(() => {});
  }
}

export async function recordView(id) {
  if (isSampleBlogId(id)) return;

  await updateDoc(doc(db, 'blogs', id), {
    viewCount: increment(1),
  });
}
