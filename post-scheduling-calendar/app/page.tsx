'use client'

import { useMemo, useState } from 'react'
import {
  Bell,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  FileText,
  Filter,
  Grid2X2,
  Camera,
  LayoutDashboard,
  List,
  MessageCircle,
  MoreHorizontal,
  Pencil,
  Play,
  Plus,
  Search,
  Settings2,
  Sparkles,
  Trash2,
  Video,
  X,
} from 'lucide-react'

type Platform = 'Instagram' | 'X' | 'YouTube' | 'TikTok'
type Status = 'Scheduled' | 'Draft' | 'Published'
type Post = { id: number; day: number; time: string; title: string; platform: Platform; status: Status; color: string }

const initialPosts: Post[] = [
  { id: 1, day: 2, time: '09:00 AM', title: 'The creator economy is changing.', platform: 'Instagram', status: 'Scheduled', color: 'rose' },
  { id: 2, day: 4, time: '01:30 PM', title: 'Three ways to make your content work harder.', platform: 'X', status: 'Scheduled', color: 'sky' },
  { id: 3, day: 7, time: '11:00 AM', title: 'Behind the scenes: our new studio.', platform: 'YouTube', status: 'Draft', color: 'amber' },
  { id: 4, day: 9, time: '08:45 AM', title: 'Small teams. Big ideas. No limits.', platform: 'Instagram', status: 'Scheduled', color: 'violet' },
  { id: 5, day: 12, time: '03:00 PM', title: 'A quick note from the team.', platform: 'X', status: 'Published', color: 'emerald' },
  { id: 6, day: 15, time: '10:00 AM', title: 'Your weekly dose of inspiration.', platform: 'TikTok', status: 'Scheduled', color: 'orange' },
  { id: 7, day: 18, time: '12:15 PM', title: 'What we learned launching in public.', platform: 'Instagram', status: 'Scheduled', color: 'pink' },
  { id: 8, day: 22, time: '09:30 AM', title: 'New month, new momentum.', platform: 'YouTube', status: 'Draft', color: 'blue' },
  { id: 9, day: 25, time: '04:00 PM', title: 'Community spotlight: meet Maya.', platform: 'X', status: 'Scheduled', color: 'indigo' },
]

const platformIcon = (platform: Platform) => {
  const props = { 'aria-hidden': true, className: 'size-3.5' }
  if (platform === 'Instagram') return <Camera {...props} />
  if (platform === 'YouTube') return <Play {...props} />
  if (platform === 'TikTok') return <Video {...props} />
  return <MessageCircle {...props} />
}

const colorClasses: Record<string, string> = {
  rose: 'border-l-rose-400 bg-rose-50/80', sky: 'border-l-sky-400 bg-sky-50/80', amber: 'border-l-amber-400 bg-amber-50/80', violet: 'border-l-violet-400 bg-violet-50/80', emerald: 'border-l-emerald-400 bg-emerald-50/80', orange: 'border-l-orange-400 bg-orange-50/80', pink: 'border-l-pink-400 bg-pink-50/80', blue: 'border-l-blue-400 bg-blue-50/80', indigo: 'border-l-indigo-400 bg-indigo-50/80',
}

