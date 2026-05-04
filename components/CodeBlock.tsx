"use client";

import { useState, useEffect } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import hljs from "highlight.js";
import "highlight.js/styles/github-dark.css";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
}

export function CodeBlock({
  code,
  language = "text",
  filename,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Highlight code on mount
  const [highlightedCode, setHighlightedCode] = useState(code);

  useEffect(() => {
    const langMap: Record<string, string> = {
      typescript: "typescript",
      tsx: "typescript",
      javascript: "javascript",
      jsx: "javascript",
      bash: "bash",
      sql: "sql",
      css: "css",
      html: "html",
      json: "json",
    };

    const lang = langMap[language] || language;
    if (hljs.getLanguage(lang)) {
      const result = hljs.highlight(code, { language: lang });
      setHighlightedCode(result.value);
    }
  }, [code, language]);

  // Language labels
  const getLanguageLabel = (lang: string): string => {
    const labels: Record<string, string> = {
      typescript: "TS",
      tsx: "TSX",
      javascript: "JS",
      jsx: "JSX",
      bash: "Bash",
      sql: "SQL",
      css: "CSS",
      html: "HTML",
      json: "JSON",
      text: "Text",
    };
    return labels[lang] || lang.toUpperCase();
  };

  return (
    <div
      className={cn(
        "relative group rounded-lg overflow-hidden border bg-muted",
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-muted/80 border-b">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground uppercase">
            {getLanguageLabel(language)}
          </span>
          {filename && (
            <>
              <span className="text-muted-foreground">·</span>
              <span className="text-xs text-muted-foreground">{filename}</span>
            </>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={copyToClipboard}
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-500" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Code with syntax highlighting */}
      <pre className="p-4 overflow-x-auto text-sm leading-relaxed bg-slate-900">
        <code
          className="font-mono whitespace-pre hljs"
          dangerouslySetInnerHTML={{ __html: highlightedCode }}
        />
      </pre>
    </div>
  );
}
