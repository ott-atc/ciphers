# 🔐 Cipher Encoder/Decoder

A comprehensive web-based application for encoding and decoding messages using multiple cipher algorithms.

## Features

- **Multiple Cipher Support:**
  - Caesar Cipher (configurable shift)
  - Atbash Cipher (reverse alphabet)
  - Columnar Transposition (key-based)
  - Playfair Cipher (5x5 matrix digraph)

- **Multi-String Input:** Process multiple strings at once with formats like `"String 1", "String 2"`

- **Clean Web UI:** Modern, responsive interface built with React and TypeScript

- **Easy to Use:** Simple controls for mode selection (encode/decode) and cipher configuration

## Project Structure

```
src/
├── ciphers/
│   ├── caesar.ts                 # Caesar cipher implementation
│   ├── atbash.ts                 # Atbash cipher implementation
│   ├── columnarTransposition.ts  # Columnar transposition implementation
│   ├── playfair.ts               # Playfair cipher implementation
│   └── index.ts                  # Cipher operations hub
├── ui/
│   ├── App.tsx                   # Main application component
│   ├── CipherForm.tsx            # Input form component
│   ├── ResultPanel.tsx           # Results display component
│   ├── CipherSelector.tsx        # Cipher selection component
│   └── App.css                   # Application styling
├── utils/
│   ├── input.ts                  # Multi-string input parsing
│   └── format.ts                 # Result formatting utilities
├── types.ts                      # TypeScript types and interfaces
├── index.tsx                     # Application entry point
└── index.css                     # Global styles
public/
├── index.html                    # HTML template
config/
├── package.json                  # Project dependencies
├── tsconfig.json                 # TypeScript configuration
├── tsconfig.node.json            # TypeScript Node configuration
└── vite.config.ts                # Vite bundler configuration
```

## Setup Instructions

### Prerequisites

- Node.js (v18+)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd "c:\Users\otter\Code Sandbox"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

## Usage

### Caesar Cipher
- Select Caesar from cipher type
- Enter a shift value (default: 3)
- Enter text to encode/decode
- Click Encode or Decode

### Atbash Cipher
- Select Atbash from cipher type
- No key required (uses reversed alphabet)
- Enter text and select mode
- Click Encode/Decode (operation is symmetric)

### Columnar Transposition
- Select Columnar Transposition
- Provide a key (e.g., "SECRET")
- Enter text to encode/decode
- Click to process

### Playfair Cipher
- Select Playfair
- Provide a key (default: "PLAYFAIR")
- Enter text to encode/decode
- Click to process

## Multi-String Input

You can process multiple strings at once by entering them in quoted format:

```
"Hello", "World", "Test"
```

Each string will be processed separately and results displayed individually.

## Technical Details

### Types

- **CipherType**: 'caesar' | 'atbash' | 'columnar' | 'playfair'
- **CipherMode**: 'encode' | 'decode'
- **CipherOptions**: Configuration object with optional shift, key, and alphabet properties

### Cipher Implementations

Each cipher module exports:
- `encode(text: string, options: CipherOptions): string`
- `decode(text: string, options: CipherOptions): string`

### Core Operations

The `src/ciphers/index.ts` file provides:
- `encodeCipher()`: Route to appropriate cipher encoder
- `decodeCipher()`: Route to appropriate cipher decoder
- `processCipherOperation()`: Batch process multiple inputs

## Development

### Available Scripts

- `npm run dev`: Start development server with hot reload
- `npm run build`: Create optimized production build
- `npm run preview`: Preview production build

### Code Organization

- All cipher logic is isolated in `src/ciphers/`
- UI components are in `src/ui/`
- Utility functions are in `src/utils/`
- Type definitions are centralized in `src/types.ts`

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

MIT

## Future Enhancements

- Additional ciphers (Vigenère, Substitution, etc.)
- Batch processing with file upload
- Encryption/decryption history
- Custom alphabet support
- Dark mode theme
