'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';

/**
 * BuildToLast — Minimal, runnable index.tsx
 * -------------------------------------------------
 * WHY THIS REWRITE?
 * You hit: SyntaxError: /index.tsx: Unexpected token (1:0)
 * That usually happens when a TSX file starts with non-JSX/TS (e.g., Markdown like `# ...`).
 * This file replaces any markdown with valid TSX so it compiles cleanly in Next.js or any React TS setup.
 *
 * WHAT'S INCLUDED (client-only for now):
 * - A working UI scaffold that matches your feature list (public reading, likes, views, comments, share, subscribe, contact/"say hi").
 * - YouTube embedding support + optional uploaded video URL field.
 * - Duration display (secs, min, hours, days, weeks, months, years; chooses the largest sensible unit).
 * - Local state only (no Supabase yet) so you can boot the app without env/config.
 * - Runtime tests for core utils (slugify, formatDuration, timeAgo) — see console.
 *
 * NEXT STEPS (server + Supabase):
 * - Wire Supabase Auth (Google) and DB using the server routes & schema you had.
 * - Replace local mock state with real queries/mutations.
 * - Gate the Editor by auth status (only authors can create posts); readers are public.
 */

/** ---------------------- Utility Types ---------------------- */
export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  createdAt: string; // ISO string
  viewCount: number;
  likeCount: number;
  durationSeconds?: number; // optional
  coverUrl?: string;
  youtubeId?: string; // if present we embed YouTube
  uploadUrl?: string; // uploaded video url (future: Supabase storage)
};

export type Comment = {
  id: string;
  postId: string;
  authorName?: string;
  content: string;
  createdAt: string; // ISO string
};

/** ---------------------- Utilities ---------------------- */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function formatDuration(seconds?: number): string {
  if (!seconds || seconds < 0) return '—';
  const units: [number, Intl.RelativeTimeFormatUnit][] = [
    [60 * 60 * 24 * 365, 'year'],
    [60 * 60 * 24 * 30, 'month'],
    [60 * 60 * 24 * 7, 'week'],
    [60 * 60 * 24, 'day'],
    [60 * 60, 'hour'],
    [60, 'minute'],
    [1, 'second'],
  ];
  for (const [div, unit] of units) {
    if (seconds >= div) {
      const val = Math.floor(seconds / div);
      return `${val} ${val === 1 ? unit.replace('minute', 'min') : (unit + 's').replace('minutes', 'mins')}`
        .replace('hours', 'hours')
        .replace('hour', 'hour')
        .replace('seconds', 'secs')
        .replace('second', 'sec');
    }
  }
  return '0 sec';
}

export function timeAgo(iso: string): string {
  const now = Date.now();
  const then = new Date(iso).getTime();
  const diffSec = Math.max(0, Math.floor((now - then) / 1000));
  const units: [number, Intl.RelativeTimeFormatUnit][] = [
    [60 * 60 * 24 * 365, 'year'],
    [60 * 60 * 24 * 30, 'month'],
    [60 * 60 * 24 * 7, 'week'],
    [60 * 60 * 24, 'day'],
    [60 * 60, 'hour'],
    [60, 'minute'],
    [1, 'second'],
  ];
  for (const [div, unit] of units) {
    if (diffSec >= div) {
      const val = Math.floor(diffSec / div);
      const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' });
      return rtf.format(-val, unit); // e.g., "2 hours ago"
    }
  }
  return 'just now';
}

/** ---------------------- Mock Data (client-only) ---------------------- */
const initialPosts: Post[] = [
  {
    id: 'p1',
    title: 'Welcome to BuildToLast',
    slug: 'welcome-to-buildtolast',
    excerpt: 'A durable starter template for blogs and videos with Supabase + Next.js.',
    content:
      'This is a sample post. Replace with your content. Readers can like, comment, and subscribe. Videos can be embedded from YouTube or uploaded later via Supabase Storage.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
    viewCount: 42,
    likeCount: 7,
    durationSeconds: 320,
    coverUrl: undefined,
    youtubeId: 'dQw4w9WgXcQ',
  },
  {
    id: 'p2',
    title: 'Local Uploads (Coming Soon)',
    slug: 'local-uploads-coming-soon',
    excerpt: 'We will support uploading short clips via Supabase Storage.',
    content:
      'In production, large/long videos should live on YouTube or a video CDN. Small clips can be uploaded to Supabase Storage and streamed via public URLs.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), // 3 days ago
    viewCount: 10,
    likeCount: 1,
    durationSeconds: 75,
    uploadUrl: '',
  },
];

