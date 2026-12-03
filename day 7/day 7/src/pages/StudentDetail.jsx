import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getStudent } from '../api.js'

export default function StudentDetail() {
  const { id } = useParams()
  const [student, setStudent] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    setStudent(null)
    setError('')
    getStudent(id)
      .then(setStudent)
      .catch((e) => setError(e.status === 404 ? 'Student not found.' : e.message))
  }, [id])

  return (
    <section>
      <Link to="/students" className="back">Back to students</Link>
      {error && <p className="notice error">{error}</p>}
      {!student && !error && <p className="notice">Loading…</p>}
      {student && (
        <article className="profile">
          <span className="avatar big">{student.name[0]}</span>
          <h1>{student.name}</h1>
          <dl>
            <dt>Student ID</dt>
            <dd>{student.id}</dd>
            <dt>Email</dt>
            <dd><a href={`mailto:${student.email}`}>{student.email}</a></dd>
          </dl>
        </article>
      )}
    </section>
  )
}
