import { signIn, signOut, useSession } from 'next-auth/react'
import { useState } from 'react'

export default function Home() {
  const { data: session, status } = useSession()
  const [text, setText] = useState('')
  const [posts, setPosts] = useState([])

  if (status === 'loading') return <div className="min-h-screen flex items-center justify-center">Loading...</div>

  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white/20 backdrop-blur-lg rounded-2xl p-6 text-white shadow-lg">
          <h1 className="text-3xl font-extrabold text-center mb-4">Welcome to CrazyShotzSquad ✨</h1>
          <p className="text-center mb-6">Please register or sign in to join the squad — post your poems, stories, and thoughts.</p>
          <div className="space-y-3">
            <button onClick={() => signIn('google')} className="w-full py-2 rounded-xl bg-white text-black font-semibold">Continue with Google</button>
            <button onClick={() => signIn('github')} className="w-full py-2 rounded-xl bg-black text-white font-semibold">Continue with GitHub</button>

            {/* Telegram: widget instructions + fallback button */}
            <div className="p-3 bg-white/30 rounded-lg">
              <p className="text-sm mb-2">Telegram login: follow the instructions in README to enable Telegram "Login for Websites" (you'll need your bot's @username).</p>
              <a href="/telegram-instructions" className="block text-center py-2 rounded-xl bg-white text-black font-semibold">Telegram login setup</a>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Logged-in view
  const addPost = () => {
    if (!text.trim()) return
    const newPost = { id: Date.now(), content: text, author: session.user.name || session.user.email, date: new Date().toLocaleString() }
    setPosts([newPost, ...posts])
    setText('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-pink-500 to-orange-400 p-6">
      <header className="max-w-3xl mx-auto flex items-center justify-between mb-6">
        <h1 className="text-4xl font-extrabold text-white">CrazyShotzSquad</h1>
        <div className="flex items-center gap-3">
          <div className="text-white text-sm">{session.user.name || session.user.email}</div>
          <button onClick={() => signOut()} className="py-2 px-3 bg-white text-black rounded-lg">Sign out</button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto">
        <div className="bg-white/80 rounded-2xl p-4 mb-6 shadow">
          <textarea value={text} onChange={(e)=>setText(e.target.value)} rows="4" className="w-full p-3 rounded-lg" placeholder="Write your poem, thought, or story..."></textarea>
          <button onClick={addPost} className="mt-3 w-full py-2 rounded-xl bg-gradient-to-r from-blue-500 to-green-400 text-white font-bold">Post to Squad 🚀</button>
        </div>

        <section className="space-y-4">
          {posts.length === 0 && <p className="text-white">No posts yet — be the first!</p>}
          {posts.map(p => (
            <article key={p.id} className="bg-white/90 p-4 rounded-lg shadow">
              <div className="text-sm text-gray-600">{p.author} • {p.date}</div>
              <p className="mt-2 whitespace-pre-line">{p.content}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}
