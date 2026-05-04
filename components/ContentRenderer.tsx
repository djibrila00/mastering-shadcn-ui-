"use client";

import { Chapter } from "@/types";
import { CodeBlock } from "./CodeBlock";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  CheckCircle,
  Info,
  Lightbulb,
  AlertTriangle,
} from "lucide-react";

interface ContentRendererProps {
  chapter: Chapter;
}

export function ContentRenderer({ chapter }: ContentRendererProps) {
  return (
    <div className="space-y-8">
      {/* Chapter Header */}
      <div className="space-y-2 border-b pb-6">
        <h1 className="text-4xl font-bold tracking-tight">{chapter.title}</h1>
        <p className="text-lg text-muted-foreground">{chapter.description}</p>
      </div>

      {/* Sections */}
      {chapter.sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-20">
          <h2 className="text-2xl font-semibold tracking-tight mb-4">
            {section.title}
          </h2>

          <div className="space-y-4">
            {section.content.map((block, idx) => {
              switch (block.type) {
                case "paragraph":
                  return (
                    <p
                      key={idx}
                      className="text-base leading-7 text-foreground/90"
                    >
                      {block.content}
                    </p>
                  );

                case "heading":
                  return (
                    <h3 key={idx} className="text-xl font-medium mt-6 mb-3">
                      {block.content}
                    </h3>
                  );

                case "code":
                  return (
                    <CodeBlock
                      key={idx}
                      code={block.content || ""}
                      language={block.language || "text"}
                      className="my-4"
                    />
                  );

                case "list":
                  return (
                    <ul key={idx} className="my-4 ml-6 space-y-2">
                      {block.items?.map((item, itemIdx) => (
                        <li
                          key={itemIdx}
                          className="flex items-start gap-2 text-base leading-7"
                        >
                          <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-current shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );

                case "callout":
                  return (
                    <Callout
                      key={idx}
                      variant={block.variant || "info"}
                      title={block.title}
                    >
                      {block.content}
                    </Callout>
                  );

                case "quote":
                  return (
                    <blockquote
                      key={idx}
                      className="border-l-4 border-primary pl-4 my-4 italic text-muted-foreground"
                    >
                      {block.content}
                    </blockquote>
                  );

                case "divider":
                  return <hr key={idx} className="my-8 border-border" />;

                default:
                  return null;
              }
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

// Callout component
interface CalloutProps {
  variant: "info" | "warning" | "success" | "tip";
  title?: string;
  children: React.ReactNode;
}

function Callout({ variant, title, children }: CalloutProps) {
  const variantStyles = {
    info: {
      container:
        "bg-blue-50/50 border-blue-200 dark:bg-blue-950/20 dark:border-blue-800",
      icon: "text-blue-600 dark:text-blue-400",
      iconComponent: Info,
    },
    warning: {
      container:
        "bg-amber-50/50 border-amber-200 dark:bg-amber-950/20 dark:border-amber-800",
      icon: "text-amber-600 dark:text-amber-400",
      iconComponent: AlertTriangle,
    },
    success: {
      container:
        "bg-green-50/50 border-green-200 dark:bg-green-950/20 dark:border-green-800",
      icon: "text-green-600 dark:text-green-400",
      iconComponent: CheckCircle,
    },
    tip: {
      container:
        "bg-purple-50/50 border-purple-200 dark:bg-purple-950/20 dark:border-purple-800",
      icon: "text-purple-600 dark:text-purple-400",
      iconComponent: Lightbulb,
    },
  };

  const styles = variantStyles[variant];
  const Icon = styles.iconComponent;

  return (
    <div className={cn("rounded-lg border p-4 my-4", styles.container)}>
      <div className="flex items-start gap-3">
        <Icon className={cn("h-5 w-5 shrink-0 mt-0.5", styles.icon)} />
        <div className="space-y-1">
          {title && (
            <p className={cn("font-semibold text-sm", styles.icon)}>{title}</p>
          )}
          <div className="text-sm leading-relaxed text-foreground/90">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
