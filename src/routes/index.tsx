import { createFileRoute } from "@tanstack/react-router";
import { useState } from 'react';
import { ArrowUpRight, ArrowRight, Check, Clock3, Disc3, Search, Star, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { instruments, lessons, Vinyl, LessonModal, type Lesson } from '@/components/music';
import studio from '@/assets/studio.jpg';
export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: 'Learn — STUC MUSIC' }, { name: 'description', content: 'Find your instrument and explore professional music lesson curricula, from your first chord to studio-ready skills.' }, { property: 'og:title', content: 'Learn — STUC MUSIC' }, { property: 'og:description', content: 'Find your groove. Build your sound with vinyl-inspired music learning.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Index,
});
function Index() {
  const [instrument, setInstrument] = useState('');
  const [level, setLevel] = useState('All levels');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Lesson | null>(null);
  const [queue, setQueue] = useState<string[]>([]);
  const visible = lessons.filter(l => (!instrument || l.instrument === instrument) && (level === 'All levels' || l.level === level) && `${l.title} ${l.instrument}`.toLowerCase().includes(search.toLowerCase()));
  return <main><div className="eyebrow"><span className="dot" /> THE SCHOOL OF SOUND <span className="ml-auto">VOL. 001 — SIDE A</span></div>
    <section className="intro"><h1>Find your groove.<br /><em>Build your sound.</em></h1><div className="intro-copy">A little curiosity. A lot of practice.<br />Your next chapter in music starts here.<span>DROP THE NEEDLE. PICK YOUR PATH. ↘</span></div></section>
    <div className="rule-heading"><h2><span className="small-index">01</span> PICK YOUR INSTRUMENT</h2><span className="small-note">SIX WAYS IN. ENDLESS POSSIBILITIES.</span></div>
    <div className="instrument-grid">{instruments.map((item, i) => <Button key={item.name} variant="ghost" className={`instrument-tile ${instrument === item.name ? 'selected' : ''}`} onClick={() => setInstrument(instrument === item.name ? '' : item.name)} aria-pressed={instrument === item.name}><span className="tile-top"><span>{item.code}</span><span>33⅓</span></span><Vinyl icon={item.icon} color={item.color} /><span className="instrument-name">{item.name}</span><span className="instrument-count">{item.count} LESSONS · SIDE {String.fromCharCode(65+i)}</span><span className="tile-arrow">{instrument === item.name ? <Check size={13} /> : <ArrowUpRight size={13} />}</span></Button>)}</div>
    <section className="featured"><div className="feature-photo"><img src={studio} width={1536} height={1024} alt="A musician practicing electric guitar beside an upright piano in an analog studio" /><span className="photo-caption">THE FIRST PRESSING / GUITAR</span></div><div className="feature-info"><div className="eyebrow"><Star size={12} /> THIS WEEK’S FEATURED LESSON</div><div className="seal">ALL GREAT<br />SOUNDS<br />START HERE</div><h2>The art of the<br />six strings.</h2><p>From your first chord to your first original.<br />Make the guitar an extension of you.</p><div className="feature-bottom"><Button variant="record" onClick={() => setSelected(lessons[0])}><Play size={13} /> GET IN THE GROOVE <ArrowUpRight /></Button><span>12 LESSONS<br />BEGINNER FRIENDLY</span></div></div></section>
    <div className="rule-heading"><h2><span className="small-index">02</span> HEAVY ROTATION</h2><span className="small-note">POPULAR LESSONS. TIMELESS SKILLS.</span></div>
    <div className="lesson-toolbar"><div className="filters">{['All levels','Beginner','Intermediate','Professional'].map(item => <Button key={item} variant="ghost" className={`filter-button ${level === item ? 'is-active' : ''}`} onClick={() => setLevel(item)} aria-pressed={level === item}>{item.toUpperCase()}</Button>)}</div><label className="search-box"><Search size={13} /><input aria-label="Search lessons" placeholder="Find your sound..." value={search} onChange={e => setSearch(e.target.value)} /></label></div>
    <div className="lessons-grid">{visible.slice(0, 6).map((lesson, i) => <article className="lesson-card" key={lesson.title}><div className="lesson-card-top"><span>{lesson.instrument.toUpperCase()} / {lesson.level.toUpperCase()}</span><Disc3 size={15} /></div><h3>{lesson.title}</h3><p>{lesson.description}</p><div className="lesson-card-bottom"><span><Clock3 size={11} />{lesson.duration.toUpperCase()}</span><Button variant="ghost" size="icon" aria-label={`View ${lesson.title}`} onClick={() => setSelected(lesson)}><ArrowRight size={16} /></Button></div></article>)}</div>
    {!visible.length && <p className="empty-results">No lessons in this groove yet. Try a different instrument or level.</p>}
    {selected && <LessonModal lesson={selected} onClose={() => setSelected(null)} started={queue.includes(selected.title)} onStart={() => setQueue(prev => prev.includes(selected.title) ? prev : [...prev, selected.title])} />}
  </main>;
}
