# Website Undangan Pernikahan

Website undangan pernikahan sederhana namun elegan dengan desain modern dan interaktif.

## 🎨 Fitur

- **Cover Page Interaktif** - Halaman pembuka dengan animasi yang menarik
- **Navigasi Smooth** - Navigasi yang halus antar section
- **Countdown Timer** - Hitung mundur waktu menuju hari pernikahan
- **Galeri Foto** - Galeri foto dengan efek hover yang elegan
- **Form RSVP** - Formulir konfirmasi kehadiran dengan penyimpanan lokal
- **Ucapan & Doa** - Tampilan ucapan dari tamu yang tersimpan
- **Background Music** - Musik latar yang dapat di-toggle
- **Responsive Design** - Tampilan optimal di semua perangkat
- **Animasi Modern** - Berbagai animasi smooth untuk UX yang lebih baik

## 📁 Struktur File

```
undangan/
├── index.html          # File HTML utama
├── style.css           # Stylesheet dengan design system modern
├── script.js           # JavaScript untuk interaktivitas
├── cover-bg.jpg        # Background halaman cover
├── hero-bg.jpg         # Background hero section
├── bride.jpg           # Foto mempelai wanita
├── groom.jpg           # Foto mempelai pria
├── gallery-1.jpg       # Foto galeri 1
├── gallery-2.jpg       # Foto galeri 2
├── gallery-3.jpg       # Foto galeri 3
├── gallery-4.jpg       # Foto galeri 4
├── gallery-5.jpg       # Foto galeri 5
└── gallery-6.jpg       # Foto galeri 6
```

## 🚀 Cara Menggunakan

1. **Buka File**
   - Double-click file `index.html` untuk membuka di browser
   - Atau klik kanan → Open with → Browser pilihan Anda

2. **Kustomisasi Konten**
   - Edit `index.html` untuk mengubah nama, tanggal, lokasi, dll
   - Ganti gambar dengan foto Anda sendiri (gunakan nama file yang sama)
   - Sesuaikan warna di `style.css` pada bagian CSS Variables

3. **Musik Background (Opsional)**
   - Tambahkan file musik dengan nama `music.mp3` di folder yang sama
   - Format yang didukung: MP3, WAV, OGG

## 🎨 Kustomisasi Warna

Edit variabel warna di file `style.css`:

```css
:root {
    --color-primary: hsl(340, 82%, 52%);      /* Warna utama (pink) */
    --color-secondary: hsl(25, 95%, 53%);     /* Warna sekunder (orange) */
    --color-accent: hsl(45, 100%, 51%);       /* Warna aksen (gold) */
}
```

## 📝 Mengubah Informasi Pernikahan

1. **Nama Mempelai**
   - Cari dan ganti "Sarah" dan "Ahmad" di `index.html`

2. **Tanggal & Waktu**
   - Edit tanggal di section hero dan event
   - Update countdown di `script.js` (baris 35):
   ```javascript
   const weddingDate = new Date('2026-01-15T08:00:00').getTime();
   ```

3. **Lokasi Acara**
   - Edit nama tempat dan alamat di section event
   - Update link Google Maps di tombol "Lihat Lokasi"

4. **Nama Orang Tua**
   - Edit di section couple

## 💾 Data RSVP

- Data RSVP disimpan di localStorage browser
- Data akan tetap ada meskipun halaman di-refresh
- Untuk melihat data: Buka Developer Tools → Application → Local Storage

## 🌐 Deploy Online

### Menggunakan GitHub Pages:
1. Upload semua file ke repository GitHub
2. Settings → Pages → Source: main branch
3. Website akan tersedia di: `username.github.io/repository-name`

### Menggunakan Netlify:
1. Drag & drop folder ke netlify.com/drop
2. Website langsung online dengan URL gratis

### Menggunakan Vercel:
1. Install Vercel CLI: `npm i -g vercel`
2. Jalankan: `vercel` di folder project
3. Ikuti instruksi di terminal

## 📱 Responsive Breakpoints

- Desktop: > 768px
- Tablet: 481px - 768px
- Mobile: < 480px

## 🎯 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📄 Lisensi

Bebas digunakan untuk keperluan pribadi.

## 💡 Tips

1. **Optimasi Gambar**: Compress gambar sebelum upload untuk loading lebih cepat
2. **Testing**: Test di berbagai device dan browser
3. **Backup**: Simpan backup data RSVP secara berkala
4. **SEO**: Update meta tags di `<head>` untuk sharing di social media

## 🤝 Support

Jika ada pertanyaan atau butuh bantuan kustomisasi, silakan hubungi developer.

---

**Selamat Menikah! 💑**
