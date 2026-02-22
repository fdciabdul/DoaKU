import { ref, onMounted } from 'vue'

const HIJRI_MONTHS = [
  'Muharram', 'Safar', 'Rabiul Awal', 'Rabiul Akhir',
  'Jumadil Awal', 'Jumadil Akhir', 'Rajab', 'Sya\'ban',
  'Ramadhan', 'Syawal', 'Dzulqa\'dah', 'Dzulhijjah'
]

const HIJRI_DAYS = ['Ahad', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

export function useHijriDate() {
  const hijriDate = ref('')
  const hijriDay = ref('')
  const hijriMonth = ref('')
  const hijriYear = ref('')
  const hijriFull = ref('')

  onMounted(async () => {
    try {
      const today = new Date()
      const dd = String(today.getDate()).padStart(2, '0')
      const mm = String(today.getMonth() + 1).padStart(2, '0')
      const yyyy = today.getFullYear()

      const res = await fetch(`https://api.aladhan.com/v1/gToH/${dd}-${mm}-${yyyy}`)
      const json = await res.json()
      const h = json.data.hijri

      hijriDate.value = h.day
      hijriMonth.value = HIJRI_MONTHS[parseInt(h.month.number) - 1] || h.month.en
      hijriYear.value = h.year
      hijriDay.value = HIJRI_DAYS[today.getDay()]
      hijriFull.value = `${hijriDay.value}, ${h.day} ${hijriMonth.value} ${h.year} H`
    } catch {
      // Fallback: use Intl if available
      try {
        const formatter = new Intl.DateTimeFormat('id-u-ca-islamic', {
          day: 'numeric', month: 'long', year: 'numeric'
        })
        hijriFull.value = formatter.format(new Date())
      } catch {
        hijriFull.value = ''
      }
    }
  })

  return { hijriDate, hijriDay, hijriMonth, hijriYear, hijriFull }
}
