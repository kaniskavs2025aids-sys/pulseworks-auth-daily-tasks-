import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Students from './pages/Students.jsx'
import StudentDetail from './pages/StudentDetail.jsx'
import Upload from './pages/Upload.jsx'

export default function App() {
  return (
    <>
      <header className="bar">
        <NavLink to="/" className="brand">Student Hub</NavLink>
        <nav>
          <NavLink to="/students">Students</NavLink>
          <NavLink to="/upload">Upload photo</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/students" element={<Students />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="*" element={<p className="notice">Page not found.</p>} />
        </Routes>
      </main>
    </>
  )
}
