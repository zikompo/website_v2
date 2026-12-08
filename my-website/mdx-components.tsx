import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-4 mt-2">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-xl font-semibold tracking-tight text-foreground mb-3 mt-8">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-lg font-medium tracking-tight text-foreground mb-2 mt-6">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="text-foreground/90 leading-[1.78] mb-5">{children}</p>
    ),
    strong: ({ children }) => (
      <strong className="text-foreground font-semibold">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="text-foreground italic">{children}</em>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-border pl-4 text-muted-foreground italic my-6">
        {children}
      </blockquote>
    ),
    ul: ({ children }) => (
      <ul className="text-foreground/90 mb-5 pl-5 list-disc space-y-1.5 leading-[1.75]">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="text-foreground/90 mb-5 pl-5 list-decimal space-y-1.5 leading-[1.75]">
        {children}
      </ol>
    ),
    li: ({ children }) => <li>{children}</li>,
    a: ({ children, href }) => (
      <a
        href={href}
        className="text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
      >
        {children}
      </a>
    ),
    code: ({ children }) => (
      <code className="font-mono bg-muted px-1.5 py-0.5 rounded text-[0.86em] text-foreground">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="font-mono bg-card border border-border p-4 rounded-lg overflow-x-auto my-6 text-sm leading-relaxed">
        {children}
      </pre>
    ),
    hr: () => <hr className="border-border my-8" />,
    ...components,
  };
}