/** ---------------------- Small Helpers ---------------------- */
function cx(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(' ');
}

function useLocalOnce(key: string, fn: () => void) {
  useEffect(() => {
    try {
      const k = `btl_once_${key}`;
      if (!localStorage.getItem(k)) {
        fn();
        localStorage.setItem(k, '1');
      }
    } catch {}
  }, [key, fn]);
}

/** ---------------------- Tests (runtime assertions) ---------------------- */
function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error('Test failed: ' + msg);
}

function runTests() {
  // slugify
  assert(slugify('Hello, World!') === 'hello-world', 'slugify basic');
  assert(slugify(' A  B  ') === 'a-b', 'slugify spaces');

  // formatDuration
  assert(formatDuration(59) === '59 secs', 'duration seconds');
  assert(formatDuration(60) === '1 min', 'duration 1 min');
  assert(formatDuration(3600) === '1 hour', 'duration 1 hour');
  assert(formatDuration(3600 * 24) === '1 day', 'duration 1 day');

  // timeAgo (approximate: within range)
  const nowIso = new Date().toISOString();
  const t = timeAgo(nowIso);
  assert(typeof t === 'string' && t.length > 0, 'timeAgo returns string');

  // more edge cases
  assert(slugify('---Edge__Case!!!') === 'edge-case', 'slugify edge');
  console.log('✅ BuildToLast runtime tests passed');
}

/** ---------------------- UI Components ---------------------- */
function Header({ authorMode, onToggleAuthor }: { authorMode: boolean; onToggleAuthor: () => void }) {
  return (
    <header className="sticky top-0 z-20 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/70 dark:bg-slate-900/70 border-b">
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          <h1 className="text-xl font-semibold">BuildToLast</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleAuthor}
            className={cx(
              'px-3 py-1.5 rounded-xl text-sm border',
              authorMode ? 'bg-indigo-600 text-white border-indigo-600' : 'hover:bg-gray-50'
            )}
            title={authorMode ? 'Author mode (on)' : 'Switch to author mode'}
          >
            {authorMode ? 'Author mode' : 'Reader mode'}
          </button>
        </div>
      </div>
    </header>
  );
}

function Logo() {
  return (
    <div className="w-8 h-8 rounded-2xl bg-indigo-600 shadow text-white grid place-items-center font-bold">B</div>
  );
}

function Video({ youtubeId, uploadUrl }: { youtubeId?: string; uploadUrl?: string }) {
  if (youtubeId) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-2xl border">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${youtubeId}`}
          title="YouTube video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }
  if (uploadUrl) {
    return (
      <video controls className="w-full rounded-2xl border">
        <source src={uploadUrl} />
        Your browser does not support the video tag.
      </video>
    );
  }
  return null;
}

function PostCard({ post, onOpen }: { post: Post; onOpen: (p: Post) => void }) {
  return (
    <article className="rounded-2xl shadow p-5 bg-white dark:bg-slate-800 border">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold">{post.title}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">{post.excerpt}</p>
          <div className="text-xs text-gray-500 mt-2">Published {timeAgo(post.createdAt)}</div>
          {post.durationSeconds != null && (
            <div className="text-xs text-gray-500">Duration: {formatDuration(post.durationSeconds)}</div>
          )}
        </div>
        <div className="text-right text-xs text-gray-500">
          <div>{post.viewCount} views</div>
          <div>{post.likeCount} likes</div>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <button
          onClick={() => onOpen(post)}
          className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500"
        >
          Read
        </button>
        <ShareButton title={post.title} url={`https://example.com/p/${post.slug}`} />
      </div>
    </article>
  );
}

function ShareButton({ title, url }: { title: string; url: string }) {
  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title, text: title, url });
      } else {
        const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
        window.open(shareUrl, '_blank');
      }
    } catch (e) {
      // user may cancel; ignore
    }
  };
  return (
    <button onClick={share} className="px-3 py-1.5 rounded-lg border hover:bg-gray-50">
      Share
    </button>
  );
}

