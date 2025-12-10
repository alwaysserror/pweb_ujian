import { useState } from "react";
import "./App.css";

function App() {
  const [mahasiswa, setMahasiswa] = useState([
    { id: 1, nama: "Iqbal", jurusan: "Informatika" },
    { id: 2, nama: "Siti", jurusan: "Sistem Informasi" },
  ]);

  // state form
  const [nama, setNama] = useState("");
  const [jurusan, setJurusan] = useState("");

  // untuk edit
  const [editId, setEditId] = useState(null);

  // reset form
  const resetForm = () => {
    setNama("");
    setJurusan("");
    setEditId(null);
  };

  // create atau update
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nama.trim() || !jurusan.trim()) {
      alert("Nama dan jurusan tidak boleh kosong!");
      return;
    }

    if (editId === null) {
      // create
      const newItem = {
        id: Date.now(), 
        nama,
        jurusan,
      };
      setMahasiswa([...mahasiswa, newItem]);
    } else {
      // ngeupdate
      const updated = mahasiswa.map((m) =>
        m.id === editId ? { ...m, nama, jurusan } : m
      );
      setMahasiswa(updated);
    }

    resetForm();
  };

  // buat delete
  const handleDelete = (id) => {
    if (!confirm("Yakin mau hapus data ini?")) return;
    setMahasiswa(mahasiswa.filter((m) => m.id !== id));
  };

  // masuk ke mode edit
  const handleEdit = (m) => {
    setEditId(m.id);
    setNama(m.nama);
    setJurusan(m.jurusan);
  };

  return (
    <div className="container">
      <h1>Data Mahasiswa</h1>

      <form className="form" onSubmit={handleSubmit}>
        <h2>{editId === null ? "Tambah Mahasiswa" : "Edit Mahasiswa"}</h2>

        <label>
          Nama
          <input
            type="text"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Masukkan nama"
          />
        </label>

        <label>
          Jurusan
          <input
            type="text"
            value={jurusan}
            onChange={(e) => setJurusan(e.target.value)}
            placeholder="Masukkan jurusan"
          />
        </label>

        <div className="form-buttons">
          <button type="submit" className="btn-success">
            {editId === null ? "Simpan" : "Update"}
          </button>
          {editId !== null && (
            <button type="button" className="btn-secondary" onClick={resetForm}>
              Batal
            </button>
          )}
        </div>
      </form>

      <h2>Daftar Mahasiswa</h2>
      {mahasiswa.length === 0 ? (
        <p>Tidak ada data.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Jurusan</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {mahasiswa.map((m, index) => (
              <tr key={m.id}>
                <td>{index + 1}</td>
                <td>{m.nama}</td>
                <td>{m.jurusan}</td>
                <td>
                  <button onClick={() => handleEdit(m)}>Edit</button>
                  <button
                    className="btn-danger"
                    onClick={() => handleDelete(m.id)}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
