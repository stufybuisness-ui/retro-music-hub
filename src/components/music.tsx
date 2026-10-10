import { useEffect } from 'react';
import { Guitar, Piano, Mic2, Drum, AudioLines, SlidersHorizontal, X, Check, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const instruments = [
  { name: 'Guitar', count: 42, icon: Guitar, color: '', code: 'STRINGS / 01' },
  { name: 'Piano & Keys', count: 36, icon: Piano, color: 'label-mustard', code: 'KEYS / 02' },
  { name: 'Vocals', count: 28, icon: Mic2, color: 'label-paper', code: 'VOICE / 03' },
  { name: 'Drums', count: 24, icon: Drum, color: 'label-olive', code: 'RHYTHM / 04' },
  { name: 'Bass', count: 18, icon: AudioLines, color: 'label-blue', code: 'LOW END / 05' },
  { name: 'Production', count: 32, icon: SlidersHorizontal, color: 'label-mustard', code: 'STUDIO / 06' },
];
export type Lesson = { title: string; instrument: string; level: string; duration: string; description: string; topics: string[] };
export const lessons: Lesson[] = [
  { title: 'The art of the six strings', instrument: 'Guitar', level: 'Beginner', duration: '12 lessons · 2h 40m', description: 'From your first chord to a sound that’s unmistakably yours.', topics: ['Tune up & find your posture', 'Open chords and clean transitions', 'Rhythm, strumming & timing', 'Your first chord progression'] },
  { title: 'Chords that tell a story', instrument: 'Piano & Keys', level: 'Beginner', duration: '10 lessons · 2h 10m', description: 'Build a foundation in keys, harmony, and musical expression.', topics: ['Navigate the keyboard', 'Major & minor triads', 'Voice leading and inversions', 'Write a four-chord piece'] },
  { title: 'Find your natural voice', instrument: 'Vocals', level: 'Beginner', duration: '8 lessons · 1h 50m', description: 'Breathe better, sing freely, and make every note your own.', topics: ['Breath support and posture', 'Gentle vocal warmups', 'Pitch matching and resonance', 'Phrasing with intention'] },
  { title: 'Beyond the pentatonic', instrument: 'Guitar', level: 'Intermediate', duration: '14 lessons · 3h 15m', description: 'Connect the fretboard and turn scales into melodic ideas.', topics: ['Connect five scale positions', 'Target chord tones', 'Bends, slides & vibrato', 'Build a melodic solo'] },
  { title: 'Pocket, pulse & feel', instrument: 'Drums', level: 'Beginner', duration: '10 lessons · 2h 20m', description: 'Lock into the beat with grooves that give a song its heartbeat.', topics: ['Stick grip and rudiments', 'The backbeat', 'Kick and snare coordination', 'Play with a metronome'] },
  { title: 'The low-end language', instrument: 'Bass', level: 'Intermediate', duration: '9 lessons · 2h 05m', description: 'Bridge rhythm and harmony with bass lines that move people.', topics: ['Root and fifth patterns', 'Lock with the kick', 'Walking bass fundamentals', 'Write a supporting bass line'] },
  { title: 'From bedroom to master', instrument: 'Production', level: 'Professional', duration: '16 lessons · 4h 30m', description: 'Shape a release-ready mix, from the first take to the final bounce.', topics: ['Gain staging and session setup', 'EQ and dynamics', 'Space, depth & automation', 'Export and delivery standards'] },
  { title: 'Session-ready guitar', instrument: 'Guitar', level: 'Professional', duration: '12 lessons · 3h 10m', description: 'Build the precision and versatility of a working guitarist.', topics: ['Read chord charts', 'Play to a click', 'Craft tones for a mix', 'Prepare for a studio session'] },
];
export function Vinyl({ icon: Icon = AudioLines, color = '' }: { icon?: typeof Guitar; color?: string }) {
  return <div className={`vinyl ${color}`} aria-hidden="true"><div className="record-label"><Icon strokeWidth={1.5} /></div></div>;
}
export function LessonModal({ lesson, onClose, started, onStart }: { lesson: Lesson; onClose: () => void; started: boolean; onStart: () => void }) {
  useEffect(() => { const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); }; document.addEventListener('keydown', handler); const old = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { document.removeEventListener('keydown', handler); document.body.style.overflow = old; }; }, [onClose]);
  return <div className="modal-backdrop" onClick={onClose}><section className="lesson-modal" role="dialog" aria-modal="true" aria-labelledby="lesson-title" onClick={e => e.stopPropagation()}><Button autoFocus className="modal-close" variant="ghost" size="icon" onClick={onClose} aria-label="Close lesson"><X /></Button><span className="eyebrow">{lesson.instrument} / {lesson.level}</span><h2 id="lesson-title">{lesson.title}</h2><p>{lesson.description}</p><ol className="curriculum">{lesson.topics.map((topic, i) => <li key={topic}><span>0{i + 1}</span>{topic}</li>)}</ol><Button variant="record" onClick={onStart}>{started ? <><Check /> Added to your learning queue</> : <>Add to my learning queue <ArrowUpRight /></>}</Button><p className="fine-print">Curriculum preview · Full lesson recordings are not available yet.</p></section></div>;
}