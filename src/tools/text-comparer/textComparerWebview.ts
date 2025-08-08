/**
 * Returns the HTML for the Text Difference Analyzer tool webview.
 * Professional VS Code extension design for comparing text documents.
 */
export function getTextCompareWebviewHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Text Difference Analyzer</title>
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
      max-width: 1400px;
      margin: 0 auto;
    }
    
    .header {
      margin-bottom: 24px;
      border-bottom: 1px solid var(--vscode-panel-border);
      padding-bottom: 16px;
    }
    
    .title {
      font-size: 24px;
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
      grid-template-columns: 1fr 1fr 1fr;
      gap: 20px;
      height: calc(100vh - 140px);
      min-height: 600px;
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
      font-weight: 600;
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
    
    .clear-btn {
      background: transparent;
      border: none;
      color: var(--vscode-descriptionForeground);
      cursor: pointer;
      padding: 2px 4px;
      border-radius: 2px;
      font-size: 16px;
      line-height: 1;
    }
    
    .clear-btn:hover {
      background: var(--vscode-toolbar-hoverBackground);
      color: var(--vscode-foreground);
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
      min-height: 10em;
      max-height: 300px;
      overflow-y: auto;
    }
    
    textarea::placeholder {
      color: var(--vscode-input-placeholderForeground);
      opacity: 0.6;
    }
    
    textarea:focus {
      outline: 1px solid var(--vscode-focusBorder);
      outline-offset: -1px;
    }
    
    .diff-output {
      flex: 1;
      padding: 12px;
      font-family: var(--vscode-editor-font-family, 'Consolas', 'Courier New', monospace);
      font-size: var(--vscode-editor-font-size, 13px);
      line-height: 1.5;
      overflow-y: auto;
      white-space: pre-wrap;
      word-wrap: break-word;
    }
    
    .diff-placeholder {
      color: var(--vscode-input-placeholderForeground);
      opacity: 0.6;
      text-align: center;
      padding-top: 50px;
    }
    
    .diff-line {
      display: block;
      margin: 0;
      padding: 2px 4px;
      border-left: 3px solid transparent;
    }
    
    .diff-added {
      background: var(--vscode-diffEditor-insertedTextBackground, rgba(155, 185, 85, 0.2));
      border-left-color: var(--vscode-diffEditor-insertedLineBackground, #9bb955);
      color: var(--vscode-editor-foreground);
    }
    
    .diff-removed {
      background: var(--vscode-diffEditor-removedTextBackground, rgba(255, 0, 0, 0.2));
      border-left-color: var(--vscode-diffEditor-removedLineBackground, #ff0000);
      color: var(--vscode-editor-foreground);
    }
    
    .diff-char-added {
      background: var(--vscode-diffEditor-insertedTextBackground, rgba(155, 185, 85, 0.3));
      color: var(--vscode-editor-foreground);
    }
    
    .diff-char-removed {
      background: var(--vscode-diffEditor-removedTextBackground, rgba(255, 0, 0, 0.3));
      color: var(--vscode-editor-foreground);
      text-decoration: line-through;
    }
    
    .diff-modified {
      border-left-color: var(--vscode-diffEditor-border, #ffa500);
      background: var(--vscode-diffEditor-unchangedRegionBackground, transparent);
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
    
    .status-info {
      color: var(--vscode-terminal-ansiBlue, #2196F3);
    }
    
    @media (max-width: 1024px) {
      .content {
        grid-template-columns: 1fr;
        grid-template-rows: auto auto 1fr;
        height: auto;
      }
      
      body {
        padding: 12px;
      }
    }
    
    @media (min-width: 1025px) and (max-width: 1200px) {
      .content {
        grid-template-columns: 1fr 1fr;
        grid-template-rows: auto 1fr;
      }
      
      .differences-panel {
        grid-column: 1 / -1;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 class="title">Text Difference Analyzer</h1>
      <p class="description">Compare two text documents and highlight differences with line-by-line comparison</p>
    </div>
    
    <div class="content">
      <div class="panel">
        <div class="panel-header">
          <span class="panel-title">Original Text</span>
          <div class="panel-actions">
            <button class="btn" id="clearOriginalBtn" title="Clear original text">
              <span>🗑️</span> Clear
            </button>
          </div>
        </div>
        <textarea 
          id="originalText" 
          placeholder="Enter or paste original text here..."
          spellcheck="false"
          rows="10"
        ></textarea>
        <div class="status" id="originalStatus">
          <span class="status-icon">📄</span>
          <span>0 lines, 0 characters</span>
        </div>
      </div>
      
      <div class="panel">
        <div class="panel-header">
          <span class="panel-title">Modified Text</span>
          <div class="panel-actions">
            <button class="btn" id="clearModifiedBtn" title="Clear modified text">
              <span>🗑️</span> Clear
            </button>
          </div>
        </div>
        <textarea 
          id="modifiedText" 
          placeholder="Enter or paste modified text here..."
          spellcheck="false"
          rows="10"
        ></textarea>
        <div class="status" id="modifiedStatus">
          <span class="status-icon">📝</span>
          <span>0 lines, 0 characters</span>
        </div>
      </div>
      
      <div class="panel differences-panel">
        <div class="panel-header">
          <span class="panel-title">Differences</span>
        </div>
        <div class="diff-output" id="diffOutput">
          <div class="diff-placeholder">Enter text in both fields to see differences</div>
        </div>
        <div class="status" id="diffStatus">
          <span class="status-icon">⏳</span>
          <span>Waiting for text input</span>
        </div>
      </div>
    </div>
  </div>

  <script>
    const originalText = document.getElementById('originalText');
    const modifiedText = document.getElementById('modifiedText');
    const diffOutput = document.getElementById('diffOutput');
    const clearOriginalBtn = document.getElementById('clearOriginalBtn');
    const clearModifiedBtn = document.getElementById('clearModifiedBtn');
    const originalStatus = document.getElementById('originalStatus');
    const modifiedStatus = document.getElementById('modifiedStatus');
    const diffStatus = document.getElementById('diffStatus');

    function updateStatus(element, icon, message, className = '') {
      element.innerHTML = \`<span class="status-icon">\${icon}</span><span>\${message}</span>\`;
      element.className = \`status \${className}\`;
    }

    function updateTextStatus(textarea, statusElement, icon) {
      const text = textarea.value;
      const lines = text ? text.split('\\n').length : 0;
      const chars = text.length;
      const words = text.trim() ? text.trim().split(/\\s+/).length : 0;
      
      updateStatus(statusElement, icon, \`\${lines} lines, \${chars} characters, \${words} words\`);
    }

    function escapeHtml(text) {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    }

    function computeCharacterDiff(str1, str2) {
      const result = [];
      const maxLen = Math.max(str1.length, str2.length);
      let i = 0;
      
      while (i < maxLen) {
        if (i >= str1.length) {
          // Characters only in str2 (added)
          result.push({ type: 'added', char: str2[i] });
        } else if (i >= str2.length) {
          // Characters only in str1 (removed)
          result.push({ type: 'removed', char: str1[i] });
        } else if (str1[i] === str2[i]) {
          // Same character
          result.push({ type: 'unchanged', char: str1[i] });
        } else {
          // Different characters
          result.push({ type: 'removed', char: str1[i] });
          result.push({ type: 'added', char: str2[i] });
        }
        i++;
      }
      
      return result;
    }

    function computeDiff(text1, text2) {
      const lines1 = text1.split('\\n');
      const lines2 = text2.split('\\n');
      const result = [];
      const maxLines = Math.max(lines1.length, lines2.length);
      
      for (let i = 0; i < maxLines; i++) {
        const line1 = lines1[i];
        const line2 = lines2[i];
        
        if (line1 === undefined) {
          // Added line
          result.push({
            type: 'added',
            content: line2,
            lineNum: i + 1,
            isWholeLine: true
          });
        } else if (line2 === undefined) {
          // Removed line
          result.push({
            type: 'removed',
            content: line1,
            lineNum: i + 1,
            isWholeLine: true
          });
        } else if (line1 === line2) {
          // Unchanged line
          result.push({
            type: 'unchanged',
            content: line1,
            lineNum: i + 1,
            isWholeLine: true
          });
        } else {
          // Modified line - compute character-level diff
          const charDiff = computeCharacterDiff(line1, line2);
          result.push({
            type: 'modified',
            lineNum: i + 1,
            charDiff: charDiff,
            isWholeLine: false
          });
        }
      }
      
      return result;
    }

    function renderDiff() {
      const text1 = originalText.value;
      const text2 = modifiedText.value;
      
      if (!text1 && !text2) {
        diffOutput.innerHTML = '<div class="diff-placeholder">Enter text in both fields to see differences</div>';
        updateStatus(diffStatus, '⏳', 'Waiting for text input');
        return;
      }
      
      if (!text1 || !text2) {
        diffOutput.innerHTML = '<div class="diff-placeholder">Enter text in both fields to see differences</div>';
        updateStatus(diffStatus, 'ⓘ', 'Need text in both fields to compare');
        return;
      }

      const diff = computeDiff(text1, text2);
      let html = '';
      let addedChars = 0;
      let removedChars = 0;
      let modifiedLines = 0;

      diff.forEach(item => {
        if (item.isWholeLine) {
          const escapedContent = escapeHtml(item.content || '');
          const prefix = item.type === 'added' ? '+' : item.type === 'removed' ? '-' : ' ';
          
          html += \`<span class="diff-line diff-\${item.type}">\${prefix} \${escapedContent}</span>\\n\`;
          
          if (item.type === 'added') addedChars += (item.content || '').length;
          else if (item.type === 'removed') removedChars += (item.content || '').length;
        } else {
          // Modified line with character-level diff
          html += \`<span class="diff-line diff-modified">~ \`;
          
          item.charDiff.forEach(charItem => {
            const char = charItem.char === '\\n' ? '\\n' : escapeHtml(charItem.char);
            
            if (charItem.type === 'added') {
              html += \`<span class="diff-char-added">\${char}</span>\`;
              addedChars++;
            } else if (charItem.type === 'removed') {
              html += \`<span class="diff-char-removed">\${char}</span>\`;
              removedChars++;
            } else {
              html += char;
            }
          });
          
          html += \`</span>\\n\`;
          modifiedLines++;
        }
      });

      diffOutput.innerHTML = html || '<div class="diff-placeholder">No differences found</div>';
      
      const totalChanges = addedChars + removedChars;
      if (totalChanges === 0) {
        updateStatus(diffStatus, '✓', 'Texts are identical', 'status-success');
      } else {
        const changeText = modifiedLines > 0 ? 
          \`\${totalChanges} character changes (\${addedChars} added, \${removedChars} removed) in \${modifiedLines} modified lines\` :
          \`\${totalChanges} character changes: \${addedChars} added, \${removedChars} removed\`;
        updateStatus(diffStatus, '📊', changeText, 'status-info');
      }
    }

    // Event listeners
    originalText.addEventListener('input', () => {
      updateTextStatus(originalText, originalStatus, '📄');
      renderDiff();
    });

    modifiedText.addEventListener('input', () => {
      updateTextStatus(modifiedText, modifiedStatus, '📝');
      renderDiff();
    });

    clearOriginalBtn.addEventListener('click', () => {
      originalText.value = '';
      updateTextStatus(originalText, originalStatus, '📄');
      renderDiff();
    });

    clearModifiedBtn.addEventListener('click', () => {
      modifiedText.value = '';
      updateTextStatus(modifiedText, modifiedStatus, '📝');
      renderDiff();
    });

    // Initialize
    updateTextStatus(originalText, originalStatus, '📄');
    updateTextStatus(modifiedText, modifiedStatus, '📝');
    renderDiff();
  </script>
</body>
</html>
`;
}
