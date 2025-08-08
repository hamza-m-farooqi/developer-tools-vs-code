import { defineExtension } from "reactive-vscode";
import * as vscode from "vscode";
import * as path from "path";
import { tools, Tool } from "./tools";
import { getToolWebviewHtml } from "./webviewHtml";

const { activate, deactivate } = defineExtension((context) => {
  // Create webview panel for tools menu
  let toolsMenuPanel: vscode.WebviewPanel | undefined;

  function createToolsMenuWebview() {
    if (toolsMenuPanel) {
      toolsMenuPanel.reveal();
      return;
    }

    const iconPath = {
      light: vscode.Uri.file(path.join(context.extensionPath, 'res', 'icon.png')),
      dark: vscode.Uri.file(path.join(context.extensionPath, 'res', 'icon.png'))
    };

    toolsMenuPanel = vscode.window.createWebviewPanel(
      'developer-tools-menu',
      'Developer Tools',
      vscode.ViewColumn.One,
      {
        enableScripts: true,
        retainContextWhenHidden: true
      }
    );
    toolsMenuPanel.iconPath = iconPath;

    toolsMenuPanel.webview.html = getToolsMenuHtml();

    // Handle messages from webview
    toolsMenuPanel.webview.onDidReceiveMessage((message) => {
      if (message.command === 'openTool') {
        const tool = tools.find(t => t.id === message.toolId);
        if (tool) {
          openTool(tool);
        }
      }
    });

    toolsMenuPanel.onDidDispose(() => {
      toolsMenuPanel = undefined;
    });
  }

  function openTool(tool: Tool) {
    const panel = vscode.window.createWebviewPanel(
      "developer-tools-tool-page",
      tool.label,
      vscode.ViewColumn.One,
      { enableScripts: true }
    );
    panel.webview.html = getToolWebviewHtml(tool);
  }

  function getToolIcon(toolId: string): string {
    const icons: Record<string, string> = {
      'json-viewer': '📋',
      'text-compare': '🔍',
      'case-converter': '🔤',
      'uuid-generator': '🆔',
      'base64-converter': '🔐',
      'json-to-typescript': '📝',
      'jwt-decoder': '🔑',
      'sql-formatter': '🗃️',
      'number-base-converter': '🔢',
      'csv-json-converter': '📊',
      'image-format-converter': '🖼️',
      'markdown': '📖',
      'cron-calculator': '⏰',
      'regex-generator': '🎯',
      'playground': '🎮',
      'timestamp': '📅',
      'hash-generator': '🔐',
      'url-encoder': '🌐',
      'lorem-generator': '📄',
      'qr-code-generator': '⚡',
      'color-palette': '🎨'
    };
    return icons[toolId] || '🛠️';
  }

  function getToolsMenuHtml(): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Developer Tools</title>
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
      text-align: center;
      margin-bottom: 32px;
      padding-bottom: 24px;
      border-bottom: 1px solid var(--vscode-panel-border);
    }
    
    .title {
      font-size: 28px;
      font-weight: 600;
      margin: 0 0 8px 0;
      color: var(--vscode-foreground);
    }
    
    .subtitle {
      font-size: 16px;
      color: var(--vscode-descriptionForeground);
      margin: 0;
    }
    
    .search-container {
      margin-bottom: 24px;
      position: relative;
    }
    
    .search-input {
      width: 100%;
      padding: 12px 16px 12px 40px;
      background: var(--vscode-input-background);
      border: 1px solid var(--vscode-input-border);
      border-radius: 6px;
      color: var(--vscode-input-foreground);
      font-size: 14px;
      outline: none;
    }
    
    .search-input:focus {
      border-color: var(--vscode-focusBorder);
      box-shadow: 0 0 0 1px var(--vscode-focusBorder);
    }
    
    .search-icon {
      position: absolute;
      left: 14px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--vscode-input-placeholderForeground);
      font-size: 16px;
    }
    
    .tools-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 20px;
      margin-bottom: 32px;
    }
    
    .tool-card {
      background: var(--vscode-sideBar-background);
      border: 1px solid var(--vscode-panel-border);
      border-radius: 8px;
      padding: 20px;
      cursor: pointer;
      transition: all 0.2s ease;
      position: relative;
      overflow: hidden;
    }
    
    .tool-card:hover {
      border-color: var(--vscode-focusBorder);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    
    .tool-card:active {
      transform: translateY(0);
      box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    }
    
    .tool-icon {
      font-size: 24px;
      margin-bottom: 12px;
      opacity: 0.8;
    }
    
    .tool-title {
      font-size: 16px;
      font-weight: 600;
      margin: 0 0 8px 0;
      color: var(--vscode-foreground);
    }
    
    .tool-description {
      font-size: 13px;
      color: var(--vscode-descriptionForeground);
      margin: 0;
      line-height: 1.5;
    }
    
    .tool-card::after {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      background: linear-gradient(45deg, transparent, var(--vscode-focusBorder, #007ACC), transparent);
      opacity: 0;
      transition: opacity 0.2s ease;
    }
    
    .tool-card:hover::after {
      opacity: 0.1;
    }
    
    .no-results {
      text-align: center;
      padding: 40px;
      color: var(--vscode-descriptionForeground);
      font-style: italic;
    }
    
    .stats {
      text-align: center;
      padding: 20px;
      color: var(--vscode-descriptionForeground);
      font-size: 12px;
      border-top: 1px solid var(--vscode-panel-border);
    }
    
    @media (max-width: 768px) {
      .tools-grid {
        grid-template-columns: 1fr;
      }
      
      body {
        padding: 16px;
      }
      
      .title {
        font-size: 24px;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 class="title">🛠️ Developer Tools</h1>
      <p class="subtitle">Essential utilities for developers, all in one place</p>
    </div>
    
    <div class="search-container">
      <div class="search-icon">🔍</div>
      <input 
        type="text" 
        class="search-input" 
        placeholder="Search tools..." 
        id="searchInput"
      >
    </div>
    
    <div class="tools-grid" id="toolsGrid">
      ${tools.map(tool => `
        <div class="tool-card" data-tool-id="${tool.id}" onclick="openTool('${tool.id}')">
          <div class="tool-icon">${getToolIcon(tool.id)}</div>
          <h3 class="tool-title">${tool.label}</h3>
          <p class="tool-description">${tool.description}</p>
        </div>
      `).join('')}
    </div>
    
    <div class="stats">
      <span id="toolCount">${tools.length}</span> tools available
    </div>
  </div>

  <script>
    const vscode = acquireVsCodeApi();
    const searchInput = document.getElementById('searchInput');
    const toolsGrid = document.getElementById('toolsGrid');
    const toolCount = document.getElementById('toolCount');
    
    const allTools = ${JSON.stringify(tools)};

    function openTool(toolId) {
      vscode.postMessage({
        command: 'openTool',
        toolId: toolId
      });
    }

    function getToolIcon(toolId) {
      const icons = {
        'json-viewer': '📋',
        'text-compare': '🔍',
        'case-converter': '🔤',
        'uuid-generator': '🆔',
        'base64-converter': '🔐',
        'json-to-typescript': '📝',
        'jwt-decoder': '🔑',
        'sql-formatter': '🗃️',
        'number-base-converter': '🔢',
        'csv-json-converter': '📊',
        'image-format-converter': '🖼️',
        'markdown': '📖',
        'cron-calculator': '⏰',
        'regex-generator': '🎯',
        'playground': '🎮',
        'timestamp': '📅',
        'hash-generator': '🔐',
        'url-encoder': '🌐',
        'lorem-generator': '📄',
        'qr-code-generator': '⚡',
        'color-palette': '🎨'
      };
      return icons[toolId] || '🛠️';
    }

    function filterTools() {
      const searchTerm = searchInput.value.toLowerCase();
      const filteredTools = allTools.filter(tool => 
        tool.label.toLowerCase().includes(searchTerm) ||
        tool.description.toLowerCase().includes(searchTerm) ||
        tool.id.toLowerCase().includes(searchTerm)
      );

      if (filteredTools.length === 0) {
        toolsGrid.innerHTML = '<div class="no-results">No tools found matching your search.</div>';
        toolCount.textContent = '0';
      } else {
        toolsGrid.innerHTML = filteredTools.map(tool => \`
          <div class="tool-card" data-tool-id="\${tool.id}" onclick="openTool('\${tool.id}')">
            <div class="tool-icon">\${getToolIcon(tool.id)}</div>
            <h3 class="tool-title">\${tool.label}</h3>
            <p class="tool-description">\${tool.description}</p>
          </div>
        \`).join('');
        toolCount.textContent = filteredTools.length;
      }
    }

    searchInput.addEventListener('input', filterTools);
    
    // Focus search input on load
    searchInput.focus();
  </script>
</body>
</html>`;
  }

  // Register commands
  context.subscriptions.push(
    vscode.commands.registerCommand('developer-tools.openMenu', () => {
      createToolsMenuWebview();
    }),

    vscode.commands.registerCommand('developer-tools.openTool', (tool: Tool) => {
      openTool(tool);
    })
  );

  // Auto-open menu on activation (optional)
  createToolsMenuWebview();
});

export { activate, deactivate };
