// Ruqyah ayah references from PLAN.MD
// globalStart/globalEnd are pre-computed global ayah numbers

// Cumulative ayah offsets per surah (surah N starts at SURAH_OFFSETS[N] + 1)
const SURAH_OFFSETS = [
  0,     // placeholder for index 0
  0,     // 1: Al-Fatihah starts at global 1
  7,     // 2: Al-Baqarah starts at 8
  293,   // 3: Ali Imran starts at 294
  493,   // 4: An-Nisa
  669,   // 5: Al-Ma'idah
  789,   // 6: Al-An'am
  954,   // 7: Al-A'raf starts at 955
  1160,  // 8: Al-Anfal
  1235,  // 9: At-Tawbah
  1364,  // 10: Yunus starts at 1365
  1473,  // 11: Hud
  1596,  // 12: Yusuf
  1707,  // 13: Ar-Ra'd
  1750,  // 14: Ibrahim
  1802,  // 15: Al-Hijr
  1901,  // 16: An-Nahl
  2029,  // 17: Al-Isra starts at 2030
  2140,  // 18: Al-Kahf
  2250,  // 19: Maryam
  2348,  // 20: Ta-Ha
  2483,  // 21: Al-Anbiya
  2595,  // 22: Al-Hajj
  2673,  // 23: Al-Mu'minun
  2791,  // 24: An-Nur
  2855,  // 25: Al-Furqan
  2932,  // 26: Ash-Shu'ara
  3159,  // 27: An-Naml
  3252,  // 28: Al-Qasas
  3340,  // 29: Al-Ankabut
  3409,  // 30: Ar-Rum
  3469,  // 31: Luqman
  3503,  // 32: As-Sajdah
  3533,  // 33: Al-Ahzab
  3606,  // 34: Saba
  3660,  // 35: Fatir
  3705,  // 36: Ya-Sin
  3788,  // 37: As-Saffat
  3970,  // 38: Sad
  4058,  // 39: Az-Zumar
  4133,  // 40: Ghafir
  4218,  // 41: Fussilat starts at 4219
  4272,  // 42: Ash-Shura
  4325,  // 43: Az-Zukhruf
  4414,  // 44: Ad-Dukhan
  4473,  // 45: Al-Jathiyah
  4510,  // 46: Al-Ahqaf
  4545,  // 47: Muhammad
  4583,  // 48: Al-Fath
  4612,  // 49: Al-Hujurat
  4630,  // 50: Qaf
  4675,  // 51: Adh-Dhariyat
  4735,  // 52: At-Tur
  4784,  // 53: An-Najm
  4846,  // 54: Al-Qamar
  4901,  // 55: Ar-Rahman
  4979,  // 56: Al-Waqi'ah
  5075,  // 57: Al-Hadid
  5104,  // 58: Al-Mujadila
  5126,  // 59: Al-Hashr
  5150,  // 60: Al-Mumtahanah
  5163,  // 61: As-Saff
  5177,  // 62: Al-Jumu'ah
  5188,  // 63: Al-Munafiqun
  5199,  // 64: At-Taghabun
  5217,  // 65: At-Talaq
  5229,  // 66: At-Tahrim
  5241,  // 67: Al-Mulk
  5271,  // 68: Al-Qalam
  5323,  // 69: Al-Haqqah
  5375,  // 70: Al-Ma'arij
  5419,  // 71: Nuh
  5447,  // 72: Al-Jinn
  5475,  // 73: Al-Muzzammil
  5495,  // 74: Al-Muddaththir
  5551,  // 75: Al-Qiyamah
  5591,  // 76: Al-Insan
  5622,  // 77: Al-Mursalat
  5672,  // 78: An-Naba
  5712,  // 79: An-Nazi'at
  5758,  // 80: Abasa
  5800,  // 81: At-Takwir
  5829,  // 82: Al-Infitar
  5848,  // 83: Al-Mutaffifin
  5884,  // 84: Al-Inshiqaq
  5909,  // 85: Al-Buruj
  5931,  // 86: At-Tariq
  5948,  // 87: Al-A'la
  5967,  // 88: Al-Ghashiyah
  5993,  // 89: Al-Fajr
  6023,  // 90: Al-Balad
  6043,  // 91: Ash-Shams
  6058,  // 92: Al-Layl
  6079,  // 93: Ad-Duha
  6090,  // 94: Ash-Sharh
  6098,  // 95: At-Tin
  6106,  // 96: Al-Alaq
  6125,  // 97: Al-Qadr
  6130,  // 98: Al-Bayyinah
  6138,  // 99: Az-Zalzalah
  6146,  // 100: Al-Adiyat
  6157,  // 101: Al-Qari'ah
  6168,  // 102: At-Takathur
  6176,  // 103: Al-Asr
  6179,  // 104: Al-Humazah
  6188,  // 105: Al-Fil
  6193,  // 106: Quraysh
  6197,  // 107: Al-Ma'un
  6204,  // 108: Al-Kawthar
  6207,  // 109: Al-Kafirun
  6213,  // 110: An-Nasr
  6216,  // 111: Al-Masad
  6221,  // 112: Al-Ikhlas starts at 6222
  6225,  // 113: Al-Falaq starts at 6226
  6230,  // 114: An-Nas starts at 6231
]

