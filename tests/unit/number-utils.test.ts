import { describe, expect, it } from 'vitest'
import { normalizeNumerals, formatNumerals } from '../../src/lib/numbers/number-utils'

describe('Number Utilities', () => {
  it('converts Arabic-Indic digits to Western digits', () => {
    const digits = String.fromCharCode(...Array.from({ length: 10 }, (_, i) => 0x0660 + i))
    expect(normalizeNumerals(digits)).toBe('0123456789')
  })

  it('converts Persian digits to Western digits', () => {
    const digits = String.fromCharCode(...Array.from({ length: 10 }, (_, i) => 0x06F0 + i))
    expect(normalizeNumerals(digits)).toBe('0123456789')
  })

  it('normalizes localized decimal and thousands separators', () => {
    const input = String.fromCharCode(0x0661, 0x066C, 0x0662, 0x0663, 0x0664, 0x066B, 0x0665)
    expect(normalizeNumerals(input)).toBe('1234.5')
  })

  it('normalizes mathematical operators', () => {
    const input = String.fromCharCode(
      0x0661, 0x0660, 0x0020, 0x00D7, 0x0020,
      0x0662, 0x0020, 0x00F7, 0x0020, 0x0665,
      0x0020, 0x2212, 0x0020, 0x0663,
    )
    expect(normalizeNumerals(input)).toBe('10 * 2 / 5 - 3')
  })

  it('formats Western digits as Arabic-Indic digits', () => {
    const expected = String.fromCharCode(...Array.from({ length: 10 }, (_, i) => 0x0660 + i))
    expect(formatNumerals('0123456789', 'arab')).toBe(expected)
  })

  it('formats Western digits as Persian digits', () => {
    const expected = String.fromCharCode(...Array.from({ length: 10 }, (_, i) => 0x06F0 + i))
    expect(formatNumerals('0123456789', 'arabext')).toBe(expected)
  })
})
