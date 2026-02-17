'use client'

import { useEffect, useState } from 'react'
import { supabase } from './lib/supabaseClient'

type Bookmark = {
  id: string
  title: string
  url: string
}

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])

  // 🔐 Initialize auth + handle OAuth redirect
  useEffect(() => {
    const initAuth = async () => {
      const { data, error } = await supabase.auth.getSession()

      if (error) {
        console.error('Auth error:', error.message)
      }

      setUser(data.session?.user ?? null)

      const { data: listener } = supabase.auth.onAuthStateChange(
        (_event, session) => {
          setUser(session?.user ?? null)
        }
      )

      return () => listener.subscription.unsubscribe()
    }

    initAuth()
  }, [])

  // 📥 Fetch bookmarks
  useEffect(() => {
    if (!user) return

    const fetchBookmarks = async () => {
      const { data } = await supabase
        .from('bookmarks')
        .select('*')
        .order('created_at', { ascending: false })

      setBookmarks(data || [])
    }

    fetchBookmarks()
  }, [user])

  // ➕ Add bookmark
  const addBookmark = async () => {
    if (!title || !url) return

    await supabase.from('bookmarks').insert({
      title,
      url,
      user_id: user.id,
    })

    setTitle('')
    setUrl('')
  }

  // ❌ Delete bookmark
  const deleteBookmark = async (id: string) => {
    await supabase.from('bookmarks').delete().eq('id', id)
  }

  // 🔑 Google sign in
  const signInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
    })
  }

  // 🚪 Logout
  const signOut = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  // 🚫 Logged out
  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <button
          onClick={signInWithGoogle}
          className="rounded bg-black px-4 py-2 text-white"
        >
          Sign in with Google
        </button>
      </main>
    )
  }

  // ✅ Logged in
  return (
    <main className="mx-auto max-w-xl p-6">
      <div className="mb-6 flex justify-between">
        <h1 className="text-2xl font-bold">My Bookmarks</h1>
        <button
          onClick={signOut}
          className="rounded bg-red-500 px-3 py-1 text-white"
        >
          Logout
        </button>
      </div>

      <div className="mb-6 space-y-2">
        <input
          className="w-full rounded border p-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="w-full rounded border p-2"
          placeholder="URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          onClick={addBookmark}
          className="w-full rounded bg-blue-600 py-2 text-white"
        >
          Add Bookmark
        </button>
      </div>

      <ul className="space-y-2">
        {bookmarks.map((b) => (
          <li
            key={b.id}
            className="flex items-center justify-between rounded border p-3"
          >
            <a
              href={b.url}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-blue-600"
            >
              {b.title}
            </a>
            <button
              onClick={() => deleteBookmark(b.id)}
              className="text-sm text-red-600"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}
