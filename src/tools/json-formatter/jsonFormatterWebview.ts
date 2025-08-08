/**
 * Returns the HTML for the JSON Formatter & Validator tool webview.
 * Professional VS Code extension design with clean, minimal interface.
 */
export function getJsonFormatterWebviewHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>JSON Formatter & Validator</title>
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
    
    .content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      height: calc(100vh - 140px);
      min-height: 400px;
    }
    
    .panel {
      display: flex;
      flex-direction: column;
      background: var(--vscode-input-background);
      border: 1px solid var(--vscode-input-border);
      border-radius: 3px;
    }
    
    .panel-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 12px;
      background: var(--vscode-tab-inactiveBackground);
      border-bottom: 1px solid var(--vscode-panel-border);
      font-size: 12px;
      font-weight: 500;
    }
    
    .panel-title {
      color: var(--vscode-tab-inactiveForeground);
    }
    
    .panel-actions {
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
    
    .btn-primary {
      background: var(--vscode-button-background);
      color: var(--vscode-button-foreground);
      border-color: var(--vscode-button-background);
    }
    
    .btn-primary:hover:not(:disabled) {
      background: var(--vscode-button-hoverBackground);
    }
    
    textarea {
      flex: 1;
      width: 100%;
      background: transparent;
      color: var(--vscode-editor-foreground);
      border: none;
      outline: none;
      padding: 12px;
      font-family: var(--vscode-editor-font-family, 'Consolas', 'Courier New', monospace);
      font-size: var(--vscode-editor-font-size, 13px);
      line-height: 1.5;
      resize: none;
      tab-size: 2;
    }
    
    textarea::placeholder {
      color: var(--vscode-input-placeholderForeground);
      opacity: 0.6;
    }
    
    textarea:focus {
      outline: 1px solid var(--vscode-focusBorder);
      outline-offset: -1px;
    }
    
    .error {
      color: var(--vscode-errorForeground) !important;
    }
    
    .status {
      padding: 6px 12px;
      font-size: 11px;
      background: var(--vscode-statusBar-background);
      color: var(--vscode-statusBar-foreground);
      border-top: 1px solid var(--vscode-panel-border);
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .status-icon {
      width: 12px;
      height: 12px;
      display: inline-block;
    }
    
    .status-success {
      color: var(--vscode-terminal-ansiGreen, #4CAF50);
    }
    
    .status-error {
      color: var(--vscode-errorForeground);
    }
    
    @media (max-width: 768px) {
      .content {
        grid-template-columns: 1fr;
        height: auto;
      }
      
      body {
        padding: 12px;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 class="title">JSON Formatter & Validator</h1>
      <p class="description">Format and validate JSON with real-time error detection</p>
    </div>
    
    <div class="content">
      <div class="panel">
        <div class="panel-header">
          <span class="panel-title">Input JSON</span>
          <div class="panel-actions">
            <button class="btn" id="loadSampleBtn" title="Load sample JSON">
              <span>📄</span> Sample
            </button>
            <button class="btn" id="clearBtn" title="Clear input">
              <span>🗑️</span> Clear
            </button>
          </div>
        </div>
        <textarea 
          id="input" 
          placeholder="Paste or type your JSON here..."
          spellcheck="false"
        ></textarea>
        <div class="status" id="inputStatus">
          <span class="status-icon">ⓘ</span>
          <span>Ready to validate JSON</span>
        </div>
      </div>
      
      <div class="panel">
        <div class="panel-header">
          <span class="panel-title">Formatted Output</span>
          <div class="panel-actions">
            <button class="btn btn-primary" id="copyBtn" title="Copy formatted JSON" disabled>
              <span>📋</span> Copy
            </button>
          </div>
        </div>
        <textarea 
          id="output" 
          placeholder="Formatted JSON will appear here..."
          readonly
          spellcheck="false"
        ></textarea>
        <div class="status" id="outputStatus">
          <span class="status-icon">⏳</span>
          <span>Waiting for valid JSON input</span>
        </div>
      </div>
    </div>
  </div>

  <script>
    const input = document.getElementById('input');
    const output = document.getElementById('output');
    const clearBtn = document.getElementById('clearBtn');
    const loadSampleBtn = document.getElementById('loadSampleBtn');
    const copyBtn = document.getElementById('copyBtn');
    const inputStatus = document.getElementById('inputStatus');
    const outputStatus = document.getElementById('outputStatus');

    const sampleJson = {
      "name": "VS Code Extension",
      "version": "1.0.0",
      "description": "A professional JSON formatter",
      "author": {
        "name": "Developer",
        "email": "dev@example.com"
      },
      "dependencies": {
        "lodash": "^4.17.21",
        "axios": "^1.0.0"
      },
      "scripts": {
        "build": "npm run compile",
        "test": "jest"
      },
      "keywords": ["json", "formatter", "validator"],
      "active": true,
      "count": 42
    };

    function updateStatus(element, icon, message, className = '') {
      element.innerHTML = \`<span class="status-icon">\${icon}</span><span>\${message}</span>\`;
      element.className = \`status \${className}\`;
    }

    function formatJson() {
      const inputValue = input.value.trim();
      
      if (!inputValue) {
        output.value = '';
        copyBtn.disabled = true;
        updateStatus(inputStatus, 'ⓘ', 'Ready to validate JSON');
        updateStatus(outputStatus, '⏳', 'Waiting for valid JSON input');
        return;
      }

      try {
        const parsed = JSON.parse(inputValue);
        const formatted = JSON.stringify(parsed, null, 2);
        
        output.value = formatted;
        output.classList.remove('error');
        copyBtn.disabled = false;
        
        const lines = formatted.split('\\n').length;
        const chars = formatted.length;
        
        updateStatus(inputStatus, '✓', 'Valid JSON', 'status-success');
        updateStatus(outputStatus, '✓', \`Formatted • \${lines} lines • \${chars} characters\`, 'status-success');
        
      } catch (error) {
        output.value = \`Error: \${error.message}\`;
        output.classList.add('error');
        copyBtn.disabled = true;
        
        updateStatus(inputStatus, '✗', \`Invalid JSON: \${error.message}\`, 'status-error');
        updateStatus(outputStatus, '✗', 'Cannot format invalid JSON', 'status-error');
      }
    }

    // Event listeners
    input.addEventListener('input', formatJson);

    clearBtn.addEventListener('click', () => {
      input.value = '';
      output.value = '';
      copyBtn.disabled = true;
      updateStatus(inputStatus, 'ⓘ', 'Ready to validate JSON');
      updateStatus(outputStatus, '⏳', 'Waiting for valid JSON input');
    });

    loadSampleBtn.addEventListener('click', () => {
      input.value = JSON.stringify(sampleJson, null, 2);
      formatJson();
    });

    copyBtn.addEventListener('click', async () => {
      if (output.value && !copyBtn.disabled) {
        try {
          await navigator.clipboard.writeText(output.value);
          const originalText = copyBtn.innerHTML;
          copyBtn.innerHTML = '<span>✓</span> Copied';
          setTimeout(() => {
            copyBtn.innerHTML = originalText;
          }, 1500);
        } catch (err) {
          // Fallback for older browsers
          output.select();
          document.execCommand('copy');
        }
      }
    });

    // Initialize
    formatJson();
  </script>
</body>
</html>
`;
}