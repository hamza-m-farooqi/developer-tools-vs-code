/**
 * Returns the HTML for the Case Converter tool webview.
 * Professional VS Code extension design with clean, minimal interface.
 */
export function getCaseConverterWebviewHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Case Converter</title>
  <style>
    * {
      box-sizing: border-box;
    }
    
    body {
      font-family: var(--vscode-font-family, 'Segoe UI', system-ui, sans-serif);
      font-size: var(--vscode-font-size, 13px);
      margin: 0;
      padding: 20px;
      background: var(--vscode-editor-background);
      color: var(--vscode-editor-foreground);
      line-height: 1.4;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .header {
      margin-bottom: 24px;
      border-bottom: 1px solid var(--vscode-panel-border);
      padding-bottom: 16px;
    }
    
    .title {
      font-size: 20px;
      font-weight: 600;
      margin: 0 0 6px 0;
      color: var(--vscode-foreground);
    }
    
    .description {
      font-size: 13px;
      color: var(--vscode-descriptionForeground);
      margin: 0;
    }
    
    .input-section {
      margin-bottom: 24px;
    }
    
    .input-panel {
      background: var(--vscode-input-background);
      border: 1px solid var(--vscode-input-border);
      border-radius: 3px;
      overflow: hidden;
    }
    
    .input-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 12px;
      background: var(--vscode-tab-inactiveBackground);
      border-bottom: 1px solid var(--vscode-panel-border);
      font-size: 12px;
      font-weight: 500;
    }
    
    .input-title {
      color: var(--vscode-tab-inactiveForeground);
    }
    
    .input-actions {
      display: flex;
      gap: 8px;
    }
    
    .btn {
      background: var(--vscode-button-secondaryBackground);
      color: var(--vscode-button-secondaryForeground);
      border: 1px solid var(--vscode-button-border, transparent);
      border-radius: 2px;
      padding: 4px 8px;
      font-size: 11px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 4px;
      transition: background-color 0.1s;
    }
    
    .btn:hover:not(:disabled) {
      background: var(--vscode-button-secondaryHoverBackground);
    }
    
    .btn:active {
      background: var(--vscode-button-secondaryHoverBackground);
    }
    
    .btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    
    .input-textarea {
      width: 100%;
      min-height: 120px;
      background: transparent;
      color: var(--vscode-editor-foreground);
      border: none;
      outline: none;
      padding: 12px;
      font-family: var(--vscode-editor-font-family, 'Consolas', 'Courier New', monospace);
      font-size: var(--vscode-editor-font-size, 13px);
      line-height: 1.5;
      resize: vertical;
    }
    
    .input-textarea::placeholder {
      color: var(--vscode-input-placeholderForeground);
      opacity: 0.6;
    }
    
    .input-textarea:focus {
      outline: 1px solid var(--vscode-focusBorder);
      outline-offset: -1px;
    }
    
    .conversions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }
    
    .conversion-card {
      background: var(--vscode-input-background);
      border: 1px solid var(--vscode-input-border);
      border-radius: 3px;
      overflow: hidden;
      transition: border-color 0.1s;
    }
    
    .conversion-card:hover {
      border-color: var(--vscode-focusBorder);
    }
    
    .conversion-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 12px;
      background: var(--vscode-tab-inactiveBackground);
      border-bottom: 1px solid var(--vscode-panel-border);
    }
    
    .conversion-title {
      font-weight: 600;
      font-size: 12px;
      color: var(--vscode-foreground);
    }
    
    .conversion-example {
      font-size: 10px;
      color: var(--vscode-descriptionForeground);
      margin-top: 2px;
    }
    
    .conversion-actions {
      display: flex;
      gap: 4px;
    }
    
    .icon-btn {
      background: transparent;
      border: none;
      color: var(--vscode-icon-foreground);
      cursor: pointer;
      padding: 2px 4px;
      border-radius: 2px;
      font-size: 12px;
      transition: background-color 0.1s;
    }
    
    .icon-btn:hover {
      background: var(--vscode-toolbar-hoverBackground);
    }
    
    .icon-btn:active {
      background: var(--vscode-toolbar-activeBackground);
    }
    
    .conversion-output {
      padding: 12px;
      font-family: var(--vscode-editor-font-family, 'Consolas', 'Courier New', monospace);
      font-size: var(--vscode-editor-font-size, 13px);
      line-height: 1.5;
      background: transparent;
      color: var(--vscode-editor-foreground);
      min-height: 60px;
      word-break: break-word;
      white-space: pre-wrap;
    }
    
    .conversion-output.empty {
      color: var(--vscode-input-placeholderForeground);
      opacity: 0.6;
      font-style: italic;
    }
    
    .categories {
      margin-top: 32px;
    }
    
    .category-title {
      font-size: 14px;
      font-weight: 600;
      margin: 24px 0 12px 0;
      color: var(--vscode-foreground);
      border-bottom: 1px solid var(--vscode-panel-border);
      padding-bottom: 4px;
    }
    
    .category-title:first-child {
      margin-top: 0;
    }
    
    .shortcuts-info {
      background: var(--vscode-textBlockQuote-background);
      border-left: 4px solid var(--vscode-textBlockQuote-border);
      padding: 12px;
      margin-top: 24px;
      font-size: 12px;
      color: var(--vscode-descriptionForeground);
    }
    
    .shortcuts-title {
      font-weight: 600;
      margin-bottom: 8px;
      color: var(--vscode-foreground);
    }
    
    @media (max-width: 768px) {
      .conversions-grid {
        grid-template-columns: 1fr;
      }
      
      body {
        padding: 12px;
      }
      
      .input-actions {
        flex-wrap: wrap;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 class="title">Case Converter</h1>
      <p class="description">Convert text between different case formats including camelCase, snake_case, kebab-case and more</p>
    </div>
    
    <div class="input-section">
      <div class="input-panel">
        <div class="input-header">
          <span class="input-title">Input Text</span>
          <div class="input-actions">
            <button class="btn" id="loadSampleBtn" title="Load sample text">
              <span>📄</span> Load Sample
            </button>
            <button class="btn" id="clearBtn" title="Clear input">
              <span>🗑️</span> Clear
            </button>
          </div>
        </div>
        <textarea 
          id="inputText" 
          class="input-textarea"
          placeholder="Enter your text here to convert to different cases..."
          spellcheck="false"
        ></textarea>
      </div>
    </div>
    
    <div class="conversions-grid" id="conversionsGrid">
      <!-- Conversion cards will be generated by JavaScript -->
    </div>
    
    <div class="categories">
      <div class="shortcuts-info">
        <div class="shortcuts-title">Supported Conversions:</div>
        <div><strong>Programming Cases:</strong> camelCase, PascalCase, snake_case, CONSTANT_CASE</div>
        <div><strong>Web & File Cases:</strong> kebab-case, dot.case, path/case</div>
        <div><strong>Text Cases:</strong> UPPERCASE, lowercase, Title Case, Sentence case</div>
        <div><strong>Special Cases:</strong> aLtErNaTiNg CaSe and more</div>
      </div>
    </div>
  </div>

  <script>
    const inputText = document.getElementById('inputText');
    const conversionsGrid = document.getElementById('conversionsGrid');
    const loadSampleBtn = document.getElementById('loadSampleBtn');
    const clearBtn = document.getElementById('clearBtn');

    // Case conversion definitions
    const conversions = [
      {
        name: 'lowercase',
        example: 'hello world',
        convert: (text) => text.toLowerCase()
      },
      {
        name: 'UPPERCASE',
        example: 'HELLO WORLD',
        convert: (text) => text.toUpperCase()
      },
      {
        name: 'Title Case',
        example: 'Hello World',
        convert: (text) => text.replace(/\\b\\w+/g, (word) => 
          word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      },
      {
        name: 'camelCase',
        example: 'helloWorld',
        convert: (text) => {
          return text.replace(/(?:^\\w|[A-Z]|\\b\\w)/g, (word, index) => {
            return index === 0 ? word.toLowerCase() : word.toUpperCase();
          }).replace(/\\s+/g, '').replace(/[^a-zA-Z0-9]/g, '');
        }
      },
      {
        name: 'PascalCase',
        example: 'HelloWorld',
        convert: (text) => {
          return text.replace(/(?:^\\w|[A-Z]|\\b\\w)/g, (word) => {
            return word.toUpperCase();
          }).replace(/\\s+/g, '').replace(/[^a-zA-Z0-9]/g, '');
        }
      },
      {
        name: 'snake_case',
        example: 'hello_world',
        convert: (text) => {
          return text.replace(/\\W+/g, ' ')
            .split(/ |\\B(?=[A-Z])/)
            .map(word => word.toLowerCase())
            .join('_')
            .replace(/^_+|_+$/g, '');
        }
      },
      {
        name: 'kebab-case',
        example: 'hello-world',
        convert: (text) => {
          return text.replace(/\\W+/g, ' ')
            .split(/ |\\B(?=[A-Z])/)
            .map(word => word.toLowerCase())
            .join('-')
            .replace(/^-+|-+$/g, '');
        }
      },
      {
        name: 'CONSTANT_CASE',
        example: 'HELLO_WORLD',
        convert: (text) => {
          return text.replace(/\\W+/g, ' ')
            .split(/ |\\B(?=[A-Z])/)
            .map(word => word.toUpperCase())
            .join('_')
            .replace(/^_+|_+$/g, '');
        }
      },
      {
        name: 'dot.case',
        example: 'hello.world',
        convert: (text) => {
          return text.replace(/\\W+/g, ' ')
            .split(/ |\\B(?=[A-Z])/)
            .map(word => word.toLowerCase())
            .join('.')
            .replace(/^\\.+|\\.+$/g, '');
        }
      },
      {
        name: 'path/case',
        example: 'hello/world',
        convert: (text) => {
          return text.replace(/\\W+/g, ' ')
            .split(/ |\\B(?=[A-Z])/)
            .map(word => word.toLowerCase())
            .join('/')
            .replace(/^\\/+|\\/+$/g, '');
        }
      },
      {
        name: 'Sentence case',
        example: 'Hello world',
        convert: (text) => {
          return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
        }
      },
      {
        name: 'aLtErNaTiNg CaSe',
        example: 'hElLo WoRlD',
        convert: (text) => {
          return text.split('').map((char, index) => 
            index % 2 === 0 ? char.toLowerCase() : char.toUpperCase()
          ).join('');
        }
      }
    ];

    // Create conversion cards
    function createConversionCards() {
      conversionsGrid.innerHTML = '';
      
      conversions.forEach((conversion, index) => {
        const card = document.createElement('div');
        card.className = 'conversion-card';
        card.innerHTML = \`
          <div class="conversion-header">
            <div>
              <div class="conversion-title">\${conversion.name}</div>
              <div class="conversion-example">Example: \${conversion.example}</div>
            </div>
            <div class="conversion-actions">
              <button class="icon-btn copy-btn" data-index="\${index}" title="Copy to clipboard">
                📋
              </button>
            
            </div>
          </div>
          <div class="conversion-output empty" id="output-\${index}">
            Converted text will appear here...
          </div>
        \`;
        
        conversionsGrid.appendChild(card);
      });
    }

    // Convert all text
    function convertAllText() {
      const inputValue = inputText.value.trim();
      
      conversions.forEach((conversion, index) => {
        const outputElement = document.getElementById(\`output-\${index}\`);
        
        if (!inputValue) {
          outputElement.textContent = 'Converted text will appear here...';
          outputElement.className = 'conversion-output empty';
        } else {
          try {
            const converted = conversion.convert(inputValue);
            outputElement.textContent = converted || '(empty result)';
            outputElement.className = 'conversion-output';
          } catch (error) {
            outputElement.textContent = \`Error: \${error.message}\`;
            outputElement.className = 'conversion-output empty';
          }
        }
      });
    }

    // Copy to clipboard
    async function copyToClipboard(text, buttonElement) {
      try {
        await navigator.clipboard.writeText(text);
        const originalText = buttonElement.textContent;
        buttonElement.textContent = '✓';
        setTimeout(() => {
          buttonElement.textContent = originalText;
        }, 1500);
      } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        
        const originalText = buttonElement.textContent;
        buttonElement.textContent = '✓';
        setTimeout(() => {
          buttonElement.textContent = originalText;
        }, 1500);
      }
    }

    // Download as file
    function downloadAsFile(text, filename) {
      const blob = new Blob([text], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    // Event listeners
    inputText.addEventListener('input', convertAllText);

    loadSampleBtn.addEventListener('click', () => {
      inputText.value = 'Hello World Example Text';
      convertAllText();
    });

    clearBtn.addEventListener('click', () => {
      inputText.value = '';
      convertAllText();
    });

    // Handle copy and download buttons
    conversionsGrid.addEventListener('click', (e) => {
      if (e.target.classList.contains('copy-btn')) {
        const index = parseInt(e.target.dataset.index);
        const outputElement = document.getElementById(\`output-\${index}\`);
        const text = outputElement.textContent;
        
        if (text && !outputElement.classList.contains('empty')) {
          copyToClipboard(text, e.target);
        }
      } else if (e.target.classList.contains('download-btn')) {
        const index = parseInt(e.target.dataset.index);
        const outputElement = document.getElementById(\`output-\${index}\`);
        const text = outputElement.textContent;
        const conversionName = conversions[index].name;
        
        if (text && !outputElement.classList.contains('empty')) {
          const filename = \`converted_\${conversionName.replace(/\\s+/g, '_').toLowerCase()}.txt\`;
          downloadAsFile(text, filename);
        }
      }
    });

    // Initialize
    createConversionCards();
    convertAllText();
  </script>
</body>
</html>
`;
}

//   <button class="icon-btn download-btn" data-index="\${index}" title="Download as file">
//                 💾
//               </button>