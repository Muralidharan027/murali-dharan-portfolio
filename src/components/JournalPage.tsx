import { ArrowLeft, BookOpen, FlaskConical, Lightbulb, Pencil, Plus, Telescope, Trash2, Wrench } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { Language } from '../locales'
import { pageLink, paths } from '../routes'
import '../styles/journal.css'

const sections = {
  theories: { title: 'Practical Theories', prompt: 'What do you think will work, and how could you test it?', icon: FlaskConical },
  insights: { title: 'Insights', prompt: 'What did you notice? What would you do differently next time?', icon: Telescope },
  tools: { title: 'Tools', prompt: 'What tool or workflow helped? When would you use it again?', icon: Wrench },
  ideas: { title: 'Ideas', prompt: 'What’s the idea? What’s the smallest first step?', icon: Lightbulb },
} as const

type Section = keyof typeof sections
type Filter = Section | 'all'
type Note = { id: string; title: string; body: string; section: Section }
type Editor = { section: Section; note?: Note }

const sectionKeys = Object.keys(sections) as Section[]
const storageKey = 'murali-journal-notes-v1'

function isSection(value: unknown): value is Section {
  return typeof value === 'string' && Object.hasOwn(sections, value)
}

function readNotes(): Note[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(saved) ? saved.filter((note): note is Note =>
      note && typeof note.id === 'string' && typeof note.title === 'string' &&
      typeof note.body === 'string' && isSection(note.section)) : []
  } catch {
    return []
  }
}

export function JournalPage({ language }: { language: Language }) {
  const [notes, setNotes] = useState(readNotes)
  const [filter, setFilter] = useState<Filter>('all')
  const [editor, setEditor] = useState<Editor | null>(null)
  const [message, setMessage] = useState('')
  const titleInput = useRef<HTMLInputElement>(null)
  const addButton = useRef<HTMLButtonElement>(null)
  const visibleNotes = filter === 'all' ? notes : notes.filter(note => note.section === filter)

  useEffect(() => {
    if (editor) titleInput.current?.focus()
  }, [editor])

  function storeNotes(next: Note[], feedback: string) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setNotes(next)
      setMessage(feedback)
      return true
    } catch {
      setMessage('This browser could not save the change. Check that site storage is available and try again.')
      return false
    }
  }

  function closeEditor() {
    setEditor(null)
    addButton.current?.focus()
  }

  function saveNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!editor) return
    const form = new FormData(event.currentTarget)
    const title = String(form.get('title') ?? '').trim()
    const body = String(form.get('body') ?? '').trim()
    const section = form.get('section')
    if (!title || !body || !isSection(section)) {
      setMessage('Enter a title and a note, and choose a section.')
      return
    }

    const previous = editor.note
    const note = { id: previous?.id ?? crypto.randomUUID(), title, body, section }
    const next = previous ? notes.map(item => item.id === previous.id ? note : item) : [note, ...notes]
    if (storeNotes(next, previous ? 'Note updated.' : 'Note saved.')) {
      if (filter !== 'all') setFilter(section)
      closeEditor()
    }
  }

  function deleteNote(note: Note) {
    if (!window.confirm(`Delete “${note.title}”?`)) return
    if (storeNotes(notes.filter(item => item.id !== note.id), 'Note deleted.')) {
      if (editor?.note?.id === note.id) closeEditor()
      else addButton.current?.focus()
    }
  }

  return (
    <main id="main" className="journal-page" lang="en">
      <div className="journal-wrap">
        <a className="journal-back" href={pageLink(paths.home, language)}><ArrowLeft size={18} aria-hidden="true" /> Home</a>
        <header className="journal-cover">
          <div>
            <h1>My Journal<span aria-hidden="true">.</span></h1>
            <p>A working notebook for what I’m testing, learning, using, and thinking about.</p>
          </div>
          <div className="journal-cover-art" aria-hidden="true"><BookOpen size={78} strokeWidth={1.25} /></div>
        </header>

        <div className="journal-book">
          <aside className="journal-index" aria-label="Notebook index">
            <h2>Index</h2>
            <div className="journal-index-links" role="group" aria-label="Filter notes">
              <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
                <BookOpen aria-hidden="true" /> All notes <span>{notes.length}</span>
              </button>
              {sectionKeys.map(key => {
                const { title, icon: Icon } = sections[key]
                return (
                  <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>
                    <Icon aria-hidden="true" /> {title} <span>{notes.filter(note => note.section === key).length}</span>
                  </button>
                )
              })}
            </div>
            <p className="journal-storage">Notes are saved in this browser and are visible only here.</p>
          </aside>

          <section className="journal-pages" aria-labelledby="journal-section">
            <div className="journal-pages-heading">
              <h2 id="journal-section">{filter === 'all' ? 'All notes' : sections[filter].title}</h2>
              <button ref={addButton} className="journal-primary" type="button" onClick={() => {
                setMessage('')
                setEditor({ section: filter === 'all' ? 'ideas' : filter })
              }}><Plus size={18} aria-hidden="true" /> New note</button>
            </div>
            <p className="journal-status" role="status">{message}</p>
            {editor && (
              <form className="journal-editor" key={editor.note?.id ?? 'new'} onSubmit={saveNote}>
                <h3>{editor.note ? 'Edit note' : 'New note'}</h3>
                <label>Title<input name="title" ref={titleInput} defaultValue={editor.note?.title} maxLength={120} required /></label>
                <label>Section<select name="section" defaultValue={editor.section}>
                  {sectionKeys.map(key => <option key={key} value={key}>{sections[key].title}</option>)}
                </select></label>
                <label>Note<textarea name="body" defaultValue={editor.note?.body} placeholder={sections[editor.section].prompt} rows={6} maxLength={12000} required /></label>
                <div className="journal-editor-actions">
                  <button className="journal-primary" type="submit">Save note</button>
                  <button className="journal-secondary" type="button" onClick={closeEditor}>Cancel</button>
                </div>
              </form>
            )}
            {visibleNotes.length ? (
              <div className="journal-notes">
                {visibleNotes.map(note => (
                  <article className="journal-note" key={note.id}>
                    <div className="journal-note-heading">
                      <div><p className="journal-note-section">{sections[note.section].title}</p><h3>{note.title}</h3></div>
                      <div className="journal-note-actions">
                        <button type="button" aria-label={`Edit ${note.title}`} onClick={() => {
                          setMessage('')
                          setEditor({ section: note.section, note })
                        }}><Pencil size={17} aria-hidden="true" /></button>
                        <button type="button" aria-label={`Delete ${note.title}`} onClick={() => deleteNote(note)}><Trash2 size={17} aria-hidden="true" /></button>
                      </div>
                    </div>
                    <p className="journal-note-body">{note.body}</p>
                  </article>
                ))}
              </div>
            ) : !editor && (
              <div className="journal-empty">
                <BookOpen size={34} strokeWidth={1.3} aria-hidden="true" />
                <h3>{filter === 'all' ? 'Your first page is open' : 'No notes in this section yet'}</h3>
                <p>{filter === 'all' ? 'Start with a thought you want to keep or an idea you want to test.' : sections[filter].prompt}</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}
