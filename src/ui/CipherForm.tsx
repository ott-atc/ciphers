import React from 'react'
import { CipherType, CipherOptions } from '../types'

interface CipherFormProps {
  cipherType: CipherType
  input: string
  options: CipherOptions
  onInputChange: (value: string) => void
  onOptionsChange: (options: CipherOptions) => void
}

export default function CipherForm({
  cipherType,
  input,
  options,
  onInputChange,
  onOptionsChange,
}: CipherFormProps) {
  return (
    <div className="cipher-form">
      <div className="form-group">
        <label htmlFor="input">
          Input Text (e.g., "Hello", "World" or multiple: "Hello", "World")
        </label>
        <textarea
          id="input"
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder='Enter text or multiple texts like: "String 1", "String 2"'
          rows={4}
          className="input-textarea"
        />
      </div>

      {cipherType === 'caesar' && (
        <div className="form-group">
          <label htmlFor="shift">
            Shift Value (default: 3)
          </label>
          <input
            id="shift"
            type="number"
            value={options.shift || 3}
            onChange={(e) => onOptionsChange({ ...options, shift: parseInt(e.target.value) })}
            min={1}
            max={25}
            className="number-input"
          />
        </div>
      )}

      {cipherType === 'columnar' && (
        <div className="form-group">
          <label htmlFor="columnar-key">Key (e.g., "SECRET")</label>
          <input
            id="columnar-key"
            type="text"
            value={options.key || ''}
            onChange={(e) => onOptionsChange({ ...options, key: e.target.value })}
            placeholder="Enter key for columnar transposition"
            className="text-input"
          />
        </div>
      )}

      {cipherType === 'playfair' && (
        <div className="form-group">
          <label htmlFor="playfair-key">Key (default: "PLAYFAIR")</label>
          <input
            id="playfair-key"
            type="text"
            value={options.key || 'PLAYFAIR'}
            onChange={(e) => onOptionsChange({ ...options, key: e.target.value })}
            placeholder="Enter key for playfair cipher"
            className="text-input"
          />
        </div>
      )}

      {cipherType === 'atbash' && (
        <div className="form-group info">
          <p>ℹ️ Atbash cipher requires no key. It maps each letter to its reverse in the alphabet.</p>
        </div>
      )}
    </div>
  )
}