function Comments({ postId, items, onAdd }: { postId: string; items: Comment[]; onAdd: (c: Comment) => void }) {
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const [name, setName] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const val = inputRef.current?.value?.trim();
    if (!val) return;
    onAdd({ id: crypto.randomUUID(), postId, content: val, authorName: name || undefined, createdAt: new Date().toISOString() });
    if (inputRef.current) inputRef.current.value = '';
  }

  return (
    <section className="mt-6">
      <h4 className="font-semibold mb-2">Comments ({items.length})</h4>
      <form onSubmit={submit} className="space-y-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          className="w-full p-2 border rounded-xl"
        />
        <textarea ref={inputRef} placeholder="Write a comment..." className="w-full p-2 border rounded-xl h-24" />
        <button type="submit" className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white">Post comment</button>
      </form>
      <ul className="mt-4 space-y-3">
        {items.map((c) => (
          <li key={c.id} className="border rounded-xl p-3">
            <div className="text-sm text-gray-500 mb-1">
              {c.authorName || 'Anonymous'} • {timeAgo(c.createdAt)}
            </div>
            <div className="text-sm whitespace-pre-wrap">{c.content}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Subscribe({ onSubscribe }: { onSubscribe: (email: string) => void }) {
  const [email, setEmail] = useState('');
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!email.includes('@')) return alert('Enter a valid email');
        onSubscribe(email);
        setEmail('');
      }}
      className="mt-6 flex gap-2"
    >
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Subscribe for new posts"
        className="flex-1 p-2 border rounded-xl"
      />
      <button className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white">Subscribe</button>
    </form>
  );
}

function SayHi() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  return (
    <section className="mt-10 border rounded-2xl p-5">
      <h3 className="font-semibold text-lg mb-2">Say hi 👋</h3>
      {sent ? (
        <div className="text-emerald-700">Thanks! I\'ll get back to you soon.</div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!message.trim()) return;
            setSent(true);
          }}
          className="space-y-3"
        >
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full p-2 border rounded-xl" />
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your message" className="w-full p-2 border rounded-xl h-28" />
          <button className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white">Send</button>
        </form>
      )}
    </section>
  );
}

function Editor({ onCreate }: { onCreate: (p: Post) => void }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [youtubeId, setYoutubeId] = useState('');
  const [duration, setDuration] = useState<number | ''>('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const s = slugify(title || 'untitled');
    const p: Post = {
      id: crypto.randomUUID(),
      title: title || 'Untitled',
      slug: s,
      excerpt: content.slice(0, 200),
      content,
      createdAt: new Date().toISOString(),
      viewCount: 0,
      likeCount: 0,
      durationSeconds: typeof duration === 'number' ? duration : undefined,
      youtubeId: youtubeId || undefined,
    };
    onCreate(p);
    setTitle('');
    setContent('');
    setYoutubeId('');
    setDuration('');
  }

  return (
    <section className="mt-8 border rounded-2xl p-5">
      <h3 className="font-semibold text-lg mb-2">Create a post (authors)</h3>
      <form onSubmit={submit} className="grid gap-3">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full p-2 border rounded-xl" />
        <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content (markdown or plain)" className="w-full p-2 border rounded-xl h-40" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input value={youtubeId} onChange={(e) => setYoutubeId(e.target.value)} placeholder="YouTube ID (optional)" className="w-full p-2 border rounded-xl" />
          <input
            value={duration}
            onChange={(e) => setDuration(e.target.value === '' ? '' : Math.max(0, Number(e.target.value)))}
            placeholder="Duration (seconds)"
            type="number"
            className="w-full p-2 border rounded-xl"
          />
        </div>
        <button className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white">Publish</button>
      </form>
    </section>
  );
}

