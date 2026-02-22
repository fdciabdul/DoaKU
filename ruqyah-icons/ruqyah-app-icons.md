# Icon & Asset Resources — Ruqyah App

Kumpulan sumber icon, SVG, dan asset visual yang bisa kamu pakai buat bikin app Ruqyah. Semua sudah dikurasi berdasarkan kebutuhan fitur-fitur app-nya.

---

## Icon Yang Kamu Butuhkan (Per Fitur)

Berdasarkan markdown sebelumnya, ini mapping icon yang kamu perlukan per section app:

| Fitur App | Icon yang dibutuhkan | Saran keyword pencarian |
|-----------|---------------------|------------------------|
| Home / Logo | Quran terbuka, Bintang bulan | `quran`, `open quran`, `crescent` |
| Baca Ayat | Buku, Scroll, Teks Arab | `book`, `scroll`, `text` |
| Audio Player | Speaker, Play, Pause, Headphone | `speaker`, `play`, `headphone` |
| Daftar Surat | List, Bookmark, Chapter | `list`, `bookmark`, `layers` |
| Tata Cara | Checklist, Steps, Wudhu | `checklist`, `steps`, `water-drop` |
| Doa / Dzikir | Tangan berdoa, Hati, Tasbih | `praying hands`, `heart`, `prayer beads` |
| Pengaturan | Gear, User, Moon/Dark mode | `settings`, `user`, `moon` |
| Masjid/Islamic | Masjid, Bulan sabit, Lentera | `mosque`, `crescent`, `lantern` |
| Favorit | Hati, Bintang, Bookmark | `heart`, `star`, `bookmark` |
| Share | Share, Link, Copy | `share`, `link`, `copy` |

---

## Sumber Icon Gratis (Khusus Islamic/Quran)

### 1. SVG Repo — Islamic & Quran Icons ⭐ Recommended

Koleksi SVG gratis, bisa komersial, tanpa atribusi.

