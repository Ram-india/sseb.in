const acronyms = new Set([
  'BHEL',
  'CEA',
  'CPWD',
  'EPC',
  'IV',
  'KSEB',
  'LCU',
  'MW',
  'PWD',
  'SSEB',
  'TANGEDCO',
  'TNEB',
  'TWAD',
])
const minorWords = new Set(['a', 'an', 'and', 'as', 'at', 'by', 'for', 'from', 'in', 'of', 'on', 'the', 'to', 'with'])

export default function formatProjectTitle(title) {
  return title.replace(/[A-Za-z]+/g, (word, index) => {
    if (
      word.toLowerCase() === 'x' &&
      /\d/.test(title[index - 1] ?? '') &&
      /\d/.test(title[index + word.length] ?? '')
    ) {
      return 'x'
    }

    const upperWord = word.toUpperCase()
    if (acronyms.has(upperWord)) return upperWord
    if (index > 0 && minorWords.has(word.toLowerCase())) return word.toLowerCase()
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  })
}
