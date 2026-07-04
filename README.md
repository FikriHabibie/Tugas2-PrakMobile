# 📚 MyClass Schedule

Aplikasi **MyClass Schedule** merupakan proyek tugas Praktikum **Pemrograman Mobile** yang dikembangkan menggunakan **React Native** dengan **Expo SDK 54**. Aplikasi ini menampilkan informasi jadwal perkuliahan mahasiswa menggunakan data statis (hardcode) serta mengimplementasikan berbagai teknik rendering list, yaitu **.map()**, **FlatList**, dan **SectionList**.

---

## ✨ Fitur Aplikasi

- 📘 Ringkasan Mata Kuliah menggunakan `.map()`
- 📖 Daftar Pertemuan menggunakan `FlatList`
- 📅 Jadwal Kuliah menggunakan `SectionList`
- 📊 Menampilkan total mata kuliah dan total SKS
- 🎨 Modern User Interface dengan tema biru
- 📱 Bottom Tab Navigation
- 📚 Data statis (Hardcode)

---

# 📱 Tampilan Aplikasi

## Halaman Ringkasan Mata Kuliah

![Ringkasan Mata Kuliah](assets/home.png)

---

## Halaman Daftar Pertemuan

![Daftar Pertemuan](assets/meeting.png)

---

## Halaman Jadwal Kuliah

![Jadwal Kuliah](assets/schedule.png)

---

# 🛠️ Teknologi

- React Native
- Expo SDK 54
- JavaScript
- React Navigation
- Expo Vector Icons

---

# 📂 Struktur Project

```text
Tugas2-PrakMobile
│
├── assets/
│   ├── home.png
│   ├── meeting.png
│   └── schedule.png
│
├── components/
│   ├── CourseCard.js
│   ├── MeetingCard.js
│   └── ScheduleCard.js
│
├── data/
│   ├── courses.js
│   ├── meetings.js
│   └── schedule.js
│
├── navigation/
│   └── BottomTabs.js
│
├── screens/
│   ├── CoursesScreen.js
│   ├── MeetingsScreen.js
│   └── ScheduleScreen.js
│
├── App.js
├── app.json
├── babel.config.js
├── package.json
└── README.md
```

---

# 🚀 Cara Menjalankan Project

### 1. Clone Repository

```bash
git clone https://github.com/FikriHabibie/Tugas2-PrakMobile.git
```

### 2. Masuk ke Folder Project

```bash
cd Tugas2-PrakMobile
```

### 3. Install Dependency

```bash
npm install
```

### 4. Jalankan Project

```bash
npx expo start
```

---

# 📋 Implementasi Tugas

### ✅ Halaman Ringkasan Mata Kuliah

Menggunakan **`.map()`** untuk menampilkan seluruh data mata kuliah.

Informasi yang ditampilkan:

- Nama Mata Kuliah
- Kode Mata Kuliah
- Jumlah SKS
- Nama Dosen

---

### ✅ Halaman Daftar Pertemuan

Menggunakan **FlatList**.

Informasi yang ditampilkan:

- Nama Mata Kuliah
- Pertemuan ke-
- Topik Pertemuan
- Tanggal

Fitur FlatList yang digunakan:

- `keyExtractor`
- `ItemSeparatorComponent`
- `ListHeaderComponent`
- `ListEmptyComponent`

---

### ✅ Halaman Jadwal Kuliah

Menggunakan **SectionList**.

Data dikelompokkan berdasarkan hari.

Informasi yang ditampilkan:

- Nama Mata Kuliah
- Ruangan
- Jam Kuliah

Header setiap hari dibuat berbeda secara visual agar mudah dibedakan.

---

# 📦 Dependencies

```text
@react-navigation/native
@react-navigation/bottom-tabs
@expo/vector-icons
react-native-screens
react-native-safe-area-context
react-native-gesture-handler
react-native-reanimated
```

---

# 👨‍💻 Pengembang

** : Fikri Habibie
**NPM** : 233510272
**Mata Kuliah** : Pemrograman Mobile

---

# 📄 Lisensi

Project ini dibuat untuk memenuhi tugas Praktikum Pemrograman Mobile dan digunakan hanya untuk keperluan pembelajaran.