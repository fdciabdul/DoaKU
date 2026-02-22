/**
 * Load ruqyah data from local JSON + local audio files.
 * Also loads tajweed text data.
 */
export async function fetchRuqyahData(surahs, reciterEdition = 'ar.alafasy') {
  const [res, tajRes] = await Promise.all([
    fetch('/data/quran-ruqyah.json'),
    fetch('/data/quran-ruqyah-tajweed.json')
  ])
  if (!res.ok) throw new Error(`Failed to load Quran data: ${res.status}`)
  const data = await res.json()
  const tajData = tajRes.ok ? await tajRes.json() : {}

  // Build tajweed lookup: globalNumber -> tajweed text
  const tajLookup = {}
  for (const ayahs of Object.values(tajData)) {
    for (const a of ayahs) {
      tajLookup[a.globalNumber] = a.tajweed
    }
  }

  const results = {}

  for (const surahNo of surahs) {
    const ayahList = data[surahNo]
    if (!ayahList) continue

    const ayahMap = {}
    for (const ayah of ayahList) {
      ayahMap[ayah.ayahInSurah] = {
        ...ayah,
        audioUrl: `/audio/${reciterEdition}/${ayah.globalNumber}.mp3`,
        tajweed: tajLookup[ayah.globalNumber] || null
      }
    }

    results[surahNo] = ayahMap
  }

  return results
}

export function getAudioUrl(reciterEdition, globalNumber) {
  return `/audio/${reciterEdition}/${globalNumber}.mp3`
}
