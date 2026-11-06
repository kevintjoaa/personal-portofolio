# Antux React Portfolio Website — Rekonstruksi & Panduan

Website Portofolio Lamaran Kerja profesional yang direkonstruksi berdasarkan referensi **Antux React** ([https://antux-react.vercel.app/](https://antux-react.vercel.app/)) sesuai spesifikasi PRD (`PRD_Antux_React_Portfolio.md`) dan MVP (`MVP_Antux_React_Portfolio.md`).

---

## 🌟 Fitur Utama Website

1. **Header & Navigasi Interaktif:**
   - Sticky navbar dengan efek glassmorphism blur saat di-scroll.
   - Menu navigasi lengkap (`Home`, `About`, `Services`, `Resume`, `Portfolio`, `Testimonials`, `Blog`, `Contact`).
   - Active section spy (menyorot menu sesuai posisi scroll layar).
   - Saklar Tema Dark Mode & Light Mode dengan penyimpanan otomatis di `localStorage`.
   - Tombol CTA "Let's Talk" / "Hubungi Saya".
   - Drawer menu navigasi khusus tampilan mobile yang responsif.

2. **Hero Section:**
   - Status badge live: *"🟢 Tersedia untuk Pekerjaan Full-time / Remote"*.
   - Tipografi dinamis dengan salam perkenalan & headline peran profesional.
   - Tombol aksi: Unduh CV/Resume dan Eksplorasi Portofolio.
   - Ringkasan statistik performa (Tahun Pengalaman, Proyek Selesai, Klien, Tingkat Kepuasan).
   - Foto profil visual dengan neon ambient glow dan floating tech badge (React 19, TypeScript, Tailwind).

3. **About Me Section:**
   - Narasi latar belakang profesional, filosofi clean code, dan standar performa web.
   - 4 pilar kekuatan teknis (Clean Architecture, Web Performance, User Centric, Reliable & Agile).
   - Tabel metadata informasi pribadi & kontak langsung.

4. **Services Section (Layanan):**
   - 6 kartu layanan spesialisasi rekayasa perangkat lunak.
   - Dilengkapi popup modal interaktif untuk membaca cakupan deliverable dan tech stack masing-masing layanan.

5. **Resume & Riwayat Karir:**
   - Filter tab: Semua Riwayat, Pengalaman Kerja, Pendidikan & Sertifikasi, dan Matriks Keahlian.
   - Garis waktu (timeline) pengalaman kerja dan pendidikan dengan tag teknologi.
   - Indikator meteran kemahiran teknis (Skill Proficiency Bars) per kategori.

6. **Portfolio & Studi Kasus:**
   - Filter kategori multi-tab (`Semua`, `Web Application`, `UI/UX Design`, `Mobile App`, `Open Source`).
   - Kartu proyek dengan efek hover zoom, tag teknologi, link demo langsung, dan repositori GitHub.
   - Modal studi kasus mendalam (`ProjectModal`) menampilkan: Ringkasan, Tantangan (Problem), Solusi Rekayasa (Solution), dan Dampak/Hasil Utama (Results).

7. **Work Process (Alur Kerja):**
   - 4 langkah alur kerja terstruktur: *01. Riset & Analisis*, *02. Wireframing & UI*, *03. Pengembangan Kode*, *04. Pengujian & Deployment*.

8. **Testimonial Slider:**
   - Ulasan rekan kerja / pimpinan tim dengan rating bintang 5, kutipan testimoni, nama, jabatan, dan avatar.
   - Tombol navigasi slide previous/next serta indikator pagination titik.

9. **Blog & Publikasi Teknis:**
   - Kartu artikel dengan estimasi waktu baca, tanggal publikasi, dan cuplikan artikel.
   - Modal reader interaktif untuk membaca artikel secara lengkap.

10. **Kontak & Formulir Lamaran Kerja:**
    - Kartu kontak langsung (Email, Telepon, Domisili, Komitmen Waktu Respon 24 Jam).
    - Formulir pesan interaktif dengan validasi input, status pengiriman simulasi, dan notifikasi sukses.

11. **Footer:**
    - Ringkasan branding, tautan cepat navigasi, dan tombol floating *Kembali ke Atas (Back to Top)*.

---

## 🛠️ Tech Stack

- **Framework:** React 18 / 19
- **Bahasa:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS v3 & PostCSS
- **Ikon:** Lucide React & Custom SVG Brand Icons
- **Build Tool:** Vite 6
- **Deployment:** Vercel (dengan konfigurasi `vercel.json` SPA route rewrite)

---

## 📂 Struktur Proyek

```text
portofolio-react/
├── .gitignore
├── MVP_Antux_React_Portfolio.md     # Dokumen MVP
├── PRD_Antux_React_Portfolio.md     # Dokumen PRD
├── REFERENCE_AUDIT.md               # Dokumen Audit Referensi Antux
├── README.md                        # Panduan Proyek
├── index.html                       # Entry HTML dengan Google Fonts
├── package.json                     # Daftar Dependencies & Scripts
├── postcss.config.js
├── tailwind.config.js               # Konfigurasi Tailwind & Dark Mode
├── tsconfig.json
├── vercel.json                      # Konfigurasi Deployment Vercel
├── vite.config.ts                   # Konfigurasi Vite
└── src/
    ├── App.tsx                      # Root Application Component
    ├── main.tsx                     # Entry Point
    ├── index.css                    # Tailwind Directives & Custom Utility
    ├── context/
    │   └── ThemeContext.tsx         # Dark/Light Mode Provider
    ├── data/
    │   └── portfolioData.ts         # ⭐️ SATU SUMBER DATA UTAMA (Edit Konten di sini)
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── About.tsx
        ├── Services.tsx
        ├── Resume.tsx
        ├── Portfolio.tsx
        ├── ProjectModal.tsx
        ├── Process.tsx
        ├── Testimonials.tsx
        ├── Blog.tsx
        ├── BlogModal.tsx
        ├── Contact.tsx
        ├── Footer.tsx
        └── SocialIcons.tsx
```

---

## 🚀 Cara Menjalankan Proyek di Komputer Lokal

1. **Jalankan Development Server:**
   ```bash
   npm run dev
   ```
   Buka peramban pada alamat [http://localhost:3000](http://localhost:3000).

2. **Uji Build Produksi:**
   ```bash
   npm run build
   ```
   Folder `dist/` akan dihasilkan dan siap untuk di-deploy.

3. **Pratinjau Hasil Build:**
   ```bash
   npm run preview
   ```

---

## ✏️ Panduan Mengganti Konten (Personalisasi)

Sesuai prinsip MVP (*"Rebuild the reference, preserve every feature, customize the content later"*), seluruh data personal, foto, riwayat kerja, keahlian, dan proyek disimpan terpusat di satu file:

👉 **`src/data/portfolioData.ts`**

Anda cukup membuka file tersebut dan mengganti nilainya dengan data Anda:
- `personal.name`: Nama lengkap Anda
- `personal.role`: Posisi pekerjaan yang Anda lamar
- `personal.email` & `personal.phone`: Kontak pribadi Anda
- `personal.avatar`: URL foto profil Anda
- `experiences`: Daftar pengalaman kerja Anda
- `educations`: Riwayat pendidikan dan sertifikasi
- `skills`: Keahlian teknis dan tingkat kemahirannya (0 - 100)
- `projects`: Portofolio karya Anda, link demo, dan repositori GitHub

Tampilan UI akan langsung terupdate otomatis tanpa perlu mengubah kode komponen visual!

---

## 🌐 Cara Deploy ke Vercel

1. Buat repositori baru di GitHub dan lakukan push:
   ```bash
   git remote add origin https://github.com/USERNAME/REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```
2. Buka dashboard [Vercel](https://vercel.com/) dan pilih **Add New Project**.
3. Hubungkan repositori GitHub Anda.
4. Pengaturan build di Vercel:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Klik **Deploy**. Website Anda akan langsung online dengan domain publik `.vercel.app`.

