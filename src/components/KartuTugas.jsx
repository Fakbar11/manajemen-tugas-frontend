function KartuTugas({ judul, mataKuliah, tenggat, onHapus }) {
  return (
    <div className="kartu">
      <h3>{judul}</h3>
      <p>Mata kuliah: {mataKuliah}</p>
      <p>Tenggat: {tenggat}</p>
      <button onClick={onHapus}>Hapus</button>
    </div>
  )
}
export default KartuTugas