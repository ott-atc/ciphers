/**
 * Parse multiple input strings from a user entry
 * Handles formats like: "String 1", "String 2" or just String
 */
export function parseMultipleInputs(input: string): string[] {
  const trimmed = input.trim()

  // Check if input contains quoted strings
  const quotedPattern = /"([^"]*)"(?:\s*,\s*)?/g
  const matches = [...trimmed.matchAll(quotedPattern)]

  if (matches.length > 0) {
    return matches.map((match) => match[1])
  }

  // If no quoted strings, split by comma
  if (trimmed.includes(',')) {
    return trimmed
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
  }

  // Otherwise, treat as single input
  return [trimmed]
}

/**
 * Normalize text for cipher processing
 */
export function normalizeText(text: string, preserveSpaces = false): string {
  if (preserveSpaces) {
    return text.replace(/[^a-zA-Z0-9\s]/g, '')
  }
  return text.replace(/[^a-zA-Z0-9]/g, '')
}

/**
 * Remove all non-alphabetic characters
 */
export function removeNonAlpha(text: string): string {
  return text.replace(/[^a-zA-Z]/g, '')
}
