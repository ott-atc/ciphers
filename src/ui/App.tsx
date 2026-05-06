import React, { useState } from 'react'
import { CipherType, CipherMode, CipherOptions, CipherResult } from '../types'
import { parseMultipleInputs } from '../utils/input'
import { processCipherOperation } from '../ciphers'
import CipherSelector from './CipherSelector'
import CipherForm from './CipherForm'
import ResultPanel from './ResultPanel'
import './App.css'

export default function App() {
  const [cipherType, setCipherType] = useState<CipherType>('caesar')
  const [mode, setMode] = useState<CipherMode>('encode')
  const [input, setInput] = useState('')
  const [options, setOptions] = useState<CipherOptions>({ shift: 3 })
  const [results, setResults] = useState<CipherResult[]>([])
  const [error, setError] = useState('')

  const handleProcess = () => {
    try {
      setError('')
      const inputs = parseMultipleInputs(input)
      if (inputs.length === 0 || inputs.every((s) => s.trim() === '')) {
        setError('Please enter at least one input string')
        return
      }

      const processedResults = processCipherOperation(inputs, cipherType, mode, options)
      setResults(processedResults)
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      setError(message)
    }
  }

  const handleCipherChange = (newType: CipherType) => {
    setCipherType(newType)
    setResults([])
    setError('')

    // Reset options based on cipher type
    if (newType === 'caesar') {
      setOptions({ shift: 3 })
    } else if (newType === 'atbash') {
      setOptions({})
    } else if (newType === 'columnar' || newType === 'playfair') {
      setOptions({ key: '' })
    }
  }

  const handleOptionsChange = (newOptions: CipherOptions) => {
    setOptions(newOptions)
  }

  return (
    <div className="container">
      <header className="header">
        <h1>🔐 Cipher Encoder/Decoder</h1>
        <p>Encode and decode messages using various cipher algorithms</p>
      </header>

      <main className="main">
        <div className="control-panel">
          <CipherSelector cipherType={cipherType} onCipherChange={handleCipherChange} />

          <div className="mode-selector">
            <label>
              <input
                type="radio"
                value="encode"
                checked={mode === 'encode'}
                onChange={(e) => setMode(e.target.value as CipherMode)}
              />
              Encode
            </label>
            <label>
              <input
                type="radio"
                value="decode"
                checked={mode === 'decode'}
                onChange={(e) => setMode(e.target.value as CipherMode)}
              />
              Decode
            </label>
          </div>

          <CipherForm
            cipherType={cipherType}
            input={input}
            options={options}
            onInputChange={setInput}
            onOptionsChange={handleOptionsChange}
          />

          <button className="process-button" onClick={handleProcess}>
            {mode === 'encode' ? 'Encode' : 'Decode'}
          </button>

          {error && <div className="error-message">{error}</div>}
        </div>

        {results.length > 0 && <ResultPanel results={results} />}
      </main>
    </div>
  )
}