export function toGlobalAyahNumber(surah, ayahInSurah) {
  return SURAH_OFFSETS[surah] + ayahInSurah
}

export { SURAH_OFFSETS }

export const RUQYAH_AYAHS = {
  primary: [
    {
      id: 'fatihah',
      surah: 1,
      ayahStart: 1,
      ayahEnd: 7,
      label: 'Al-Fatihah',
      labelAr: 'الفاتحة',
      desc: 'Asy-Syifa (Penyembuh)'
    },
    {
      id: 'kursi',
      surah: 2,
      ayahStart: 255,
      ayahEnd: 255,
      label: 'Ayat Kursi',
      labelAr: 'آية الكرسي',
      desc: 'Ayat paling agung dalam Al-Quran'
    },
    {
      id: 'ikhlas',
      surah: 112,
      ayahStart: 1,
      ayahEnd: 4,
      label: 'Al-Ikhlas',
      labelAr: 'الإخلاص',
      desc: 'Surat keikhlasan'
    },
    {
      id: 'falaq',
      surah: 113,
      ayahStart: 1,
      ayahEnd: 5,
      label: 'Al-Falaq',
      labelAr: 'الفلق',
      desc: 'Perlindungan dari kejahatan makhluk'
    },
    {
      id: 'nas',
      surah: 114,
      ayahStart: 1,
      ayahEnd: 6,
      label: 'An-Nas',
      labelAr: 'الناس',
      desc: 'Perlindungan dari bisikan setan'
    }
  ],
  additional: [
    {
      id: 'baqarah-1-5',
      surah: 2,
      ayahStart: 1,
      ayahEnd: 5,
      label: 'Al-Baqarah: 1-5',
      labelAr: 'البقرة: ١-٥',
      desc: 'Ayat pembuka surat Al-Baqarah'
    },
    {
      id: 'baqarah-102',
      surah: 2,
      ayahStart: 102,
      ayahEnd: 102,
      label: 'Al-Baqarah: 102',
      labelAr: 'البقرة: ١٠٢',
      desc: 'Tentang sihir dan penjelasannya'
    },
    {
      id: 'baqarah-163-164',
      surah: 2,
      ayahStart: 163,
      ayahEnd: 164,
      label: 'Al-Baqarah: 163-164',
      labelAr: 'البقرة: ١٦٣-١٦٤',
      desc: 'Keesaan Allah'
    },
    {
      id: 'baqarah-255-257',
      surah: 2,
      ayahStart: 255,
      ayahEnd: 257,
      label: 'Al-Baqarah: 255-257',
      labelAr: 'البقرة: ٢٥٥-٢٥٧',
      desc: 'Ayat Kursi dan lanjutannya'
    },
    {
      id: 'baqarah-284-286',
      surah: 2,
      ayahStart: 284,
      ayahEnd: 286,
      label: 'Al-Baqarah: 284-286',
      labelAr: 'البقرة: ٢٨٤-٢٨٦',
      desc: 'Penutup surat Al-Baqarah'
    },
    {
      id: 'imran-18',
      surah: 3,
      ayahStart: 18,
      ayahEnd: 18,
      label: 'Ali Imran: 18',
      labelAr: 'آل عمران: ١٨',
      desc: 'Persaksian Allah atas keesaan-Nya'
    },
    {
      id: 'araf-54-56',
      surah: 7,
      ayahStart: 54,
      ayahEnd: 56,
      label: "Al-A'raf: 54-56",
      labelAr: 'الأعراف: ٥٤-٥٦',
      desc: 'Penciptaan langit dan bumi'
    },
    {
      id: 'yunus-57-58',
      surah: 10,
      ayahStart: 57,
      ayahEnd: 58,
      label: 'Yunus: 57-58',
      labelAr: 'يونس: ٥٧-٥٨',
      desc: 'Penawar bagi penyakit hati'
    },
    {
      id: 'isra-82',
      surah: 17,
      ayahStart: 82,
      ayahEnd: 82,
      label: 'Al-Isra: 82',
      labelAr: 'الإسراء: ٨٢',
      desc: 'Al-Quran sebagai obat'
    },
    {
      id: 'fussilat-44',
      surah: 41,
      ayahStart: 44,
      ayahEnd: 44,
      label: 'Fussilat: 44',
      labelAr: 'فصلت: ٤٤',
      desc: 'Al-Quran sebagai petunjuk dan penyembuh'
    }
  ]
}

// Get all unique surah numbers needed
export function getRequiredSurahs() {
  const surahs = new Set()
  const allRefs = [...RUQYAH_AYAHS.primary, ...RUQYAH_AYAHS.additional]
  allRefs.forEach(ref => surahs.add(ref.surah))
  return Array.from(surahs).sort((a, b) => a - b)
}
