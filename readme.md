# Smart Bookmark App

A simple bookmark manager built with **Next.js (App Router)**, **Supabase**, and **Tailwind CSS**.  
Users can sign in with Google, save private bookmarks, and see updates in real time.

---

## 🚀 Live Demo

👉 **Live URL (Vercel):**  
> _Add your Vercel deployment URL here_

👉 **GitHub Repository:**  
> _Add your GitHub repo link here_

---

## 🛠 Tech Stack

- **Next.js 16** (App Router)
- **Supabase**
  - Authentication (Google OAuth)
  - PostgreSQL Database
  - Realtime
- **Tailwind CSS**
- **Vercel** (Deployment)

---

## ✨ Features

- Google OAuth login (no email/password)
- Add bookmarks (title + URL)
- Bookmarks are **private per user**
- Delete your own bookmarks
- Real-time updates across tabs
- Deployed on Vercel

---

## 📦 Database Schema

**Table: `bookmarks`**

| Column      | Type      | Description              |
|------------|-----------|--------------------------|
| id         | uuid      | Primary key              |
| user_id    | uuid      | Supabase auth user ID    |
| title      | text      | Bookmark title           |
| url        | text      | Bookmark URL             |
| created_at| timestamp | Auto-generated timestamp |

Row Level Security (RLS) ensures users can only access their own bookmarks.

---

## 🔐 Authentication

- Google OAuth is enabled via Supabase Auth
- Redirect handled automatically by Supabase
- User ses

## .env.local:
```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_KEY
```

## Run the app
```
npm run dev
```
### Open:
```
http://localhost:3000
```
### Deployment

- Deployed using Vercel

= Environment variables are added in Vercel dashboard

 -Supabase Auth Site URL and Redirect URLs are updated to the Vercel domain