export default function Page() {
  const [posts, setPosts] = useState(initialPosts)
  const [month, setMonth] = useState(5)
  const [view, setView] = useState('Month')
  const [filter, setFilter] = useState<'All' | Platform>('All')
  const [selected, setSelected] = useState<Post | null>(null)
  const [composerDay, setComposerDay] = useState<number | null>(null)
  const [draggedId, setDraggedId] = useState<number | null>(null)
  const monthName = month === 5 ? 'June 2025' : month < 5 ? 'May 2025' : 'July 2025'
  const days = Array.from({ length: 35 }, (_, index) => index - 0)
  const filtered = useMemo(() => filter === 'All' ? posts : posts.filter((post) => post.platform === filter), [posts, filter])

  function shiftMonth(direction: number) { setMonth(Math.max(4, Math.min(6, month + direction))) }
  function createPost() { setPosts((current) => [...current, { id: Date.now(), day: composerDay || 1, time: '09:00 AM', title: 'A fresh idea worth sharing.', platform: 'Instagram', status: 'Draft', color: 'violet' }]); setComposerDay(null) }
  function dropOnDay(day: number) { if (draggedId) setPosts((current) => current.map((post) => post.id === draggedId ? { ...post, day } : post)); setDraggedId(null) }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-60 flex-col border-r border-border bg-card lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-border px-6"><div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Sparkles className="size-4" /></div><span className="font-semibold tracking-tight">Loomly</span></div>
        <nav className="flex flex-1 flex-col gap-1 p-4 text-sm"><NavItem icon={<LayoutDashboard />} label="Overview" /><NavItem active icon={<CalendarDays />} label="Calendar" /><NavItem icon={<FileText />} label="Content library" /><NavItem icon={<Grid2X2 />} label="Analytics" /><div className="mt-8 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Workspace</div><NavItem icon={<Settings2 />} label="Settings" /><NavItem icon={<CircleHelp />} label="Help center" /></nav>
        <div className="border-t border-border p-4"><div className="flex items-center gap-3 rounded-lg p-2"><div className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">AM</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">Alex Morgan</p><p className="truncate text-xs text-muted-foreground">Personal workspace</p></div><MoreHorizontal className="size-4 text-muted-foreground" /></div></div>
      </aside>

      <main className="lg:pl-60">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-border bg-background/95 px-5 backdrop-blur md:px-8"><div className="flex items-center gap-3"><button className="rounded-md p-2 text-muted-foreground hover:bg-muted lg:hidden" aria-label="Open menu"><List className="size-5" /></button><div><p className="text-xs text-muted-foreground">Workspace / Planning</p><h1 className="text-lg font-semibold tracking-tight">Content calendar</h1></div></div><div className="flex items-center gap-2"><button className="hidden rounded-md p-2 text-muted-foreground hover:bg-muted sm:block" aria-label="Search"><Search className="size-4" /></button><button className="rounded-md p-2 text-muted-foreground hover:bg-muted" aria-label="Notifications"><Bell className="size-4" /></button><button onClick={() => setComposerDay(1)} className="flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:opacity-90"><Plus className="size-4" /> <span className="hidden sm:inline">New post</span></button></div></header>

        <div className="mx-auto max-w-[1500px] p-5 md:p-8">
          <section className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-end"><div><p className="mb-2 text-sm font-medium text-primary">Tuesday, June 17, 2025</p><h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Plan your next big thing.</h2><p className="mt-2 text-sm text-muted-foreground">Keep your audience engaged with a steady rhythm of great content.</p></div><div className="flex items-center gap-2"><div className="flex items-center rounded-lg border border-border bg-card p-1"><button onClick={() => setView('Month')} className={`rounded-md px-3 py-1.5 text-xs font-medium ${view === 'Month' ? 'bg-muted text-foreground' : 'text-muted-foreground'}`}>Month</button><button onClick={() => setView('Week')} className={`rounded-md px-3 py-1.5 text-xs font-medium ${view === 'Week' ? 'bg-muted text-foreground' : 'text-muted-foreground'}`}>Week</button><button onClick={() => setView('List')} className={`rounded-md px-3 py-1.5 text-xs font-medium ${view === 'List' ? 'bg-muted text-foreground' : 'text-muted-foreground'}`}>List</button></div><button className="rounded-lg border border-border p-2 text-muted-foreground hover:bg-muted" aria-label="Filter"><Filter className="size-4" /></button></div></section>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_280px]">
            <section className="min-w-0 rounded-xl border border-border bg-card shadow-sm"><div className="flex flex-col gap-4 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-2"><button onClick={() => shiftMonth(-1)} className="rounded-md p-1.5 hover:bg-muted" aria-label="Previous month"><ChevronLeft className="size-4" /></button><h3 className="min-w-28 text-center text-sm font-semibold">{monthName}</h3><button onClick={() => shiftMonth(1)} className="rounded-md p-1.5 hover:bg-muted" aria-label="Next month"><ChevronRight className="size-4" /></button><button onClick={() => setMonth(5)} className="ml-1 rounded-md border border-border px-2.5 py-1 text-xs font-medium hover:bg-muted">Today</button></div><div className="flex items-center gap-2 overflow-x-auto"><select value={filter} onChange={(event) => setFilter(event.target.value as 'All' | Platform)} className="rounded-md border border-border bg-background px-2.5 py-1.5 text-xs outline-none"><option>All</option><option>Instagram</option><option>X</option><option>YouTube</option><option>TikTok</option></select><span className="hidden text-xs text-muted-foreground sm:inline">9 posts scheduled</span></div></div>
              {view === 'List' ? <PostList posts={filtered} onSelect={setSelected} /> : <div className="overflow-x-auto"><div className="min-w-[720px]"><div className="grid grid-cols-7 border-b border-border bg-muted/30">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((day) => <div key={day} className="px-3 py-2.5 text-center text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{day}</div>)}</div><div className="grid grid-cols-7">{days.map((cell) => { const day = cell + 1; const isOutside = day > 30; const dayPosts = filtered.filter((post) => post.day === day); return <div key={cell} onDragOver={(event) => event.preventDefault()} onDrop={() => dropOnDay(day)} onClick={() => !isOutside && setComposerDay(day)} className={`min-h-32 border-b border-r border-border p-2 transition-colors hover:bg-muted/30 ${isOutside ? 'bg-muted/10' : 'cursor-pointer'}`}><div className={`mb-2 flex size-6 items-center justify-center rounded-full text-xs ${day === 17 ? 'bg-primary font-semibold text-primary-foreground' : isOutside ? 'text-muted-foreground/40' : 'text-muted-foreground'}`}>{isOutside ? day - 30 : day}</div><div className="flex flex-col gap-1">{dayPosts.map((post) => <button key={post.id} draggable onDragStart={(event) => { event.stopPropagation(); setDraggedId(post.id) }} onClick={(event) => { event.stopPropagation(); setSelected(post) }} className={`group w-full rounded-md border-l-2 p-2 text-left transition hover:shadow-sm ${colorClasses[post.color]}`}><div className="flex items-center justify-between gap-1"><span className="flex items-center gap-1 text-[10px] font-medium text-foreground/70">{platformIcon(post.platform)} {post.time}</span>{post.status === 'Draft' && <span className="rounded bg-background/70 px-1 text-[9px] text-muted-foreground">Draft</span>}</div><p className="mt-1 line-clamp-2 text-[11px] font-medium leading-4 text-foreground">{post.title}</p></button>)}</div></div> })}</div></div></div>}
            </section>

            <aside className="h-fit rounded-xl border border-border bg-card shadow-sm"><div className="flex items-center justify-between border-b border-border p-4"><div><h3 className="text-sm font-semibold">Upcoming posts</h3><p className="mt-0.5 text-xs text-muted-foreground">Next 7 days</p></div><button className="text-xs font-medium text-primary hover:underline">View all</button></div><div className="flex flex-col divide-y divide-border">{posts.filter((post) => post.day >= 17).slice(0, 5).map((post) => <button key={post.id} onClick={() => setSelected(post)} className="flex gap-3 p-4 text-left hover:bg-muted/30"><div className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md ${colorClasses[post.color]}`}>{platformIcon(post.platform)}</div><div className="min-w-0"><p className="truncate text-xs font-medium">{post.title}</p><div className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground"><Clock3 className="size-3" /> Jun {post.day} at {post.time}</div></div></button>)}</div><div className="border-t border-border p-4"><button onClick={() => setComposerDay(17)} className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-border py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"><Plus className="size-3.5" /> Add to calendar</button></div></aside>
          </div>
        </div>
      </main>

      {(selected || composerDay) && <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 p-4" onClick={() => { setSelected(null); setComposerDay(null) }}><div role="dialog" aria-modal="true" aria-label={selected ? 'Edit scheduled post' : 'Create new post'} onClick={(event) => event.stopPropagation()} className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl"><div className="mb-5 flex items-center justify-between"><div><p className="text-xs font-medium text-primary">{selected ? 'Scheduled post' : 'New content'}</p><h2 className="mt-1 text-xl font-semibold">{selected ? 'Edit post' : 'Create a post'}</h2></div><button onClick={() => { setSelected(null); setComposerDay(null) }} className="rounded-md p-1.5 text-muted-foreground hover:bg-muted" aria-label="Close"><X className="size-4" /></button></div><label className="flex flex-col gap-2 text-sm font-medium">Post copy<textarea defaultValue={selected?.title || ''} placeholder="What do you want to share?" className="min-h-28 resize-none rounded-lg border border-input bg-background p-3 text-sm font-normal outline-none ring-offset-background focus:ring-2 focus:ring-ring" /></label><div className="mt-4 grid grid-cols-2 gap-3"><label className="flex flex-col gap-2 text-sm font-medium">Platform<select defaultValue={selected?.platform || 'Instagram'} className="rounded-lg border border-input bg-background px-3 py-2 text-sm font-normal outline-none"><option>Instagram</option><option>X</option><option>YouTube</option><option>TikTok</option></select></label><label className="flex flex-col gap-2 text-sm font-medium">Date<input type="date" defaultValue={`2025-06-${String(selected?.day || composerDay || 17).padStart(2, '0')}`} className="rounded-lg border border-input bg-background px-3 py-2 text-sm font-normal outline-none" /></label></div><div className="mt-6 flex items-center justify-between"><button className="flex items-center gap-2 text-xs font-medium text-destructive hover:underline"><Trash2 className="size-3.5" /> Delete draft</button><div className="flex gap-2"><button onClick={() => { setSelected(null); setComposerDay(null) }} className="rounded-md border border-border px-3 py-2 text-sm font-medium hover:bg-muted">Cancel</button><button onClick={() => { if (!selected) createPost(); setSelected(null); setComposerDay(null) }} className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">{selected ? 'Save changes' : 'Save draft'}</button></div></div></div></div>}
    </div>
  )
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) { return <button className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${active ? 'bg-muted font-medium text-foreground' : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'}`}>{icon}<span>{label}</span></button> }
function PostList({ posts, onSelect }: { posts: Post[]; onSelect: (post: Post) => void }) { return <div className="divide-y divide-border">{posts.map((post) => <button key={post.id} onClick={() => onSelect(post)} className="flex w-full items-center gap-4 p-4 text-left hover:bg-muted/30"><div className={`flex size-10 items-center justify-center rounded-md ${colorClasses[post.color]}`}>{platformIcon(post.platform)}</div><div className="min-w-0 flex-1"><p className="font-medium">{post.title}</p><p className="mt-1 text-xs text-muted-foreground">June {post.day}, 2025 at {post.time} · {post.platform}</p></div><Pencil className="size-4 text-muted-foreground" /></button>)}</div>}
