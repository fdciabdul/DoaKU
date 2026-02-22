// Ayah count per surah (1-indexed: AYAH_COUNTS[1] = 7 for Al-Fatihah)
const AYAH_COUNTS = [
  0, // placeholder for 0-index
  7,286,200,176,120,165,206,75,129,109,
  123,111,43,52,99,128,111,110,98,135,
  112,78,118,64,77,227,93,88,69,60,
  34,30,73,54,45,83,182,88,75,85,
  54,53,89,59,37,35,38,29,18,45,
  60,49,62,55,78,96,29,22,24,13,
  14,11,11,18,12,12,30,52,52,44,
  28,28,20,56,40,31,50,40,46,42,
  29,19,36,25,22,17,19,26,30,20,
  15,21,11,8,8,19,5,8,8,11,
  11,8,3,9,5,4,7,3,6,3,
  5,4,5,6
]

// Cumulative start position: surah N starts at global ayah CUMULATIVE[N]
const CUMULATIVE = [0]
for (let i = 1; i <= 114; i++) {
  CUMULATIVE[i] = CUMULATIVE[i - 1] + AYAH_COUNTS[i - 1]
}

/**
 * Convert surah number + ayah-in-surah to global ayah number (1-6236)
 */
export function toGlobalAyah(surahNumber, ayahInSurah) {
  return CUMULATIVE[surahNumber] + ayahInSurah
}

/**
 * Get the CDN audio URL for a specific ayah
 * Uses alquran.cloud / Islamic Network CDN
 */
export function getAyahAudioUrl(surahNumber, ayahInSurah, reciter = 'ar.alafasy', bitrate = 128) {
  const globalNumber = toGlobalAyah(surahNumber, ayahInSurah)
  return `https://cdn.islamic.network/quran/audio/${bitrate}/${reciter}/${globalNumber}.mp3`
}

export { AYAH_COUNTS }
