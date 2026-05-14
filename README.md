# Inkspire Blog Platform

A modern full-stack blog platform built with React, Vite, Firebase Authentication, Cloud Firestore, Firebase Storage, Tailwind CSS, React Router, Context API, React Hot Toast, a React Quill editor, and Framer Motion.

## Features

- Email/password signup and login
- Google authentication
- Phone OTP authentication
- Forgot password flow
- Persistent auth state
- Protected routes and logout
- Blog CRUD with ownership validation
- Rich text and Markdown editing
- Draft saving and publishing
- Firebase Storage thumbnail uploads with client-side image compression
- Real-time Firestore reads with `onSnapshot`
- Categories, search, trending posts, infinite load-more flow
- Dashboard with author-only posts, stats, and recent activity
- Profile page with avatar upload
- Likes, comments, bookmarks, share buttons, reading time, SEO meta updates
- Dark/light mode, responsive UI, skeleton loaders, toast notifications, page transitions
- Admin panel route gated by `users/{uid}.role === "admin"`
- Firebase Hosting, Firestore rules, Storage rules, and indexes included

## Project Structure

```txt
src/
 ├── assets/
 ├── components/
 ├── context/
 ├── firebase/
 ├── hooks/
 ├── layouts/
 ├── pages/
 ├── routes/
 ├── services/
 ├── styles/
 ├── utils/
 ├── App.jsx
 └── main.jsx
```

## Installation Commands

```bash
npm install
npm install firebase react-router-dom tailwindcss postcss autoprefixer react-hot-toast react-quill-new quill framer-motion lucide-react dompurify marked
npm install -D vite @vitejs/plugin-react eslint eslint-plugin-react eslint-plugin-react-hooks eslint-plugin-react-refresh globals
npx tailwindcss init -p
```

The project already includes `tailwind.config.js`, `postcss.config.js`, and Vite config, so after cloning this generated code you only need:

```bash
npm install
```

## Firebase Setup

1. Create a Firebase project at <https://console.firebase.google.com>.
2. Add a Web App in Project Settings.
3. Enable Authentication providers:
   - Email/Password
   - Google
   - Phone
4. Add authorized domains for local and production auth, such as `localhost` and your Firebase Hosting domain.
5. Create a Cloud Firestore database.
6. Enable Firebase Storage.
7. Copy `.env.example` to `.env` and fill in your Firebase Web App values:

```bash
cp .env.example .env
```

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

### Phone Auth Notes

- Phone numbers must use E.164 format, for example `+919876543210`.
- Firebase Phone Auth uses reCAPTCHA in the browser. Disable ad blockers/privacy shields for `localhost:5173` while testing.
- Add test phone numbers in Firebase Console > Authentication > Sign-in method > Phone to test OTP without sending real SMS.

## Firestore Collections

- `users/{uid}` stores public profile, role, bio, and avatar URL.
- `blogs/{blogId}` stores title, content, excerpt, category, thumbnail, author object, stats, status, timestamps, tags, slug, and reading time.
- `comments/{commentId}` stores blog comments.
- `likes/{blogId_uid}` stores one like per user per blog.
- `bookmarks/{blogId_uid}` stores one bookmark per user per blog.

## Development

```bash
npm run dev
```

Open the local URL printed by Vite, usually <http://localhost:5173>.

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

Attach the project:

```bash
firebase use --add
```

Deploy rules and hosting:

```bash
firebase deploy --only firestore:rules,firestore:indexes,storage,hosting
```

Deploy only Firestore and Storage permissions:

```bash
npm run firebase:deploy:rules
```

Or deploy only hosting after a build:

```bash
npm run build
firebase deploy --only hosting
```

## Security Notes

- Client code checks blog ownership before edit/delete.
- Firestore rules enforce author ownership and admin role checks.
- Storage rules restrict uploads to authenticated owners and image MIME types.
- Firebase Web App config is safe to expose, but `.env` should still be environment-specific and not committed.
- Never commit private auth tokens, service account keys, refresh tokens, or provider secrets. Revoke any token that was pasted into public chat or source control.

## Step-by-Step Build Map

1. Project setup: Vite, React, ESLint, Tailwind, folder structure, routing shell.
2. Firebase setup: Auth, Firestore, Storage, Hosting config, rules, indexes, environment variables.
3. Authentication: `AuthContext`, signup/login/Google/reset/logout, protected routes.
4. Blog CRUD: Firestore services, rich editor, image upload, draft/publish, ownership validation.
5. UI components: Navbar, Footer, cards, loaders, search, filters, theme toggle, pagination, comments, likes, bookmarks, share buttons.
6. Dashboard and profile: author-only posts, stats, recent activity, avatar/profile updates.
7. Deployment: production build and Firebase Hosting deploy commands.
