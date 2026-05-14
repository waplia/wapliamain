import { useState } from "react";
import { inputCls } from "./AdminLayout";

interface Props {
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}

// Lightweight Markdown editor: textarea + live preview tab.
// Renders a minimal subset of Markdown (headings, paragraphs, bold, italic,
// inline code, links, lists, code blocks). The public site already has a
// richer renderer for rendered posts; this is purely for editing preview.
export function MarkdownEditor({ value, onChange, rows = 18 }: Props) {
  const [tab, setTab] = useState<"write" | "preview">("write");
  return (
    <div>
      <div className="flex gap-1 mb-2">
        <TabBtn active={tab === "write"} onClick={() => setTab("write")}>Write</TabBtn>
        <TabBtn active={tab === "preview"} onClick={() => setTab("preview")}>Preview</TabBtn>
      </div>
      {tab === "write" ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          className={`${inputCls} font-mono text-sm leading-relaxed`}
          spellCheck={false}
          placeholder="Write Markdown here…"
        />
      ) : (
        <div
          className="prose prose-invert max-w-none p-4 bg-slate-950 border border-slate-700 rounded-lg min-h-[12rem]"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(value) }}
        />
      )}
      <div className="mt-1 text-xs text-slate-500">
        Supports headings (#), bold (**), italic (*), `inline code`, links [text](url),
        bullet/numbered lists, and ```code blocks```.
      </div>
    </div>
  );
}

function TabBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1 rounded-t text-xs font-medium ${active ? "bg-slate-950 border border-b-0 border-slate-700 text-white" : "text-slate-400 hover:text-white"}`}
    >
      {children}
    </button>
  );
}

function escape(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Only allow safe URL schemes in markdown links so untrusted CMS content
// cannot inject `javascript:` or `data:` URLs into the public site. Anything
// that doesn't pass is rendered as a relative `#`.
function safeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (/^(https?:|mailto:|tel:|\/|#|\.)/i.test(trimmed)) {
    return trimmed
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
  return "#";
}

function inline(s: string): string {
  return escape(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, text: string, url: string) =>
      `<a href="${safeUrl(url)}" target="_blank" rel="noreferrer noopener">${text}</a>`,
    );
}

export function renderMarkdown(src: string): string {
  const lines = src.split(/\r?\n/);
  const out: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("```")) {
      i++; const code: string[] = [];
      while (i < lines.length && !lines[i].startsWith("```")) { code.push(lines[i]); i++; }
      i++;
      out.push(`<pre><code>${escape(code.join("\n"))}</code></pre>`);
      continue;
    }
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) { out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); i++; continue; }
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push(`<li>${inline(lines[i].replace(/^\s*[-*]\s+/, ""))}</li>`); i++; }
      out.push(`<ul>${items.join("")}</ul>`); continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { items.push(`<li>${inline(lines[i].replace(/^\s*\d+\.\s+/, ""))}</li>`); i++; }
      out.push(`<ol>${items.join("")}</ol>`); continue;
    }
    if (line.trim() === "") { i++; continue; }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() !== "" && !lines[i].startsWith("#") && !lines[i].startsWith("```") && !/^\s*[-*\d]/.test(lines[i])) {
      para.push(lines[i]); i++;
    }
    out.push(`<p>${inline(para.join(" "))}</p>`);
  }
  return out.join("\n");
}
