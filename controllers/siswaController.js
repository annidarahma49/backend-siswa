const db = require('../config/db');

// READ - Tampil semua siswa
exports.getAll = (req, res) => {
  try {
    db.query('SELECT * FROM siswa', (err, result) => {
      if (err) return res.status(500).json({ message: 'Gagal ambil data' });
      return res.json(result);
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// READ - Tampil 1 siswa berdasarkan kode_siswa
exports.getById = (req, res) => {
  try {
    const { kode_siswa } = req.params;
    db.query('SELECT * FROM siswa WHERE kode_siswa = ?', [kode_siswa], (err, result) => {
      if (err) return res.status(500).json({ message: 'Gagal ambil data' });
      if (result.length === 0) return res.status(404).json({ message: 'Siswa tidak ditemukan' });
      return res.json(result[0]);
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// CREATE - Tambah siswa baru
exports.create = (req, res) => {
  try {
    const { nama_siswa, alamat_siswa, tgl_lahir, jurusan } = req.body;
    if (!nama_siswa) return res.status(400).json({ message: 'Nama wajib diisi' });
    const sql = 'INSERT INTO siswa (nama_siswa, alamat_siswa, tgl_lahir, jurusan) VALUES (?,?,?,?)';
    db.query(sql, [nama_siswa, alamat_siswa, tgl_lahir, jurusan], (err) => {
      if (err) return res.status(500).json({ message: 'Gagal tambah data' });
      return res.json({ message: 'Data berhasil ditambah' });
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// UPDATE - Edit siswa
exports.update = (req, res) => {
  try {
    const { kode_siswa } = req.params;
    const { nama_siswa, alamat_siswa, tgl_lahir, jurusan } = req.body;
    const sql = 'UPDATE siswa SET nama_siswa=?, alamat_siswa=?, tgl_lahir=?, jurusan=? WHERE kode_siswa=?';
    db.query(sql, [nama_siswa, alamat_siswa, tgl_lahir, jurusan, kode_siswa], (err) => {
      if (err) return res.status(500).json({ message: 'Gagal update' });
      return res.json({ message: 'Data berhasil diupdate' });
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// DELETE - Hapus siswa
exports.delete = (req, res) => {
  try {
    const { kode_siswa } = req.params;
    db.query('DELETE FROM siswa WHERE kode_siswa=?', [kode_siswa], (err) => {
      if (err) return res.status(500).json({ message: 'Gagal hapus' });
      return res.json({ message: 'Data berhasil dihapus' });
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};