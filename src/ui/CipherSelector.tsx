import React from 'react'
import { CipherType } from '../types'

interface CipherSelectorProps {
  cipherType: CipherType
  onCipherChange: (type: CipherType) => void
}

const cipherOptions: { value: CipherType; label: string; description: string }[] = [
  {
    value: 'caesar',
    label: 'Caesar',
    description: 'Shift cipher - shift letters by a fixed number',
  },
  {
    value: 'atbash',
    label: 'Atbash',
    description: 'Reverse alphabet cipher - map to reversed alphabet',
  },
  {
    value: 'columnar',
    label: 'Columnar Transposition',
    description: 'Rearrange text columns using a key',
  },
  {
    value: 'playfair',
    label: 'Playfair',
    description: 'Digraph substitution cipher using a 5x5 matrix',
  },
]

export default function CipherSelector({ cipherType, onCipherChange }: CipherSelectorProps) {
  return (
    <div className="cipher-selector">
      <label htmlFor="cipher-select">Select Cipher:</label>
      <select
        id="cipher-select"
        value={cipherType}
        onChange={(e) => onCipherChange(e.target.value as CipherType)}
        className="cipher-select"
      >
        {cipherOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label} - {option.description}
          </option>
        ))}
      </select>
    </div>
  )
}
