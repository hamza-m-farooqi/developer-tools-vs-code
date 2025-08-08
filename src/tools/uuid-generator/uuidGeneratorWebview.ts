/**
 * Returns the HTML for the UUID Generator & Validator tool webview.
 * Professional VS Code extension design with clean, minimal interface.
 */
export function getUuidGeneratorWebviewHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>UUID Generator & Validator</title>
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
    
    .generation-section {
      margin-bottom: 32px;
    }
    
    .controls {
      display: flex;
      gap: 12px;
      align-items: center;
      margin-bottom: 16px;
      flex-wrap: wrap;
    }
    
    .btn {
      background: var(--vscode-button-background);
      color: var(--vscode-button-foreground);
      border: 1px solid var(--vscode-button-background);
      border-radius: 2px;
      padding: 6px 12px;
      font-size: 12px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
      transition: background-color 0.1s;
      font-weight: 500;
    }
    
    .btn:hover:not(:disabled) {
      background: var(--vscode-button-hoverBackground);
    }
    
    .btn:active {
      background: var(--vscode-button-hoverBackground);
    }
    
    .btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    
    .btn-secondary {
      background: var(--vscode-button-secondaryBackground);
      color: var(--vscode-button-secondaryForeground);
      border-color: var(--vscode-button-border, transparent);
    }
    
    .btn-secondary:hover:not(:disabled) {
      background: var(--vscode-button-secondaryHoverBackground);
    }
    
    .quantity-input {
      background: var(--vscode-input-background);
      color: var(--vscode-input-foreground);
      border: 1px solid var(--vscode-input-border);
      border-radius: 2px;
      padding: 4px 8px;
      font-size: 12px;
      width: 60px;
      text-align: center;
    }
    
    .quantity-input:focus {
      outline: 1px solid var(--vscode-focusBorder);
      outline-offset: -1px;
    }
    
    .output-section {
      background: var(--vscode-input-background);
      border: 1px solid var(--vscode-input-border);
      border-radius: 3px;
      margin-bottom: 32px;
      overflow: hidden;
    }
    
    .output-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 12px;
      background: var(--vscode-tab-inactiveBackground);
      border-bottom: 1px solid var(--vscode-panel-border);
      font-size: 12px;
      font-weight: 500;
    }
    
    .output-title {
      color: var(--vscode-tab-inactiveForeground);
    }
    
    .output-actions {
      display: flex;
      gap: 8px;
    }
    
    .icon-btn {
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
    
    .icon-btn:hover:not(:disabled) {
      background: var(--vscode-button-secondaryHoverBackground);
    }
    
    .icon-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    
    .output-content {
      padding: 12px;
      font-family: var(--vscode-editor-font-family, 'Consolas', 'Courier New', monospace);
      font-size: var(--vscode-editor-font-size, 13px);
      line-height: 1.5;
      background: transparent;
      color: var(--vscode-editor-foreground);
      min-height: 200px;
      max-height: 400px;
      overflow-y: auto;
      white-space: pre-wrap;
      word-break: break-all;
    }
    
    .output-content.empty {
      color: var(--vscode-input-placeholderForeground);
      opacity: 0.6;
      font-style: italic;
    }
    
    .validator-section {
      background: var(--vscode-input-background);
      border: 1px solid var(--vscode-input-border);
      border-radius: 3px;
      overflow: hidden;
    }
    
    .validator-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 12px;
      background: var(--vscode-tab-inactiveBackground);
      border-bottom: 1px solid var(--vscode-panel-border);
      font-size: 12px;
      font-weight: 500;
    }
    
    .validator-title {
      color: var(--vscode-tab-inactiveForeground);
    }
    
    .validator-content {
      padding: 12px;
    }
    
    .validator-input {
      width: 100%;
      background: transparent;
      color: var(--vscode-editor-foreground);
      border: 1px solid var(--vscode-input-border);
      border-radius: 2px;
      padding: 8px 12px;
      font-family: var(--vscode-editor-font-family, 'Consolas', 'Courier New', monospace);
      font-size: var(--vscode-editor-font-size, 13px);
      margin-bottom: 12px;
    }
    
    .validator-input::placeholder {
      color: var(--vscode-input-placeholderForeground);
      opacity: 0.6;
    }
    
    .validator-input:focus {
      outline: 1px solid var(--vscode-focusBorder);
      outline-offset: -1px;
    }
    
    .validator-result {
      padding: 12px;
      border-radius: 3px;
      font-size: 12px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .validator-result.valid {
      background: var(--vscode-testing-iconPassed, #4CAF50);
      color: white;
    }
    
    .validator-result.invalid {
      background: var(--vscode-testing-iconFailed, #f44336);
      color: white;
    }
    
    .validator-result.neutral {
      background: var(--vscode-badge-background);
      color: var(--vscode-badge-foreground);
    }
    
    .uuid-info {
      margin-top: 12px;
      padding: 12px;
      background: var(--vscode-textBlockQuote-background);
      border-left: 4px solid var(--vscode-textBlockQuote-border);
      font-size: 11px;
      color: var(--vscode-descriptionForeground);
      display: none;
    }
    
    .uuid-info.show {
      display: block;
    }
    
    .info-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 4px;
    }
    
    .info-row:last-child {
      margin-bottom: 0;
    }
    
    .info-label {
      font-weight: 500;
      color: var(--vscode-foreground);
    }
    
    @media (max-width: 768px) {
      body {
        padding: 12px;
      }
      
      .controls {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 class="title">UUID Generator & Validator</h1>
      <p class="description">Generate RFC 4122 compliant UUIDs (v4) and validate existing UUIDs with bulk generation support</p>
    </div>
    
    <div class="generation-section">
      <div class="controls">
        <button class="btn" id="generateOneBtn">
          <span>🎲</span> Generate One
        </button>
        <input 
          type="number" 
          id="quantityInput" 
          class="quantity-input" 
          value="50" 
          min="1" 
          max="10000"
          title="Number of UUIDs to generate (1-10000)"
        >
        <button class="btn" id="generateMultipleBtn">
          <span>📋</span> Generate Multiple
        </button>
      </div>
      
      <div class="output-section">
        <div class="output-header">
          <span class="output-title">Generated UUIDs</span>
          <div class="output-actions">
            <button class="icon-btn" id="copyBtn" disabled title="Copy all UUIDs">
              <span>📋</span> Copy
            </button>
            <button class="icon-btn" id="clearBtn" disabled title="Clear output">
              <span>🗑️</span> Clear
            </button>
          </div>
        </div>
        <div class="output-content empty" id="outputContent">
          Generated UUIDs will appear here...
        </div>
      </div>
    </div>
    
    <div class="validator-section">
      <div class="validator-header">
        <span class="validator-title">UUID Validator</span>
      </div>
      <div class="validator-content">
        <input 
          type="text" 
          id="validatorInput" 
          class="validator-input"
          placeholder="Enter UUID to validate (e.g., 123e4567-e89b-12d3-a456-426614174000)"
          spellcheck="false"
        >
        <div class="validator-result neutral" id="validatorResult">
          <span>ℹ️</span>
          <span>Enter a UUID to validate</span>
        </div>
        <div class="uuid-info" id="uuidInfo">
          <div class="info-row">
            <span class="info-label">Format:</span>
            <span id="infoFormat">-</span>
          </div>
          <div class="info-row">
            <span class="info-label">Version:</span>
            <span id="infoVersion">-</span>
          </div>
          <div class="info-row">
            <span class="info-label">Variant:</span>
            <span id="infoVariant">-</span>
          </div>
          <div class="info-row">
            <span class="info-label">Length:</span>
            <span id="infoLength">-</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <script>
    const generateOneBtn = document.getElementById('generateOneBtn');
    const generateMultipleBtn = document.getElementById('generateMultipleBtn');
    const quantityInput = document.getElementById('quantityInput');
    const outputContent = document.getElementById('outputContent');
    const copyBtn = document.getElementById('copyBtn');
    const clearBtn = document.getElementById('clearBtn');
    const validatorInput = document.getElementById('validatorInput');
    const validatorResult = document.getElementById('validatorResult');
    const uuidInfo = document.getElementById('uuidInfo');
    const infoFormat = document.getElementById('infoFormat');
    const infoVersion = document.getElementById('infoVersion');
    const infoVariant = document.getElementById('infoVariant');
    const infoLength = document.getElementById('infoLength');

    // Generate UUID v4
    function generateUUID() {
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
      });
    }

    // Validate UUID
    function validateUUID(uuid) {
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
      return uuidRegex.test(uuid);
    }

    // Get UUID info
    function getUUIDInfo(uuid) {
      if (!validateUUID(uuid)) {
        return null;
      }

      const cleanUuid = uuid.replace(/-/g, '');
      const version = parseInt(cleanUuid[12], 16);
      const variantBits = parseInt(cleanUuid[16], 16);
      
      let variant;
      if ((variantBits & 0x8) === 0) {
        variant = 'NCS backward compatibility';
      } else if ((variantBits & 0xC) === 0x8) {
        variant = 'RFC 4122';
      } else if ((variantBits & 0xE) === 0xC) {
        variant = 'Microsoft GUID';
      } else {
        variant = 'Reserved for future use';
      }

      return {
        format: 'Standard UUID format',
        version: \`Version \${version}\`,
        variant: variant,
        length: \`\${uuid.length} characters\`
      };
    }

    // Update output content
    function updateOutput(content) {
      if (content) {
        outputContent.textContent = content;
        outputContent.classList.remove('empty');
        copyBtn.disabled = false;
        clearBtn.disabled = false;
      } else {
        outputContent.textContent = 'Generated UUIDs will appear here...';
        outputContent.classList.add('empty');
        copyBtn.disabled = true;
        clearBtn.disabled = true;
      }
    }

    // Generate single UUID
    generateOneBtn.addEventListener('click', () => {
      const uuid = generateUUID();
      updateOutput(uuid);
    });

    // Generate multiple UUIDs
    generateMultipleBtn.addEventListener('click', () => {
      const quantity = Math.max(1, Math.min(10000, parseInt(quantityInput.value) || 50));
      quantityInput.value = quantity;
      
      const uuids = [];
      for (let i = 0; i < quantity; i++) {
        uuids.push(generateUUID());
      }
      
      updateOutput(uuids.join('\\n'));
    });

    // Copy to clipboard
    copyBtn.addEventListener('click', async () => {
      if (outputContent.textContent && !copyBtn.disabled) {
        try {
          await navigator.clipboard.writeText(outputContent.textContent);
          const originalText = copyBtn.innerHTML;
          copyBtn.innerHTML = '<span>✓</span> Copied';
          setTimeout(() => {
            copyBtn.innerHTML = originalText;
          }, 1500);
        } catch (err) {
          // Fallback for older browsers
          const textarea = document.createElement('textarea');
          textarea.value = outputContent.textContent;
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
          
          const originalText = copyBtn.innerHTML;
          copyBtn.innerHTML = '<span>✓</span> Copied';
          setTimeout(() => {
            copyBtn.innerHTML = originalText;
          }, 1500);
        }
      }
    });

    // Clear output
    clearBtn.addEventListener('click', () => {
      updateOutput(null);
    });

    // Validate UUID input
    validatorInput.addEventListener('input', () => {
      const uuid = validatorInput.value.trim();
      
      if (!uuid) {
        validatorResult.innerHTML = '<span>ℹ️</span><span>Enter a UUID to validate</span>';
        validatorResult.className = 'validator-result neutral';
        uuidInfo.classList.remove('show');
        return;
      }

      if (validateUUID(uuid)) {
        validatorResult.innerHTML = '<span>✅</span><span>Valid UUID</span>';
        validatorResult.className = 'validator-result valid';
        
        const info = getUUIDInfo(uuid);
        if (info) {
          infoFormat.textContent = info.format;
          infoVersion.textContent = info.version;
          infoVariant.textContent = info.variant;
          infoLength.textContent = info.length;
          uuidInfo.classList.add('show');
        }
      } else {
        validatorResult.innerHTML = '<span>❌</span><span>Invalid UUID format</span>';
        validatorResult.className = 'validator-result invalid';
        uuidInfo.classList.remove('show');
      }
    });

    // Quantity input validation
    quantityInput.addEventListener('input', () => {
      const value = parseInt(quantityInput.value);
      if (isNaN(value) || value < 1) {
        quantityInput.value = 1;
      } else if (value > 10000) {
        quantityInput.value = 10000;
      }
    });

    // Initialize
    updateOutput(null);
  </script>
</body>
</html>
`;
}