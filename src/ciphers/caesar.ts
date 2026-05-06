import { CipherOptions } from '../types'

/**
 * Caesar cipher implementation
 */
export class CaesarCipher {
  private alphabet: string
  private reverseMap: Map<string, number>

  constructor(options?: CipherOptions) {
    this.alphabet =
      options?.alphabet || 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
    this.reverseMap = new Map(this.alphabet.split('').map((char, i) => [char, i]))
  }

  encode(text: string, shift: number = 3): string {
    return this.shift(text, shift)
  }

  decode(text: string, shift: number = 3): string {
    return this.shift(text, -shift)
  }

  private shift(text: string, shift: number): string {
    return text
      .split('')
      .map((char) => {
        if (!this.reverseMap.has(char)) {
          return char
        }

        const index = this.reverseMap.get(char)!
        const alphabetLength = this.alphabet.length

        // Determine which alphabet set (lowercase or uppercase)
        const isLowerCase = char === char.toLowerCase()
        const alphabetSet = isLowerCase ? 26 : 26
        const setStartIndex = isLowerCase ? 0 : 26

        const alphabetIndex = index - setStartIndex
        const wrappedIndex = ((alphabetIndex + shift) % alphabetSet + alphabetSet) % alphabetSet
        const normalizedIndex = setStartIndex + wrappedIndex

        return this.alphabet[normalizedIndex]
      })
      .join('')
  }
}

export function encode(text: string, options: CipherOptions): string {
  const cipher = new CaesarCipher(options)
  return cipher.encode(text, options.shift || 3)
}

export function decode(text: string, options: CipherOptions): string {
  const cipher = new CaesarCipher(options)
  return cipher.decode(text, options.shift || 3)
}
