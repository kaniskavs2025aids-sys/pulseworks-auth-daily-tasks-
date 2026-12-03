import { useEffect, useState } from 'react'
import { uploadImage } from '../api.js'

export default function Upload() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [url, setUrl] = useState('')

  useEffect(() => {
    if (!file) return setPreview('')
    const objectUrl = URL.createObjectURL(file)
    setPreview(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [file])

  function choose(event) {
    const picked = event.target.files[0]
    setUrl('')
    setError('')
    if (picked && !picked.type.startsWith('image/')) {
      setFile(null)
      setError('Only image files are allowed. Choose a JPG or PNG.')
      return
    }
    setFile(picked || null)
  }

  async function submit(event) {
    event.preventDefault()
    if (!file) return
    setBusy(true)
    setError('')
    try {
      const result = await uploadImage(file)
      setUrl(result.url || result.secure_url || '')
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="narrow">
      <h1>Upload a photo</h1>
      <form onSubmit={submit} className="card">
        <label className="drop">
          <input type="file" accept="image/*" onChange={choose} />
          {preview ? <img src={preview} alt="Selected preview" /> : <span>Choose an image</span>}
        </label>
        <button className="btn primary" disabled={!file || busy}>
          {busy ? 'Uploading…' : 'Upload photo'}
        </button>
      </form>

      {error && <p className="notice error">{error}</p>}
      {url && (
        <div className="notice ok">
          Uploaded. <a href={url} target="_blank" rel="noreferrer">Open image</a>
          <img className="result" src={url} alt="Uploaded" />
        </div>
      )}
    </section>
  )
}
