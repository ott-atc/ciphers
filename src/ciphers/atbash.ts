import { CipherOptions } from '../types'

/**
 * Atbash cipher implementation
 * Maps alphabet to reversed alphabet
 */
export class AtbashCipher {
  private alphabet: string
  private reversed: string
  private map: Map<string, string>

  constructor(options?: CipherOptions) {
    this.alphabet =
      options?.alphabet || 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const lowerAlpha = 'abcdefghijklmnopqrstuvwxyz'
    const upperAlpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    this.reversed = lowerAlpha.split('').reverse().join('') + upperAlpha.split('').reverse().join('')
    this.map = new Map(
      (lowerAlpha + upperAlpha)
        .split('')
        .map((char, i) => [char, this.reversed[i]])
    )
  }

  encode(text: string): string {
    return text
      .split('')
      .map((char) => this.map.get(char) || char)
      .join('')
  }

  decode(text: string): string {
    // Atbash is symmetric, so decode is same as encode
    return this.encode(text)
  }
}

export function encode(text: string, options?: CipherOptions): string {
  const cipher = new AtbashCipher(options)
  return cipher.encode(text)
}

export function decode(text: string, options?: CipherOptions): string {
  const cipher = new AtbashCipher(options)
  return cipher.decode(text)
}