| Icon | Link Download |
|------|-------------|
| Quran Book | [svgrepo.com/svg/4294/quran-book](https://www.svgrepo.com/svg/4294/quran-book) |
| Open Quran | [svgrepo.com/svg/317211/open-quran](https://www.svgrepo.com/svg/317211/open-quran) |
| Open Quran Islam | [svgrepo.com/svg/317537/open-quran-islam](https://www.svgrepo.com/svg/317537/open-quran-islam) |
| Quran (Flat) | [svgrepo.com/svg/352386/quran](https://www.svgrepo.com/svg/352386/quran) |
| Quran Quran | [svgrepo.com/svg/201384/quran-quran](https://www.svgrepo.com/svg/201384/quran-quran) |
| Quran Rehal (Stand) | [svgrepo.com/svg/71049/quran-rehal](https://www.svgrepo.com/svg/71049/quran-rehal) |
| Quran Education | [svgrepo.com/svg/516501/free-quran-education](https://www.svgrepo.com/svg/516501/free-quran-education) |
| Mosque | [svgrepo.com/svg/129278/mosque](https://www.svgrepo.com/svg/129278/mosque) |
| Mosque (Alt) | [svgrepo.com/svg/3859/mosque](https://www.svgrepo.com/svg/3859/mosque) |
| Praying Hands | [svgrepo.com/svg/15366/praying-hands](https://www.svgrepo.com/svg/15366/praying-hands) |
| Praying | [svgrepo.com/svg/129200/praying](https://www.svgrepo.com/svg/129200/praying) |
| Speaker Audio | [svgrepo.com/svg/270478/speaker-audio](https://www.svgrepo.com/svg/270478/speaker-audio) |

**Browse semua:**
- Islamic icons: [svgrepo.com/vectors/islamic](https://www.svgrepo.com/vectors/islamic/) (50+ icons)
- Quran icons: [svgrepo.com/vectors/quran](https://www.svgrepo.com/vectors/quran/) (50+ icons)
- Prayer icons: [svgrepo.com/vectors/prayer](https://www.svgrepo.com/vectors/prayer/)
- Speaker icons: [svgrepo.com/vectors/Speaker](https://www.svgrepo.com/vectors/Speaker/)

### 2. FreeSVG.org — Public Domain (CC0)

Benar-benar bebas, tanpa syarat apapun. Public domain.

| Item | Link |
|------|------|
| Muslim Icon Quran | [freesvg.org/muslim-icon-quran](https://freesvg.org/muslim-icon-quran) |
| Browse Islam tag | [svgsilh.com/tag/islam](https://svgsilh.com/tag/islam-1.html) (63 images) |

### 3. Reshot — Free Islamic SVG Icons

53 icon Islamic gratis, bisa komersial tanpa atribusi.

- **Link**: [reshot.com/free-svg-icons/islamic](https://www.reshot.com/free-svg-icons/islamic/)
- Termasuk: Offering Prayer, Prophet's Mosque, Holy Quran, Qiyam, Prayer Rug, Praying Hands, dll

### 4. Quran Page SVGs (GitHub) — Halaman Al-Qur'an dalam SVG

Kalau kamu mau tampilin halaman Al-Qur'an asli (seperti mushaf), ini repo-nya:

- **Repo**: [github.com/batoulapps/quran-svg](https://github.com/batoulapps/quran-svg)
- Semua 604 halaman Al-Qur'an dalam format SVG
- Dikonversi dari file resmi Quran Printing Complex
- Cocok buat fitur "baca mushaf"

---

## Icon Library Untuk Development

Ini icon library populer yang bisa langsung dipakai di React, Vue, Angular, dll. Nggak ada icon Islamic spesifik, tapi sangat berguna buat UI umum app-nya (play, pause, settings, bookmark, dll).

### Lucide Icons ⭐ Paling Recommended

| Item | Detail |
|------|--------|
| Total Icons | 1500+ |
| Lisensi | ISC (bebas komersial) |
| Website | [lucide.dev](https://lucide.dev/) |
| Packages | `lucide-react`, `lucide-vue`, `lucide-svelte`, `lucide-angular` |
| Install | `npm install lucide-react` |

**Icon yang berguna buat app Ruqyah:**

```
Book, BookOpen, BookMarked — baca ayat
Play, Pause, SkipForward, SkipBack, Volume2 — audio player
Heart, Star, Bookmark — favorit
List, Layers, LayoutGrid — daftar surat
Settings, User, Moon, Sun — pengaturan
Share2, Link, Copy — share
Search — cari ayat
Clock, History — riwayat
CheckCircle, Circle — checklist tata cara
ChevronRight, ChevronLeft — navigasi
Home, Menu — general
Download, ExternalLink — download audio
Repeat, Shuffle — repeat mode
```

**Contoh pakai:**
```jsx
import { BookOpen, Play, Pause, Heart, Moon } from 'lucide-react';

<BookOpen size={24} color="#1e7a4a" />
<Play size={20} />
<Heart size={20} fill="red" stroke="red" />
```

### Tabler Icons

| Item | Detail |
|------|--------|
| Total Icons | 5900+ |
| Lisensi | MIT (bebas komersial) |
| Website | [tabler.io/icons](https://tabler.io/icons) |
| Install | `npm install @tabler/icons-react` |

**Punya icon yang Lucide nggak punya:**
```
IconQuran — ada icon quran!
IconMoon, IconStar, IconStarFilled
IconPlayerPlay, IconPlayerPause
IconBookmark, IconHeart
```

### React Icons (All-in-One)

Kalau mau akses semua icon library sekaligus:

| Item | Detail |
|------|--------|
| Total Icons | 40,000+ (dari 20+ library) |
| Lisensi | Tergantung library asal |
| Website | [react-icons.github.io/react-icons](https://react-icons.github.io/react-icons/) |
| Install | `npm install react-icons` |

**Contoh pakai:**
```jsx
import { FaQuran } from 'react-icons/fa6';
import { LuBookOpen, LuPlay } from 'react-icons/lu';
import { TbBook } from 'react-icons/tb';
```

Library yang tersedia di react-icons: Font Awesome 6, Lucide, Tabler, Bootstrap Icons, Heroicons, Phosphor, Remix Icon, Material Design, dan banyak lagi.

### Phosphor Icons

| Item | Detail |
|------|--------|
| Total Icons | 9000+ (6 weight variants) |
| Lisensi | MIT |
| Website | [phosphoricons.com](https://phosphoricons.com/) |
| Install | `npm install @phosphor-icons/react` |

Punya 6 variant per icon: thin, light, regular, bold, fill, duotone. Bagus kalau mau konsisten stylenya.

---

## Icon Spesifik Islamic dari Font Awesome 6

Font Awesome 6 punya beberapa icon Islamic built-in:

| Icon | Class / Import | Tipe |
|------|---------------|------|
| Quran (Book) | `fa-book-quran` | Free Solid |
| Mosque | `fa-mosque` | Free Solid |
| Star and Crescent | `fa-star-and-crescent` | Free Solid |
| Kaaba | `fa-kaaba` | Free Solid |
| Moon | `fa-moon` | Free Solid/Regular |
| Pray (Person Praying) | `fa-person-praying` | Free Solid |

```jsx
import { FaBookQuran, FaMosque, FaStarAndCrescent, FaKaaba, FaPersonPraying } from 'react-icons/fa6';

<FaBookQuran size={24} />
<FaMosque size={24} />
<FaPersonPraying size={24} />
```

---

## Sumber Lain (Perlu Atribusi / Freemium)

| Platform | Jumlah Icon Islamic | Lisensi | Link |
|----------|-------------------|---------|------|
| Flaticon | 1,600+ quran icons | Atribusi (free), tanpa atribusi (premium) | [flaticon.com/free-icons/quran-islamic-books](https://www.flaticon.com/free-icons/quran-islamic-books) |
| IconScout | 49,000+ open quran icons | Freemium | [iconscout.com/icons/open-quran](https://iconscout.com/icons/open-quran) |
| Noun Project | 1,200+ muslim pray icons | Atribusi (free) | [thenounproject.com/browse/icons/term/muslim-pray](https://thenounproject.com/browse/icons/term/muslim-pray/) |
| Vecteezy | 1,900+ quran icon SVGs | Free License | [vecteezy.com/free-svg/quran-icon](https://www.vecteezy.com/free-svg/quran-icon) |
| Freepik | Quran icons PNG/SVG | Atribusi (free) | [freepik.com/icons/quran](https://www.freepik.com/icons/quran) |

---

## Rekomendasi Setup Untuk App

Tergantung stack kamu, ini saran kombinasi yang bagus:

### React / Next.js
```
lucide-react          → UI umum (play, pause, settings, dll)
react-icons/fa6       → Icon Islamic (FaBookQuran, FaMosque, dll)
SVG Repo downloads    → Custom Islamic SVG (quran terbuka, rehal, dll)
```

### Flutter
```
flutter_svg           → Render SVG dari SVG Repo
font_awesome_flutter  → FaBookQuran, FaMosque, dll
Custom SVG assets     → Download dari SVG Repo / Reshot
```

### React Native
```
lucide-react-native   → UI umum
react-native-vector-icons → Font Awesome 6 Islamic icons
Custom SVG (react-native-svg) → SVG Repo downloads
```

### Folder Structure
```
assets/
├── icons/
│   ├── quran-book.svg
│   ├── open-quran.svg
│   ├── mosque.svg
│   ├── praying-hands.svg
│   ├── quran-rehal.svg
│   └── crescent-star.svg
├── audio/
│   └── (dari API atau download)
└── images/
    └── (splash screen, onboarding, dll)
```

---

## Quick Download Checklist

Icon yang harus kamu download duluan buat MVP:

- [ ] **App Icon / Logo** → Open Quran atau Quran Book dari SVG Repo
- [ ] **Audio Player icons** → Lucide (Play, Pause, SkipForward, Volume2, Repeat)
- [ ] **Navigation icons** → Lucide (Home, BookOpen, Heart, Settings, Search)
- [ ] **Islamic icons** → Font Awesome 6 (FaBookQuran, FaMosque, FaPersonPraying)
- [ ] **Custom SVG** → Quran Rehal, Praying Hands dari SVG Repo
- [ ] **Quran Pages (optional)** → [batoulapps/quran-svg](https://github.com/batoulapps/quran-svg)

---

*Semua link sudah dicek aktif per Februari 2026.*
