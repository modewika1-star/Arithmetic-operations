export type NumeralSystem = 'latn' | 'arab' | 'arabext'

export function normalizeNumerals(input: string): string {
  return input
    .replace(/[\u0660-\u0669]/g, (digit) =>
      String(digit.charCodeAt(0) - 0x0660),
    )
    .replace(/[\u06F0-\u06F9]/g, (digit) =>
      String(digit.charCodeAt(0) - 0x06F0),
    )
    .replace(/\u066C/g, '')
    .replace(/\u066B/g, '.')
    .replace(/[×·]/g, '*')
    .replace(/÷/g, '/')
    .replace(/[−–]/g, '-')
    .replace(/[xX]/g, '*')
}

export function formatNumerals(
  input: string,
  system: NumeralSystem = 'latn',
): string {
  if (system === 'latn') return input

  const base = system === 'arab' ? 0x0660 : 0x06F0

  return input.replace(/[0-9]/g, (digit) =>
    String.fromCharCode(base + Number(digit)),
  )
}
