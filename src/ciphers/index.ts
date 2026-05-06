import { CipherType, CipherOptions, CipherResult } from '../types'
import * as caesar from './caesar'
import * as atbash from './atbash'
import * as columnar from './columnarTransposition'
import * as playfair from './playfair'

export function encodeCipher(text: string, cipherType: CipherType, options: CipherOptions): string {
  switch (cipherType) {
    case 'caesar':
      return caesar.encode(text, options)
    case 'atbash':
      return atbash.encode(text, options)
    case 'columnar':
      return columnar.encode(text, options)
    case 'playfair':
      return playfair.encode(text, options)
    default:
      throw new Error(`Unknown cipher type: ${cipherType}`)
  }
}

export function decodeCipher(text: string, cipherType: CipherType, options: CipherOptions): string {
  switch (cipherType) {
    case 'caesar':
      return caesar.decode(text, options)
    case 'atbash':
      return atbash.decode(text, options)
    case 'columnar':
      return columnar.decode(text, options)
    case 'playfair':
      return playfair.decode(text, options)
    default:
      throw new Error(`Unknown cipher type: ${cipherType}`)
  }
}

export function processCipherOperation(
  inputs: string[],
  cipherType: CipherType,
  mode: 'encode' | 'decode',
  options: CipherOptions
): CipherResult[] {
  const processFn = mode === 'encode' ? encodeCipher : decodeCipher

  return inputs.map((input) => ({
    input,
    output: processFn(input, cipherType, options),
  }))
}

export { CaesarCipher } from './caesar'
export { AtbashCipher } from './atbash'
export { ColumnarTranspositionCipher } from './columnarTransposition'
export { PlayfairCipher } from './playfair'
