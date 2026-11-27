class Siswa {
  constructor(kode_siswa, nama_siswa, alamat_siswa, tgl_lahir, jurusan) {
    this.kode_siswa = kode_siswa;
    this.nama_siswa = nama_siswa;
    this.alamat_siswa = alamat_siswa;
    this.tgl_lahir = tgl_lahir;
    this.jurusan = jurusan;
  }
  tampilkan() {
    return `${this.nama_siswa} - ${this.jurusan}`;
  }
}

module.exports = Siswa;