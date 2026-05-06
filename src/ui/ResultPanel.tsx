import React from 'react'
import { CipherResult } from '../types'
import { formatResults } from '../utils/format'

interface ResultPanelProps {
  results: CipherResult[]
}

export default function ResultPanel({ results }: ResultPanelProps) {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const copyAllOutputs = () => {
    const outputs = results.map((r) => r.output).join('\n')
    navigator.clipboard.writeText(outputs)
  }

  return (
    <div className="result-panel">
      <div className="result-header">
        <h2>Results</h2>
        <button className="copy-all-button" onClick={copyAllOutputs}>
          Copy All Outputs
        </button>
      </div>

      <div className="result-list">
        {results.map((result, index) => (
          <div key={index} className="result-item">
            <div className="result-content">
              <div className="result-input">
                <strong>Input:</strong> {result.input}
              </div>
              <div className="result-output">
                <strong>Output:</strong> {result.output}
              </div>
            </div>
            <button
              className="copy-button"
              onClick={() => copyToClipboard(result.output)}
              title="Copy output"
            >
              📋 Copy
            </button>
          </div>
        ))}
      </div>

      <div className="result-summary">
        <p>Processed {results.length} input(s)</p>
      </div>
    </div>
  )
}
