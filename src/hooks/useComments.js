import { useEffect, useState } from 'react';
import { onSnapshot } from 'firebase/firestore';
import { commentsQuery } from '../services/engagementService';

export function useComments(blogId) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!blogId) return undefined;

    const unsubscribe = onSnapshot(commentsQuery(blogId), (snapshot) => {
      setComments(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });

    return unsubscribe;
  }, [blogId]);

  return { comments, loading };
}
