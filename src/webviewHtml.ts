import type { Tool } from "./tools";
import { getJsonFormatterWebviewHtml } from "./tools/json-formatter/jsonFormatterWebview";
import { getTextCompareWebviewHtml } from "./tools/text-comparer/textComparerWebview"
import { getCaseConverterWebviewHtml } from "./tools/case-converter/caseConverterWebview"
import { getUuidGeneratorWebviewHtml } from "./tools/uuid-generator/uuidGeneratorWebview"

export function getToolWebviewHtml(tool: Tool): string {
  if (tool.id === "json-viewer") {
    return getJsonFormatterWebviewHtml();
  }
  else if (tool.id ==="text-compare"){
    return getTextCompareWebviewHtml();
  }
  else if (tool.id ==="case-converter"){
    return getCaseConverterWebviewHtml();
  }
  else if (tool.id ==="uuid-generator"){
    return getUuidGeneratorWebviewHtml();
  }
  // Default placeholder for other tools
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${tool.label}</title>
  <style>
    body {
      font-family: var(--vscode-font-family, sans-serif);
      margin: 0;
      padding: 2rem;
      background: var(--vscode-editor-background, #1e1e1e);
      color: var(--vscode-editor-foreground, #d4d4d4);
    }
    .container {
      max-width: 600px;
      margin: 2rem auto;
      background: var(--vscode-sideBar-background, #252526);
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      padding: 2rem;
    }
    h1 {
      margin-top: 0;
      font-size: 2rem;
      color: var(--vscode-titleBar-activeForeground, #fff);
    }
    p {
      font-size: 1.2rem;
      color: var(--vscode-descriptionForeground, #cccccc);
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>${tool.label}</h1>
    <p>${tool.description}</p>
    <p style="margin-top:2rem;opacity:0.7;">(Tool UI coming soon...)</p>
  </div>
</body>
</html>`;
}
