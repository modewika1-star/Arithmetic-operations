import { describe, expect, it } from 'vitest'
import { evaluateArithmetic } from '../../src/lib/math/arithmetic-engine'

describe('Arithmetic Engine', () => {
  it('performs addition and subtraction', () => {
    expect(evaluateArithmetic('15 + 5 - 3')).toBe(17)
  })

  it('performs multiplication and division', () => {
    expect(evaluateArithmetic('12 * 3 / 2')).toBe(18)
  })

  it('respects mathematical operation precedence', () => {
    expect(evaluateArithmetic('2 + 3 * 4')).toBe(14)
  })

  it('supports parentheses', () => {
    expect(evaluateArithmetic('(2 + 3) * 4')).toBe(20)
  })

  it('supports powers and modulo', () => {
    expect(evaluateArithmetic('2^3 + 10%3')).toBe(9)
  })

  it('supports localized Arabic expressions', () => {
    expect(evaluateArithmetic('\u0661\u0660 + \u0665 \u00D7 \u0662')).toBe(20)
  })

  it('preserves decimal arithmetic precision', () => {
    expect(evaluateArithmetic('0.1 + 0.2')).toBe(0.3)
  })

  it('supports unary negative numbers', () => {
    expect(evaluateArithmetic('-5 + 8')).toBe(3)
  })

  it('rejects division by zero', () => {
    expect(() => evaluateArithmetic('10 / 0')).toThrow()
  })

  it('rejects unsupported function calls', () => {
    expect(() => evaluateArithmetic('sqrt(16)')).toThrow()
  })

  it('rejects empty expressions', () => {
    expect(() => evaluateArithmetic('')).toThrow()
  })

  it('rejects unsupported symbols', () => {
    expect(() => evaluateArithmetic('x + 5')).toThrow()
  })
})
