import { useState } from 'react'

function FormTambahTugas({ onTambah }) {
  const [judul, setJudul] = useState('')
  const [mataKuliah, setMataKuliah] = useState('')
  const [tenggat, setTenggat] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!judul.trim() || !mataKuliah.trim() || !tenggat) return
    onTambah({ judul, mataKuliah, tenggat })
    setJudul('')
    setMataKuliah('')
    setTenggat('')
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input placeholder="Judul tugas" value={judul} onChange={(e) => setJudul(e.target.value)} />
      <input placeholder="Mata kuliah" value={mataKuliah} onChange={(e) => setMataKuliah(e.target.value)} />
      <input type="date" value={tenggat} onChange={(e) => setTenggat(e.target.value)} />
      <button type="submit">Tambah</button>
    </form>
  )
}
export default FormTambahTugas