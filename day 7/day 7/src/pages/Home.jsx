import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getStudents } from '../api.js'

export default function Home() {
  const [count, setCount] = useState(null)
  const [offline, setOffline] = useState(false)

  useEffect(() => {
    getStudents()
      .then((list) => setCount(list.length))
      .catch(() => setOffline(true))
  }, [])

  return (
    <section className="hero">
      <h1>Every student, one page away.</h1>
      <p className="lead">
        Browse the student directory and upload profile photos to the cloud.
      </p>
      <div className="actions">
        <Link className="btn primary" to="/students">View students</Link>
        <Link className="btn" to="/upload">Upload a photo</Link>
      </div>
      <p className="status">
        {offline
          ? 'Cannot reach the server. Start the backend and refresh.'
          : count === null
          ? 'Connecting to the server…'
          : `${count} students on record`}
      </p>
    </section>
  )
}