function PostModal({ post, onClose, onLike, onView }: { post: Post; onClose: () => void; onLike: () => void; onView: () => void }) {
  useLocalOnce(`view_${post.id}`, onView);
  return (
    <div className="fixed inset-0 z-40 bg-black/50 grid place-items-center p-4" role="dialog" aria-modal="true">
      <div className="max-w-2xl w-full bg-white dark:bg-slate-900 rounded-2xl p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-xl font-semibold">{post.title}</h3>
          <button onClick={onClose} className="px-2 py-1 rounded-lg border">Close</button>
        </div>
        <div className="text-sm text-gray-500 mt-1">Published {timeAgo(post.createdAt)}</div>
        {post.youtubeId || post.uploadUrl ? (
          <div className="mt-4">
            <Video youtubeId={post.youtubeId} uploadUrl={post.uploadUrl} />
          </div>
        ) : null}
        <p className="mt-4 whitespace-pre-wrap leading-7">{post.content}</p>
        <div className="mt-4 flex items-center gap-3 text-sm text-gray-600">
          <span>Views: {post.viewCount}</span>
          <button onClick={onLike} className="px-2 py-1 rounded-lg border hover:bg-gray-50">👍 Like ({post.likeCount})</button>
          <ShareButton title={post.title} url={`https://example.com/p/${post.slug}`} />
        </div>
      </div>
    </div>
  );
}

/** ---------------------- Root Component ---------------------- */
export default function BuildToLast() {
  const [authorMode, setAuthorMode] = useState(false);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [comments, setComments] = useState<Comment[]>([]);
  const [selected, setSelected] = useState<Post | null>(null);

  useEffect(() => {
    // run small runtime tests once in client
    try { runTests(); } catch (e) { console.error(e); }
  }, []);

  const commentMap = useMemo(() => {
    const m = new Map<string, Comment[]>();
    for (const c of comments) {
      if (!m.has(c.postId)) m.set(c.postId, []);
      m.get(c.postId)!.push(c);
    }
    return m;
  }, [comments]);

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900">
      <Header authorMode={authorMode} onToggleAuthor={() => setAuthorMode((s) => !s)} />

      <main className="mx-auto max-w-5xl px-4 py-6">
        <section className="grid gap-4 sm:grid-cols-2">
          {posts.map((p) => (
            <PostCard key={p.id} post={p} onOpen={() => setSelected(p)} />
          ))}
        </section>

        {authorMode && (
          <Editor
            onCreate={(p) => {
              setPosts((prev) => [p, ...prev]);
            }}
          />
        )}

        <SayHi />

        <Subscribe onSubscribe={(email) => alert(`Subscribed: ${email}`)} />
      </main>

      {selected && (
        <PostModal
          post={selected}
          onClose={() => setSelected(null)}
          onLike={() => {
            setPosts((prev) => prev.map((p) => (p.id === selected.id ? { ...p, likeCount: p.likeCount + 1 } : p)));
            setSelected((s) => (s ? { ...s, likeCount: s.likeCount + 1 } : s));
          }}
          onView={() => {
            setPosts((prev) => prev.map((p) => (p.id === selected.id ? { ...p, viewCount: p.viewCount + 1 } : p)));
            setSelected((s) => (s ? { ...s, viewCount: s.viewCount + 1 } : s));
          }}
        />
      )}

      {selected && (
        <div className="mx-auto max-w-2xl px-4">
          <Comments
            postId={selected.id}
            items={commentMap.get(selected.id) || []}
            onAdd={(c) => setComments((prev) => [...prev, c])}
          />
        </div>
      )}

      <footer className="mx-auto max-w-5xl px-4 py-10 text-center text-xs text-gray-500">
        <p>© {new Date().getFullYear()} BuildToLast • Starter UI (client only). Next: wire Supabase + routes.</p>
      </footer>
    </div>
  );
}

/** ---------------------- Integration Notes ----------------------
 * 1) Supabase Auth (Google):
 *    - When you add Supabase, guard <Editor /> behind session state. Only show it for signed-in authors.
 * 2) Views/Likes: replace local increments with POST /api/posts/[id] calling your RPC increment function.
 * 3) Comments: POST to server route that writes to `comments` table, then revalidate.
 * 4) Subscriptions: POST emails to `subscriptions` and trigger email on publish.
 * 5) TTS (Groq): add a server route to synthesize and cache audio per post.
 * 6) Deploy to Vercel: ensure env vars are set; no service role key on the client.
 * --------------------------------------------------------------- */
