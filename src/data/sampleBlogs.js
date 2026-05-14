export const SAMPLE_AUTHOR = {
  uid: 'sample-author',
  displayName: 'Inkspire Editorial',
  email: 'hello@inkspire.dev',
  photoURL: 'https://api.dicebear.com/9.x/initials/svg?seed=Inkspire%20Editorial',
};

export const sampleBlogs = [
  {
    id: 'sample-modern-react-firebase',
    title: 'Building a Modern React and Firebase Publishing Flow',
    slug: 'building-a-modern-react-and-firebase-publishing-flow',
    category: 'Technology',
    tags: ['react', 'firebase', 'architecture'],
    excerpt:
      'A practical walkthrough of structuring a Firebase-backed publishing app with reusable services, protected routes, and responsive UI.',
    content: `
      <p>Modern publishing tools feel simple when the architecture is doing quiet, dependable work in the background. A React and Firebase stack is a strong fit because authentication, storage, and real-time data can be composed without building a custom backend first.</p>
      <h2>Keep The Boundaries Clear</h2>
      <p>The useful pattern is to keep Firebase calls inside service modules, app state inside context and hooks, and UI behavior inside components. That makes each feature easier to test and easier to change later.</p>
      <p>For a blog platform, the core flow is straightforward: authenticate the writer, validate the draft, upload optional media, create a Firestore document, and render the result through reusable cards and detail pages.</p>
      <h2>Design For Failure</h2>
      <p>Storage quota, missing rules, and network blockers are normal development realities. A production-ready app should show clear messages and save what it safely can instead of leaving the writer guessing.</p>
    `,
    status: 'published',
    readingTime: 2,
    author: SAMPLE_AUTHOR,
    viewCount: 142,
    likeCount: 28,
    commentCount: 6,
    bookmarkCount: 11,
    thumbnailUrl: '',
    createdAt: new Date('2026-05-10T09:30:00.000Z'),
    updatedAt: new Date('2026-05-10T09:30:00.000Z'),
    publishedAt: new Date('2026-05-10T09:30:00.000Z'),
  },
  {
    id: 'sample-writing-dashboard',
    title: 'What a Writer Dashboard Should Show First',
    slug: 'what-a-writer-dashboard-should-show-first',
    category: 'Productivity',
    tags: ['dashboard', 'writing', 'ux'],
    excerpt:
      'The best dashboards do not overwhelm writers with metrics. They surface the next useful action and make progress easy to scan.',
    content: `
      <p>A dashboard for writers should not feel like an analytics cockpit. Most writers want to know what was published, what needs attention, and whether readers are responding.</p>
      <p>That means recent drafts, published posts, views, likes, comments, and bookmarks should be visible without forcing the writer through multiple screens.</p>
      <h2>Make The Next Step Obvious</h2>
      <p>The most valuable control is often the simplest one: a clear button to create a new story. After that, recent activity and lightweight stats help the writer decide where to spend attention.</p>
      <p>Good dashboard UI is dense enough to be useful but calm enough to visit every day.</p>
    `,
    status: 'published',
    readingTime: 2,
    author: SAMPLE_AUTHOR,
    viewCount: 96,
    likeCount: 19,
    commentCount: 4,
    bookmarkCount: 8,
    thumbnailUrl: '',
    createdAt: new Date('2026-05-08T14:20:00.000Z'),
    updatedAt: new Date('2026-05-08T14:20:00.000Z'),
    publishedAt: new Date('2026-05-08T14:20:00.000Z'),
  },
  {
    id: 'sample-rich-editor',
    title: 'Small Details That Make Rich Text Editors Feel Better',
    slug: 'small-details-that-make-rich-text-editors-feel-better',
    category: 'Design',
    tags: ['editor', 'design', 'content'],
    excerpt:
      'Rich text editors feel better when validation, autosave expectations, image handling, and preview behavior are designed together.',
    content: `
      <p>A rich text editor is more than a textarea with a toolbar. It is the main workspace of the product, so small rough edges become very visible.</p>
      <h2>Respect The Draft</h2>
      <p>Draft saving should be forgiving. A writer may only have a working title or one paragraph, and the product should preserve that progress without demanding publish-level completeness.</p>
      <h2>Handle Media Carefully</h2>
      <p>Images add polish, but image upload can fail because of size, quota, rules, or connectivity. The editor should explain what happened and still protect the written content.</p>
      <p>When the writing surface is stable, responsive, and clear, the product fades away and the work becomes easier.</p>
    `,
    status: 'published',
    readingTime: 2,
    author: SAMPLE_AUTHOR,
    viewCount: 121,
    likeCount: 24,
    commentCount: 5,
    bookmarkCount: 13,
    thumbnailUrl: '',
    createdAt: new Date('2026-05-06T11:45:00.000Z'),
    updatedAt: new Date('2026-05-06T11:45:00.000Z'),
    publishedAt: new Date('2026-05-06T11:45:00.000Z'),
  },
];

export function isSampleBlogId(id = '') {
  return id.startsWith('sample-');
}

export function getSampleBlogById(id) {
  return sampleBlogs.find((blog) => blog.id === id) || null;
}
