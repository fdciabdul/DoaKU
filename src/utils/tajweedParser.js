/**
 * Parse alquran.cloud tajweed bracket notation into HTML spans.
 *
 * Format examples:
 *   [h:1[ٱ]  → hamzat wasl
 *   [n[ـٰ]   → ghunnah
 *   [a:123[ةٌ و]  → idgham with ghunnah
 *
 * Rule codes and their standard tajweed colors (Indonesian mushaf style):
 *   h = Hamzat Wasl (silent)
 *   s = Silent letter
 *   l = Lam Shamsiyyah
 *   n = Ghunnah (nasal)
 *   a = Idgham bi Ghunnah
 *   u = Ikhfa / Idgham bila Ghunnah
 *   f = Iqlab
 *   q = Qalqalah
 *   o = Madd Lazim
 *   p = Madd (prolongation)
 *   m = Madd 'Arid / Madd Munfasil
 *   g = Ghunnah (variant)
 *   i = Ikhfa Syafawi
 *   w = Waqf sign
 *   d = Idgham Mutamatsilain
 *   c = Ikhfa (variant)
 */

const TAJWEED_CLASSES = {
  h: 'tj-silent',    // Hamzat Wasl - grey
  s: 'tj-silent',    // Silent
  l: 'tj-silent',    // Lam Shamsiyyah - grey
  n: 'tj-ghunnah',   // Ghunnah - green
  a: 'tj-idgham',    // Idgham bi Ghunnah - purple
  u: 'tj-ikhfa',     // Ikhfa - orange
  f: 'tj-iqlab',     // Iqlab - teal
  q: 'tj-qalqalah',  // Qalqalah - red
  o: 'tj-madd',      // Madd Lazim - blue
  p: 'tj-madd',      // Madd prolongation - blue
  m: 'tj-madd',      // Madd 'Arid - blue
  g: 'tj-ghunnah',   // Ghunnah variant - green
  i: 'tj-ikhfa',     // Ikhfa Syafawi - orange
  w: 'tj-silent',    // Waqf - grey
  d: 'tj-idgham',    // Idgham Mutamatsilain - purple
  c: 'tj-ikhfa',     // Ikhfa variant - orange
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/**
 * Parse tajweed bracket notation to HTML string with colored spans.
 * @param {string} text - Raw tajweed text from alquran.cloud
 * @returns {string} - HTML string safe for v-html
 */
export function parseTajweed(text) {
  if (!text) return ''

  let html = ''
  let i = 0

  while (i < text.length) {
    if (text[i] === '[') {
      // Read the rule code (single letter)
      const code = text[i + 1]
      const cssClass = TAJWEED_CLASSES[code]

      if (!cssClass) {
        // Unknown code, output as-is
        html += escapeHtml(text[i])
        i++
        continue
      }

      // Skip past code and optional :number
      i += 2 // skip [ and code letter
      if (text[i] === ':') {
        // Skip number after colon
        i++ // skip :
        while (i < text.length && text[i] !== '[') i++
      }

      if (text[i] === '[') {
        // Read content until matching ]
        i++ // skip [
        let content = ''
        let depth = 0
        while (i < text.length) {
          if (text[i] === '[') {
            depth++
            content += text[i]
          } else if (text[i] === ']') {
            if (depth === 0) {
              i++ // skip closing ]
              break
            }
            depth--
            content += text[i]
          } else {
            content += text[i]
          }
          i++
        }
        html += `<span class="${cssClass}">${escapeHtml(content)}</span>`
      }
    } else if (text[i] === ']') {
      // Stray closing bracket, skip
      i++
    } else {
      html += escapeHtml(text[i])
      i++
    }
  }

  return html
}
