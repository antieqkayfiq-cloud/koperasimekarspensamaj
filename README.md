# KSP Mekar SMP Negeri 1 Majenang — GitHub Pages + Firebase

Aplikasi buku kas koperasi simpan pinjam. Tampilan dan perhitungannya sama seperti versi di Claude. Bedanya:

- **Hosting:** GitHub Pages (gratis)
- **Login:** Firebase Authentication (nama pengguna + kata sandi)
- **Data:** Cloud Firestore, dilindungi `firestore.rules`

Isi folder:

| Berkas | Fungsi |
|---|---|
| `index.html` | Seluruh aplikasi |
| `firebase-config.js` | Tempat menempel konfigurasi proyek Firebase Anda |
| `firestore.rules` | Aturan keamanan database (ditempel di Firebase Console) |

## Langkah 1 — Buat proyek Firebase

1. Buka <https://console.firebase.google.com> dan masuk dengan akun Google.
2. **Create a project**, beri nama (misalnya `ksp-mekar`). Google Analytics boleh dimatikan.
3. Di halaman proyek, klik ikon web `</>` (**Add app**), beri nama aplikasi, **tanpa** centang Firebase Hosting. Salin blok `firebaseConfig` yang muncul.
4. Buka `firebase-config.js` dan ganti semua nilai berawalan `ISI` dengan nilai dari blok itu.

## Langkah 2 — Aktifkan login dan database

1. **Build > Authentication > Get started > Sign-in method > Email/Password** → aktifkan (cukup opsi pertama, tanpa email link).
2. **Build > Firestore Database > Create database**. Pilih lokasi `asia-southeast2 (Jakarta)`, mode **production**.
3. Buka `firestore.rules`. **Ganti `GANTI-KODE-RAHASIA`** dengan kode rahasia buatan Anda (8–12 huruf/angka acak, catat di tempat aman).
4. Di Firestore, tab **Rules**: hapus isinya, tempel seluruh isi `firestore.rules` yang sudah diubah, lalu **Publish**.

## Langkah 3 — Pasang di GitHub Pages

1. Buat repositori baru di GitHub (misalnya `ksp-mekar`).
2. Unggah **`index.html`** dan **`firebase-config.js`**. Sebaiknya **jangan** unggah `firestore.rules` karena berisi kode rahasia Anda.
3. **Settings > Pages > Build and deployment > Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu Save.
4. Tunggu 1–2 menit. Alamatnya `https://NAMA-GITHUB.github.io/ksp-mekar/`.
5. Kembali ke Firebase: **Authentication > Settings > Authorized domains > Add domain**, isi `NAMA-GITHUB.github.io`.

Repositori publik tidak masalah: yang terlihat hanya kode aplikasi dan konfigurasi Firebase (bukan rahasia). Data koperasi tidak ikut ke GitHub.

## Langkah 4 — Buat akun Pengurus pertama

1. Buka alamat aplikasi. Di bawah form masuk, tekan **Buat akun Pengurus pertama**.
2. Isi nama, nama pengguna, kata sandi, dan **kode pengaturan awal** yang tadi Anda tulis di `firestore.rules`.
3. Setelah berhasil, Anda langsung masuk sebagai Pengurus. Setelah akun pertama dibuat, form ini tidak bisa dipakai lagi.
4. Lanjutkan dari Beranda: isi modal awal di Pengaturan, tambah anggota, catat simpanan. Akun Pengurus lain dibuat di **Pengaturan > Akun Pengurus**.

**Penting:** lakukan langkah 4 segera setelah aturan dipasang, dengan kode rahasia yang sudah diganti. Selama akun pertama belum dibuat, siapa pun yang tahu alamat dan kode itu bisa menjadi Pengurus.

## Akun anggota

- Saat menambah anggota, akunnya dibuat otomatis. Nama pengguna bawaan adalah nomor anggota (mis. `a-001`) dan kata sandi ditampilkan **sekali** setelah disimpan. Salin dan berikan secara pribadi.
- Anggota lama tanpa akun: **Pengaturan > Akun anggota > Buat kata sandi**.
- Anggota lupa kata sandi: Pengurus membuka **Anggota > nama > Atur ulang kata sandi**.
- Anggota bisa mengganti kata sandinya sendiri di **Akun Saya > Ubah kata sandi saya**.
- Anggota yang dinonaktifkan langsung kehilangan akses masuk. Mengaktifkan kembali memulihkannya.

## Bila satu-satunya Pengurus lupa kata sandi

1. Di Firebase Console > Firestore Database > Data, hapus dokumen `meta/init`.
2. Buka aplikasi dan buat akun Pengurus lagi lewat **Buat akun Pengurus pertama** dengan kode rahasia, memakai nama pengguna **baru**.
3. Setelah masuk, hapus akun Pengurus lama di Pengaturan.

## Hal yang perlu Anda ketahui

- **Anggota bisa membaca seluruh data koperasi** lewat sistem, termasuk saldo dan nomor HP anggota lain. Aplikasi hanya menampilkan baris milik mereka, tetapi aturan Firestore mengizinkan baca karena laporan koperasi (neraca, total simpanan) butuh agregat. Jika ini tidak diinginkan, cara paling aman adalah memisahkan data agregat ke dokumen ringkasan; hubungi saya untuk itu.
- **Penulisan hanya untuk Pengurus**, dijaga oleh aturan Firestore, bukan hanya tampilan.
- **Akun Firebase lama tidak terhapus otomatis** saat anggota atau Pengurus dihapus (browser tidak bisa menghapus akun orang lain). Aksesnya sudah dicabut, jadi akun itu tidak berguna. Anda bisa membersihkannya manual di Authentication > Users.
- **Alamat email di Firebase hanya samaran** (`namapengguna.xxxx@ksp-mekar.example.com`). Tidak ada email sungguhan yang dikirim, jadi fitur "lupa kata sandi lewat email" tidak ada; pakai Atur ulang oleh Pengurus.
- **Kuota gratis Firebase (Spark):** 50.000 pembacaan dan 20.000 penulisan per hari. Untuk koperasi sekitar 100 anggota ini sangat cukup. Aplikasi menyimpan data di perangkat sehingga pembukaan berikutnya hemat bacaan.
- **Batasi kunci API (disarankan):** di Google Cloud Console > APIs & Services > Credentials, buka kunci "Browser key" proyek Anda dan batasi ke referrer `https://NAMA-GITHUB.github.io/*`.
- **Cadangan:** Pengaturan > Unduh cadangan semua data (JSON), lakukan berkala (mis. tiap akhir bulan).
