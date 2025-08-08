export interface Tool {
  id: string;
  label: string;
  description: string;
}

export const tools: Tool[] = [
  {
    id: 'json-viewer',
    label: 'JSON Viewer',
    description: 'Easily view and format JSON data for better readability.',
  },
  {
    id: 'text-compare',
    label: 'Text Compare',
    description: 'Compare two pieces of text to identify differences quickly.',
  },
  {
    id: 'case-converter',
    label: 'Case Converter',
    description: 'Convert text between camelCase, snake_case, kebab-case and more.',
  },
  {
    id: 'uuid-generator',
    label: 'UUID Generator',
    description: 'Generate unique identifiers for your applications.',
  },
  {
    id: 'base64-converter',
    label: 'Base64 Converter',
    description: 'Encode or decode Base64 strings effortlessly.',
  },
  {
    id: 'json-to-typescript',
    label: 'JSON to TypeScript',
    description: 'Convert JSON objects to TypeScript interfaces and types.',
  },
  {
    id: 'jwt-decoder',
    label: 'JWT Decoder',
    description: 'Decode and verify JSON Web Tokens (JWT) securely.',
  },
  {
    id: 'sql-formatter',
    label: 'SQL Formatter',
    description: 'Format and beautify SQL queries with keyword highlighting.',
  },
  {
    id: 'number-base-converter',
    label: 'Number Base Converter',
    description: 'Convert numbers between binary, octal, decimal, and hex.',
  },
  {
    id: 'csv-json-converter',
    label: 'CSV ↔ JSON Converter',
    description: 'Convert between CSV and JSON formats with header support.',
  },
  {
    id: 'image-format-converter',
    label: 'Image Format Converter',
    description: 'Convert images between PNG, JPEG, WebP, and BMP formats.',
  },
  {
    id: 'markdown',
    label: 'Markdown',
    description: 'Write, preview, and edit Markdown files with ease.',
  },
  {
    id: 'cron-calculator',
    label: 'Cron Calculator',
    description: 'Generate and validate cron expressions with ease.',
  },
  {
    id: 'regex-generator',
    label: 'Regex Generator',
    description: 'Create and test regular expressions interactively.',
  },
  {
    id: 'playground',
    label: 'Playground',
    description: 'Experiment with code snippets in an interactive environment.',
  },
  {
    id: 'timestamp',
    label: 'Timestamp',
    description: 'Convert timestamps to human-readable dates and vice versa.',
  },
  {
    id: 'hash-generator',
    label: 'Hash Generator',
    description: 'Generate MD5, SHA-1, SHA-256, and SHA-512 hashes.',
  },
  {
    id: 'url-encoder',
    label: 'URL Encoder',
    description: 'Encode and decode URLs and URI components safely.',
  },
  {
    id: 'lorem-generator',
    label: 'Lorem Generator',
    description: 'Generate placeholder text for designs and layouts.',
  },
  {
    id: 'qr-code-generator',
    label: 'QR Code Generator',
    description: 'Create QR codes for text, URLs, contact info, and more.',
  },
  {
    id: 'color-palette',
    label: 'Color Palette',
    description: 'Generate beautiful color palettes using color theory.',
  },
];
