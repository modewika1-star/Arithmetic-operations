import { parse } from 'mathjs'
import Decimal from 'decimal.js'
import { normalizeNumerals } from '../numbers/number-utils'

type ExpressionNode = {
  type: string
  value?: unknown
  op?: string
  args?: ExpressionNode[]
  content?: ExpressionNode
}

const ALLOWED_OPERATORS = new Set(['+', '-', '*', '/', '%', '^'])

function evaluateNode(node: ExpressionNode): Decimal {
  if (node.type === 'ConstantNode') {
    if (typeof node.value !== 'number' || !Number.isFinite(node.value)) {
      throw new Error('Invalid numeric value')
    }

    return new Decimal(node.value)
  }

  if (node.type === 'ParenthesisNode') {
    if (!node.content) throw new Error('Invalid parentheses')
    return evaluateNode(node.content)
  }

  if (node.type === 'OperatorNode') {
    if (!node.op || !ALLOWED_OPERATORS.has(node.op)) {
      throw new Error('Unsupported mathematical operator')
    }

    const args = node.args ?? []

    if (args.length === 1) {
      const value = evaluateNode(args[0])

      if (node.op === '+') return value
      if (node.op === '-') return value.negated()
    }

    if (args.length === 2) {
      const left = evaluateNode(args[0])
      const right = evaluateNode(args[1])

      switch (node.op) {
        case '+':
          return left.plus(right)
        case '-':
          return left.minus(right)
        case '*':
          return left.times(right)
        case '/':
          if (right.isZero()) throw new Error('Division by zero')
          return left.dividedBy(right)
        case '%':
          if (right.isZero()) throw new Error('Modulo by zero')
          return left.modulo(right)
        case '^':
          return left.pow(right)
      }
    }
  }

  throw new Error('Unsupported mathematical expression')
}

export function evaluateArithmetic(expression: string): number {
  const normalized = normalizeNumerals(expression).trim()

  if (!normalized) {
    throw new Error('Expression cannot be empty')
  }

  if (normalized.length > 500) {
    throw new Error('Expression is too long')
  }

  try {
    const syntaxTree = parse(normalized) as unknown as ExpressionNode
    const result = evaluateNode(syntaxTree)

    if (!result.isFinite()) {
      throw new Error('Result is outside the supported numeric range')
    }

    const numericResult = result.toNumber()

    if (!Number.isFinite(numericResult)) {
      throw new Error('Result is outside the supported numeric range')
    }

    return numericResult
  } catch (error) {
    if (error instanceof Error) throw error
    throw new Error('Invalid mathematical expression')
  }
}
