const mysql = require('mysql2');
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '1q2w3e4r5t6y',
  database: 'dbsiswa'
});
db.connect((err) => {
  if (err) console.log('Koneksi gagal: ' + err.message);
  else console.log('Koneksi database berhasil');
});

module.exports = db;