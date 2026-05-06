import { CipherResult } from '../types'

/**
 * Format results for display
 */
export function formatResults(results: CipherResult[]): string[] {
  return results.map((r) => `${r.input} → ${r.output}`)
}

/**
 * Join multiple results
 */
export function joinResults(results: CipherResult[], separator = '\n'): string {
  return formatResults(results).join(separator)
}

/**
 * Format a single result
 */
export function formatSingleResult(input: string, output: string): string {
  return `${input} → ${output}`
}

/**
 * Preserve quoting for multiple values in original format
 */
export function formatMultipleInputsPreserveQuoting(inputs: string[]): string {
  if (inputs.length === 1) {
    return inputs[0]
  }
  return inputs.map((s) => `"${s}"`).join(', ')
}
