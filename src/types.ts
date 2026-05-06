export type CipherType = 'caesar' | 'atbash' | 'columnar' | 'playfair'
export type CipherMode = 'encode' | 'decode'

export interface CipherOptions {
  shift?: number
  key?: string
  alphabet?: string
}

export interface CipherResult {
  input: string
  output: string
}

export interface CipherOperation {
  type: CipherType
  mode: CipherMode
  inputs: string[]
  options: CipherOptions
}

export type MultiInput = string[]
