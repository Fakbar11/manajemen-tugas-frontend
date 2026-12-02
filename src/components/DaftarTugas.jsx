import KartuTugas from './KartuTugas'

function DaftarTugas({ daftar, onHapus }) {
  if (daftar.length === 0) {
    return <p className="kosong">Belum ada data tugas</p>
  }
  return (
    <div className="daftar">
      {daftar.map((tugas) => (
        <KartuTugas
          key={tugas.id}
          judul={tugas.judul}
          mataKuliah={tugas.mataKuliah}
          tenggat={tugas.tenggat}
          onHapus={() => onHapus(tugas.id)}
        />
      ))}
    </div>
  )
}
export default DaftarTugas