import { CipherOptions } from '../types'
import { removeNonAlpha } from '../utils/input'

/**
 * Playfair cipher implementation
 */
export class PlayfairCipher {
  private matrix: string[][]
  private charToPos: Map<string, [number, number]>

  constructor(key: string = 'PLAYFAIR') {
    this.matrix = this.buildMatrix(key)
    this.charToPos = this.buildCharToPos()
  }

  encode(text: string): string {
    const cleanText = removeNonAlpha(text)
      .toUpperCase()
      .replace(/J/g, 'I')

    const digraphs = this.createDigraphs(cleanText)
    return digraphs.map((digraph) => this.encodeDigraph(digraph)).join('')
  }

  decode(text: string): string {
    const digraphs = this.createDigraphs(text)
    return digraphs.map((digraph) => this.decodeDigraph(digraph)).join('')
  }

  private buildMatrix(key: string): string[][] {
    const cleanKey = removeNonAlpha(key).toUpperCase().replace(/J/g, 'I')
    const seen = new Set<string>()
    let keyChars = ''

    for (const char of cleanKey) {
      if (!seen.has(char)) {
        keyChars += char
        seen.add(char)
      }
    }

    const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ' // No J
    for (const char of alphabet) {
      if (!seen.has(char)) {
        keyChars += char
      }
    }

    const matrix: string[][] = []
    for (let i = 0; i < 5; i++) {
      matrix.push(keyChars.slice(i * 5, i * 5 + 5).split(''))
    }

    return matrix
  }

  private buildCharToPos(): Map<string, [number, number]> {
    const map = new Map<string, [number, number]>()
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 5; j++) {
        map.set(this.matrix[i][j], [i, j])
      }
    }
    return map
  }

  private createDigraphs(text: string): string[] {
    const digraphs: string[] = []
    let current = ''

    for (const char of text) {
      if (char === ' ') continue

      if (current.length === 0) {
        current = char
      } else if (current[0] === char) {
        // Duplicate letter, insert X
        current += 'X'
        digraphs.push(current)
        current = char
      } else {
        current += char
        digraphs.push(current)
        current = ''
      }
    }

    if (current.length === 1) {
      current += 'X'
      digraphs.push(current)
    }

    return digraphs
  }

  private encodeDigraph(digraph: string): string {
    return this.processDigraph(digraph, 1)
  }

  private decodeDigraph(digraph: string): string {
    return this.processDigraph(digraph, -1)
  }

  private processDigraph(digraph: string, direction: number): string {
    const pos1 = this.charToPos.get(digraph[0])
    const pos2 = this.charToPos.get(digraph[1])

    if (!pos1 || !pos2) {
      return digraph
    }

    const [r1, c1] = pos1
    const [r2, c2] = pos2

    if (c1 === c2) {
      // Same column
      const newR1 = (r1 + direction + 5) % 5
      const newR2 = (r2 + direction + 5) % 5
      return this.matrix[newR1][c1] + this.matrix[newR2][c2]
    } else if (r1 === r2) {
      // Same row
      const newC1 = (c1 + direction + 5) % 5
      const newC2 = (c2 + direction + 5) % 5
      return this.matrix[r1][newC1] + this.matrix[r2][newC2]
    } else {
      // Rectangle - swap columns
      return this.matrix[r1][c2] + this.matrix[r2][c1]
    }
  }
}

export function encode(text: string, options: CipherOptions): string {
  const key = options.key || 'PLAYFAIR'
  const cipher = new PlayfairCipher(key)
  return cipher.encode(text)
}

export function decode(text: string, options: CipherOptions): string {
  const key = options.key || 'PLAYFAIR'
  const cipher = new PlayfairCipher(key)
  return cipher.decode(text)
}
