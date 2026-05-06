import { CipherOptions } from '../types'
import { removeNonAlpha } from '../utils/input'

/**
 * Columnar Transposition cipher implementation
 */
export class ColumnarTranspositionCipher {
  encode(text: string, key: string): string {
    if (!key || key.length === 0) {
      throw new Error('Columnar transposition requires a key')
    }

    const cleanText = removeNonAlpha(text).toUpperCase()
    const keyLength = key.length

    // Create numeric key based on alphabetical order
    const numericKey = this.getNumericKey(key)

    // Pad text if necessary
    const paddedLength = Math.ceil(cleanText.length / keyLength) * keyLength
    const paddedText = cleanText.padEnd(paddedLength, 'X')

    // Arrange text in rows
    const rows = []
    for (let i = 0; i < paddedText.length; i += keyLength) {
      rows.push(paddedText.slice(i, i + keyLength))
    }

    // Read columns in order of numeric key
    let result = ''
    for (let i = 1; i <= keyLength; i++) {
      const colIndex = numericKey.indexOf(i)
      for (const row of rows) {
        result += row[colIndex]
      }
    }

    return result
  }

  decode(text: string, key: string): string {
    if (!key || key.length === 0) {
      throw new Error('Columnar transposition requires a key')
    }

    const keyLength = key.length
    const numericKey = this.getNumericKey(key)
    const numRows = Math.ceil(text.length / keyLength)

    // Calculate column lengths
    const colLengths: number[] = new Array(keyLength).fill(numRows)
    const remainder = text.length % keyLength
    if (remainder !== 0) {
      for (let i = remainder; i < keyLength; i++) {
        colLengths[i]--
      }
    }

    // Extract columns from ciphertext
    const columns: string[] = new Array(keyLength).fill('')
    let textIndex = 0
    for (let i = 1; i <= keyLength; i++) {
      const colIndex = numericKey.indexOf(i)
      const colLength = colLengths[colIndex]
      columns[colIndex] = text.slice(textIndex, textIndex + colLength)
      textIndex += colLength
    }

    // Reconstruct plaintext by reading rows
    let result = ''
    for (let row = 0; row < numRows; row++) {
      for (let col = 0; col < keyLength; col++) {
        if (row < columns[col].length) {
          result += columns[col][row]
        }
      }
    }

    return result
  }

  private getNumericKey(key: string): number[] {
    const keyUpper = key.toUpperCase()
    const indexed = keyUpper.split('').map((char, i) => ({ char, index: i }))
    indexed.sort((a, b) => a.char.localeCompare(b.char))

    const numeric = new Array(key.length)
    indexed.forEach((item, sortedIndex) => {
      numeric[item.index] = sortedIndex + 1
    })

    return numeric
  }
}

export function encode(text: string, options: CipherOptions): string {
  if (!options.key) {
    throw new Error('Columnar transposition requires a key option')
  }
  const cipher = new ColumnarTranspositionCipher()
  return cipher.encode(text, options.key)
}

export function decode(text: string, options: CipherOptions): string {
  if (!options.key) {
    throw new Error('Columnar transposition requires a key option')
  }
  const cipher = new ColumnarTranspositionCipher()
  return cipher.decode(text, options.key)
}
