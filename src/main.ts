import mermaid from "mermaid";
import "./style.css";

const systemMapPath = "/system-map.md";

mermaid.initialize({
  startOnLoad: false,
  securityLevel: "strict",
  theme: "base",
  flowchart: {
    curve: "basis",
    nodeSpacing: 48,
    rankSpacing: 80,
    padding: 20,
    useMaxWidth: false,
    htmlLabels: true,
  },
  themeVariables: {
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
    primaryBorderColor: "#334155",
    lineColor: "#64748b",
    clusterBkg: "#ffffff",
    clusterBorder: "#cbd5e1",
  },
});

const root = document.querySelector<HTMLDivElement>("#app");

if (!root) {
  throw new Error("App root not found");
}

const appRoot = root;

async function loadMarkdownFile(path: string) {
  const response = await fetch(path);

  if (!response.ok) {
    throw new Error(`Could not load Mermaid Markdown file: ${path}`);
  }

  return response.text();
}

function extractMermaidBlock(markdown: string) {
  const match = markdown.match(/```mermaid\s*([\s\S]*?)```/i);
  return match?.[1]?.trim() ?? null;
}

function showError(message: string) {
  appRoot.textContent = message;
}

async function renderSystemMap() {
  try {
    const markdown = await loadMarkdownFile(systemMapPath);
    const diagram = extractMermaidBlock(markdown);

    if (!diagram) {
      throw new Error(`No Mermaid code block found in ${systemMapPath}`);
    }

    const { svg } = await mermaid.render("system-map", diagram);
    appRoot.innerHTML = svg;
  } catch (error) {
    showError(error instanceof Error ? error.message : "Could not render the Mermaid diagram.");
  }
}

renderSystemMap();
