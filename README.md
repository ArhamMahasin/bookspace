# 📚 BookSpace

**BookSpace** adalah aplikasi web katalog dan manajemen buku yang dibangun menggunakan React dan Vite. Aplikasi ini memungkinkan pengguna menjelajahi buku, mencari buku berdasarkan kata kunci, melihat detail buku, menyimpan buku favorit, serta mengelola koleksi buku pribadi.

Data buku diperoleh dari **[Open Library API](https://openlibrary.org/developers/api)**.

## ✨ Features

- **Dashboard** — Menampilkan halaman utama dan rekomendasi buku.
- **Explore Books** — Menjelajahi dan mencari buku dari Open Library.
- **Search** — Mencari buku berdasarkan kata kunci.
- **Category Filter** — Menyaring buku berdasarkan kategori.
- **Sorting** — Mengurutkan hasil pencarian.
- **Book Details** — Melihat informasi detail buku.
- **Favorites** — Menyimpan dan mengelola buku favorit.
- **My Collection** — Mengelola koleksi buku pribadi.
- **Add Book** — Menambahkan buku secara manual.
- **Client-Side Routing** — Berpindah halaman tanpa reload penuh.
- **Persistent Storage** — Menyimpan data favorit dan koleksi menggunakan Local Storage.
- **Responsive Design** — Tampilan menyesuaikan berbagai ukuran layar.
- **Loading & Error States** — Menampilkan status ketika mengambil data atau terjadi kesalahan.

## 🛠️ Tech Stack

| Technology       | Description                                |
| ---------------- | ------------------------------------------ |
| React            | Library untuk membangun antarmuka pengguna |
| Vite             | Frontend build tool                        |
| React Router DOM | Mengatur navigasi dan routing              |
| JavaScript       | Bahasa pemrograman                         |
| CSS              | Styling dan responsive layout              |
| Open Library API | Sumber data buku                           |
| Context API      | Global state management                    |
| Local Storage    | Penyimpanan data lokal                     |

## ⚙️ Technical Implementation

### 1. Routing

BookSpace menggunakan **React Router DOM** untuk mengatur navigasi antarhalaman secara client-side tanpa melakukan reload penuh pada browser.

Routing utama didefinisikan di `App.jsx` menggunakan `Routes` dan `Route`. Komponen `BrowserRouter` ditempatkan di `main.jsx`.

Aplikasi juga menerapkan **nested routing** dengan komponen `Layout` dan `Outlet`, sehingga Sidebar dan Navbar tetap ditampilkan ketika pengguna berpindah halaman.

Daftar route yang digunakan:

| Route            | Page        |
| ---------------- | ----------- |
| `/`              | Home        |
| `/explore`       | Explore     |
| `/books/:bookId` | Book Detail |
| `/favorites`     | Favorites   |
| `/collection`    | Collection  |
| `/add-book`      | Add Book    |
| `*`              | Not Found   |

Route `/books/:bookId` menggunakan **dynamic route** untuk menampilkan detail buku berdasarkan ID yang dipilih.

### 2. State Management

BookSpace menggunakan beberapa pendekatan state management sesuai kebutuhan:

- **Local State (`useState`)** — Mengelola state lokal komponen, seperti input pencarian, form tambah buku, loading, dan error.
- **Global State (Context API)** — Mengelola data favorit, koleksi buku, dan buku yang ditambahkan secara manual melalui `BookContext.jsx`.
- **Persistent State (Local Storage)** — Menyimpan data favorit, koleksi, dan buku lokal agar tetap tersedia setelah browser dimuat ulang.
- **URL State (`useSearchParams`)** — Menyimpan parameter pencarian, kategori, pengurutan, dan halaman pada URL Explore.
- **Server State** — Mengelola data buku yang diperoleh dari Open Library API melalui custom hooks.

### 3. API Integration

BookSpace menggunakan **Open Library API** sebagai sumber data buku. Proses komunikasi dengan API dipisahkan ke dalam `services/bookService.js` agar pengambilan dan pengolahan data lebih terorganisasi.

Endpoint yang digunakan:

- **Search API:** `https://openlibrary.org/search.json` untuk mencari dan mengambil daftar buku.
- **Works API:** `https://openlibrary.org/works/{workId}.json` untuk mengambil detail buku.
- **Covers API:** `https://covers.openlibrary.org/b/id/{coverId}-M.jpg` untuk menampilkan sampul buku.

Data API diproses sebelum digunakan oleh komponen. Aplikasi juga menangani loading, error, dan kondisi ketika data tidak ditemukan.

### 4. Custom Hooks

BookSpace memiliki dua custom hooks untuk memisahkan logika pengambilan data dari tampilan komponen.

**`useBooks.js`**

Digunakan untuk mengambil daftar buku dari Open Library API. Hook ini mengelola:

- Data daftar buku.
- Jumlah total hasil pencarian.
- Status loading.
- Status error.
- Parameter pencarian, halaman, jumlah data, dan sorting.
- Pembatalan request menggunakan `AbortController` ketika effect dibersihkan.

**`useBookDetail.js`**

Digunakan untuk mengambil detail buku berdasarkan ID atau Work ID. Hook ini mengelola:

- Data detail buku.
- Status loading.
- Status error.
- Pembatalan request menggunakan `AbortController`.

Dengan custom hooks, logika pengambilan data dapat digunakan secara terpisah dari komponen halaman.

### 5. Folder Structure

Struktur folder BookSpace disusun berdasarkan tanggung jawab masing-masing bagian agar kode lebih terorganisasi dan mudah dikembangkan.

```text
bookspace/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── BookCard.jsx
│   │   ├── EmptyState.jsx
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   └── Sidebar.jsx
│   ├── context/
│   │   └── BookContext.jsx
│   ├── hooks/
│   │   ├── useBookDetail.js
│   │   └── useBooks.js
│   ├── pages/
│   │   ├── AddBook.jsx
│   │   ├── BookDetail.jsx
│   │   ├── Collection.jsx
│   │   ├── Explore.jsx
│   │   ├── Favorites.jsx
│   │   ├── Home.jsx
│   │   └── NotFound.jsx
│   ├── services/
│   │   └── bookService.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── pages.css
├── index.html
├── package.json
└── vite.config.js
```

**Penjelasan folder:**

| Folder/File   | Fungsi                                             |
| ------------- | -------------------------------------------------- |
| `assets/`     | Menyimpan gambar dan aset aplikasi                 |
| `components/` | Menyimpan komponen UI yang dapat digunakan kembali |
| `context/`    | Mengelola global state menggunakan Context API     |
| `hooks/`      | Menyimpan custom hooks                             |
| `pages/`      | Menyimpan komponen halaman aplikasi                |
| `services/`   | Menangani komunikasi dengan API                    |
| `App.jsx`     | Mengatur konfigurasi routing aplikasi              |
| `main.jsx`    | Entry point React dan konfigurasi provider         |
| `index.css`   | Styling global aplikasi                            |
| `pages.css`   | Styling khusus halaman                             |

## 🚀 Getting Started

Ikuti langkah berikut untuk menjalankan BookSpace secara lokal.

### 1. Clone Repository

```bash
git clone https://github.com/ArhamMahasin/bookspace.git
```

### 2. Masuk ke Project Directory

```bash
cd bookspace
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Jalankan Development Server

```bash
npm run dev
```

Buka alamat lokal yang ditampilkan di terminal untuk mengakses aplikasi.

## 🏗️ Production Build

Untuk membuat production build:

```bash
npm run build
```

Untuk melihat hasil production build secara lokal:

```bash
npm run preview
```

Hasil build akan tersedia di folder `dist/`.

## 🌐 API Reference

BookSpace menggunakan Open Library API.

- [Open Library](https://openlibrary.org/)
- [Open Library Search API](https://openlibrary.org/search.json)
- [Open Library Covers API](https://covers.openlibrary.org/)

## 👨‍💻 Developer

**Arham Mahasin**

GitHub: [@ArhamMahasin](https://github.com/ArhamMahasin)

Repository: [BookSpace](https://github.com/ArhamMahasin/bookspace)

---

<p align="center">
  Made with ❤️ using React and Vite
</p>
