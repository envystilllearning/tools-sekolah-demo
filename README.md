# Tools Administrasi Sekolah — Paket All-in-One (Demo Terbatas)

Sebelas tool administrasi sekolah terintegrasi dalam **satu file HTML** mandiri:
data tersimpan lokal di browser perangkat sendiri (localStorage), tanpa server,
berjalan offline, dokumen siap cetak F4 (215×330 mm).

## Isi paket

| File | Isi |
|---|---|
| `index.html` | Etalase paket: daftar 11 tool, harga, dan tombol buka/unduh demo |
| `tools-sekolah-all-in-one.html` | Aplikasi all-in-one (±1,2 MB): 11 tool + gate kode akses |
| `README.md` | Dokumen ini |

Sebelas tool di dalam all-in-one: Perangkat Pembelajaran, Absensi Guru & Siswa,
Administrasi TU, Laporan Dana BOS, Sarpras, Waka Kurikulum, Kepala Sekolah,
Wali Kelas, Perpustakaan, Laboratorium, dan Tabungan Siswa. Profil sekolah dan
data master (siswa/guru/rombel) dipakai bersama antar-tool; impor data master
dari XLSX/CSV (termasuk ekspor Dapodik) dengan pratinjau pemetaan kolom; backup
gabungan satu file JSON untuk seluruh tool.

## Cara buka

Buka `index.html` lalu klik **Buka Demo All-in-One**, atau buka langsung
`tools-sekolah-all-in-one.html` di browser (laptop/HP). Tidak perlu instal dan
tidak perlu internet sesudah file ada di perangkat.

## Mode demo vs aktivasi

- **Mode demo (gratis, tanpa kode):** semua 11 tool bisa dicoba dengan data
  contoh, ada watermark DEMO. Yang terkunci: edit profil bersama, impor data
  master, dan backup/restore gabungan.
- **Aktivasi:** kode akses diterbitkan penjual atas nama pembeli untuk
  **2 perangkat**. Aktivasi sekali per perangkat, sesudah itu aplikasi berjalan
  offline penuh, watermark hilang, dan ketiga fitur penghubung di atas terbuka.

## Harga

Promo **Rp300.000** (coret Rp450.000), sekali bayar — bukan langganan.

## Batas jujur

- Demo berisi **DATA CONTOH**; ganti dengan data sekolah Anda sendiri.
- Format dokumen mengikuti praktik umum administrasi sekolah
  (**generik-wajar**) dan dapat disesuaikan. Paket ini **pendamping** kerja
  administrasi, **bukan pengganti** Dapodik, e-Rapor, ARKAS, SLiMS, atau
  platform resmi lainnya.
- Data tersimpan hanya di browser perangkat sendiri dan tidak dikirim ke
  server mana pun. Konsekuensinya: menghapus data browser / ganti perangkat
  tanpa backup berarti data hilang — gunakan backup gabungan sesudah aktivasi.
- Kolom sensitif (NIK, data orang tua) tidak disimpan saat impor. File `.xls`
  lama tidak didukung; simpan sebagai `.xlsx` atau CSV.

## Catatan publish (internal)

Paket ini **belum diupload ke mana pun**. Publish berikutnya ke GitHub Pages
membutuhkan kode 2FA GitHub segar dari user (authenticator), dan repo demo lama
(`envystilllearning/tools-sekolah-demo`) saat ini berisi versi gratis lengkap
(10 tool satuan + all-in-one lama tanpa gate). Keputusan user: isi repo lama
diganti paket demo terbatas ini — etalase + all-in-one bergate saja, tanpa file
tool satuan — supaya versi lengkap tidak lagi gratis publik sebelum jualan.
