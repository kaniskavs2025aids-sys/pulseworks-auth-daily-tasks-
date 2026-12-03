import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getStudents } from '../api.js'

export default function Students() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')

  useEffect(() => {
    getStudents()
      .then(setStudents)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return students
    return students.filter(
      (s) => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)
    )
  }, [students, query])

  return (
    <section>
      <h1>Students</h1>
      <input
        className="search"
        type="search"
        placeholder="Search by name or email"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search students"
      />

      {loading && <p className="notice">Loading students…</p>}
      {error && <p className="notice error">{error}. Check that the backend is running.</p>}
      {!loading && !error && shown.length === 0 && (
        <p className="notice">No students match “{query}”. Try a different name.</p>
      )}

      <ul className="list">
        {shown.map((s) => (
          <li key={s.id}>
            <Link to={`/students/${s.id}`} className="row">
              <span className="avatar">{s.name[0]}</span>
              <span>
                <strong>{s.name}</strong>
                <small>{s.email}</small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
