# letsknowtrue — Blog Platform

A modern full-stack blog platform built with **React**, **Vite**, **Firebase Authentication**, **Cloud Firestore**, **Firebase Storage**, **Tailwind CSS**, **React Router**, **Context API**, **React Hot Toast**, **React Quill**, and **Framer Motion**.

> Discover and share stories that matter — authentic voices, real-time updates, and a rich writing experience.

## Features

- ✅ Email/password signup and login
- ✅ Google OAuth authentication
- ✅ Forgot password flow
- ✅ Persistent auth state across sessions
- ✅ Protected routes and logout
- ✅ Blog CRUD with ownership validation
- ✅ Rich text and Markdown editing (React Quill)
- ✅ Draft saving and publishing
- ✅ Firebase Storage thumbnail uploads with client-side image compression
- ✅ Real-time Firestore reads with `onSnapshot`
- ✅ Categories, search, trending posts, infinite load-more
- ✅ Dashboard with author-only posts, stats, and recent activity
- ✅ Profile page with avatar upload
- ✅ Likes, comments, bookmarks, share buttons, reading time, SEO meta updates
- ✅ Dark/light mode toggle
- ✅ Responsive UI, skeleton loaders, toast notifications, page transitions
- ✅ Admin panel route gated by `users/{uid}.role === "admin"`
- ✅ Firebase Hosting, Firestore rules, Storage rules, and indexes included

## Project Structure

```txt
src/
 ├── assets/          # Static assets (images, icons)
 ├── components/      # Reusable UI components (Navbar, Footer, BlogCard, etc.)
 ├── context/         # React Context (AuthContext, ThemeContext)
 ├── firebase/        # Firebase config and initialization
 ├── hooks/           # Custom hooks (useBlogs, useComments)
 ├── layouts/         # Page layouts (MainLayout, AuthLayout)
 ├── pages/           # Route pages (Home, Login, Signup, Dashboard, etc.)
 ├── routes/          # App routing (AppRoutes)
 ├── services/        # Firebase service functions (authService, blogService, etc.)
 ├── styles/          # Global CSS (index.css)
 ├── utils/           # Helpers (constants, formatters, firebaseErrors, etc.)
 ├── App.jsx
 └── main.jsx
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/10kri0/Bloging_webite-.git
cd Bloging_webite-
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

Fill in your Firebase project values in `.env`:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_DATABASE_URL=https://your_project-default-rtdb.firebaseio.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com) and create a project.
2. Add a **Web App** in Project Settings and copy the config values to `.env`.
3. Enable Authentication providers:
   - **Email/Password**
   - **Google**
4. Add authorized domains: `localhost` and your Firebase Hosting domain.
5. Create a **Cloud Firestore** database (start in test mode, then deploy rules).
6. Enable **Firebase Storage**.
7. Deploy the included Firestore and Storage rules (see Deployment section).

## Firestore Collections

| Collection | Description |
|---|---|
| `users/{uid}` | Public profile, role (`user` / `admin`), bio, avatar URL |
| `blogs/{blogId}` | Title, content, excerpt, category, thumbnail, author, stats, status, timestamps, tags, slug, reading time |
| `comments/{commentId}` | Blog comments with author info |
| `likes/{blogId_uid}` | One like per user per blog |
| `bookmarks/{blogId_uid}` | One bookmark per user per blog |

## Production Build

```bash
npm run build
npm run preview
```

## Firebase Hosting Deployment

Install and log in to the Firebase CLI:

```bash
npm install -g firebase-tools
firebase login
```

Attach your project:

```bash
firebase use --add
```

Deploy rules, indexes, and hosting:

```bash
npm run firebase:deploy
```

Or deploy only Firestore and Storage rules:

```bash
npm run firebase:deploy:rules
```

Or deploy only hosting after a build:

```bash
npm run build
firebase deploy --only hosting
```

## Security Notes

- Client code checks blog ownership before edit/delete operations.
- Firestore rules enforce author ownership and admin role server-side.
- Storage rules restrict uploads to authenticated users and image MIME types only.
- Firebase Web App config is safe to expose publicly, but `.env` is gitignored and should never be committed.
- Never commit private auth tokens, service account keys, or refresh tokens.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 + Vite | Frontend framework and build tool |
| Firebase Auth | User authentication (Email, Google) |
| Cloud Firestore | Real-time NoSQL database |
| Firebase Storage | Image and file uploads |
| Firebase Hosting | Static site deployment |
| Tailwind CSS | Utility-first styling |
| React Router v6 | Client-side routing |
| React Quill | Rich text blog editor |
| Framer Motion | Page transitions and animations |
| React Hot Toast | Toast notifications |
| Lucide React | Icon library |
