import { useState } from 'react'
import Header from './components/Header'
import RingkasanTugas from './components/RingkasanTugas'
import FormTambahTugas from './components/FormTambahTugas'
import DaftarTugas from './components/DaftarTugas'
import './App.css'

const dataAwal = [
  { id: 1, judul: 'Kerjakan tugas React dasar', mataKuliah: 'Pemrograman Web', tenggat: '2026-12-05' },
  { id: 2, judul: 'Revisi dokumen SRS aplikasi RT', mataKuliah: 'Perangkat Bergerak', tenggat: '2026-12-08' },
  { id: 3, judul: 'Latihan query JOIN dan subquery', mataKuliah: 'Basis Data', tenggat: '2026-12-10' },
]

function App() {
  const [daftarTugas, setDaftarTugas] = useState(dataAwal)

  const tambahTugas = (tugasBaru) => {
    setDaftarTugas([...daftarTugas, { id: Date.now(), ...tugasBaru }])
  }

  const hapusTugas = (id) => {
    setDaftarTugas(daftarTugas.filter((t) => t.id !== id))
  }

  return (
    <div className="app">
      <Header judul="Manajemen Tugas Kuliah" subjudul="Catat dan pantau semua tugas semestermu" />
      <RingkasanTugas jumlah={daftarTugas.length} />
      <FormTambahTugas onTambah={tambahTugas} />
      <DaftarTugas daftar={daftarTugas} onHapus={hapusTugas} />
    </div>
  )
}
export default App