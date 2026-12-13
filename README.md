# Tools Administrasi Sekolah — Demo

Kumpulan tool administrasi sekolah Indonesia. Setiap tool satu file HTML mandiri: data tersimpan lokal di browser (localStorage), tanpa server, dokumen siap cetak F4 (215×330 mm).

**Versi all-in-one:** `tools-sekolah-all-in-one.html` (848.069 byte) — sembilan tool tertanam dalam satu file plus tautan Laporan Dana BOS; buka file itu saja, pilih tool dari menu, berjalan offline. Sarpras belum termasuk di versi satu-file ini.

**Import data:** tool mendukung import XLSX/CSV dengan deteksi baris header, pemetaan alias nama kolom, dan pratinjau sebelum simpan — termasuk preset ekspor Dapodik (Daftar PD/GTK) dan SLiMS untuk Perpustakaan. Kolom sensitif (NIK, data orang tua) tidak disimpan. File `.xls` lama tidak didukung; simpan sebagai `.xlsx` atau CSV.

| No | Tool | File | Isi |
|---|---|---|---|
| 1 | Perangkat Pembelajaran | `perangkat-pembelajaran.html` | TP/JP/KKTP, Prota/Promes otomatis, Modul Ajar, jurnal, analisis hasil belajar |
| 2 | Absensi Guru & Siswa | `absensi.html` | Grid absensi, rekap S/I/A, jurnal kelas, surat izin/sakit |
| 3 | Administrasi TU | `administrasi-tu.html` | Register siswa, agenda surat, generator surat, mutasi, rekap |
| 4 | Laporan Dana BOS (SPJ BOSP) | tautan eksternal | Demo terpisah: https://envystilllearning.github.io/spj-bosp-demo/ |
| 6 | Waka Kurikulum | `waka-kurikulum.html` | Master guru/mapel/rombel, pembagian tugas, beban JP konfigurabel, deteksi bentrok, SK pembagian tugas |
| 7 | Kepala Sekolah | `kepala-sekolah.html` | RKJM/RKT, supervisi guru konfigurabel, indeks bukti akreditasi/PKKS, rapat & notulen |
| 8 | Wali Kelas | `wali-kelas.html` | Rombel, rekap kehadiran S/I/A, leger nilai, catatan wali/kunjungan rumah, kokurikuler |
| 9 | Perpustakaan | `perpustakaan.html` | Katalog judul ≠ eksemplar, anggota, sirkulasi pinjam/kembali/perpanjang, denda konfigurabel, label & kartu anggota |
| 10 | Laboratorium | `laboratorium.html` | Inventaris alat & bahan, kartu stok dari transaksi, alarm stok minimum, peminjaman alat, jadwal anti-bentrok, jurnal |
| 11 | Tabungan Siswa | `tabungan.html` | Setor/tarik, saldo, rekap kelas, kartu tabungan, BA serah terima |

Nomor 5 (Sarpras) menyusul di halaman demo ini; aplikasinya sudah dibangun terpisah (v4), bukan versi satu-file di paket ini.

Semua demo berisi DATA CONTOH. Format dokumen GENERIK-WAJAR (praktik umum), bisa disesuaikan sekolah. Backup/restore JSON tersedia di tiap tool.
