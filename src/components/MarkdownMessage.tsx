import React from 'react';

interface MarkdownMessageProps {
  content: string;
}

const SAFE_URL_PATTERN = /^https?:\/\//i;

function isSafeUrl(url: string): boolean {
  return SAFE_URL_PATTERN.test(url.trim());
}

/**
 * Safely renders inline markdown (**bold**, *italic*, `code`, [links](url), bare URLs)
 * as pure React elements with no raw HTML injection.
 */
function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex =
    /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*|https?:\/\/[^\s<>()]+[^\s<>().,;:!?'"])/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-${partIdx++}`;

    if (token.startsWith('[')) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch && isSafeUrl(linkMatch[2])) {
        nodes.push(
          <a
            key={key}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-800 underline decoration-blue-300 underline-offset-2 transition-colors hover:text-blue-950 hover:decoration-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-1 rounded-sm"
          >
            {linkMatch[1]}
          </a>
        );
      } else {
        nodes.push(token);
      }
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={key} className="font-semibold text-slate-900">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={key}
          className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[0.875em] text-slate-800"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      nodes.push(
        <em key={key} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    } else if (isSafeUrl(token)) {
      nodes.push(
        <a
          key={key}
          href={token}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all font-medium text-blue-800 underline decoration-blue-300 underline-offset-2 transition-colors hover:text-blue-950 hover:decoration-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-1 rounded-sm"
        >
          {token}
        </a>
      );
    } else {
      nodes.push(token);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export function MarkdownMessage({ content }: MarkdownMessageProps) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];

  let i = 0;
  let blockIdx = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();

    if (trimmed === '') {
      i++;
      continue;
    }

    // Unordered bullet list (- item or * item or • item)
    if (/^[-*•]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ''));
        i++;
      }
      const listKey = `ul-${blockIdx++}`;
      blocks.push(
        <ul key={listKey} className="my-1.5 list-disc space-y-1 pl-5 text-slate-800 marker:text-blue-800">
          {items.map((item, idx) => (
            <li key={`${listKey}-${idx}`} className="leading-relaxed">
              {renderInline(item, `${listKey}-${idx}`)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list (1. item)
    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+[.)]\s+/, ''));
        i++;
      }
      const listKey = `ol-${blockIdx++}`;
      blocks.push(
        <ol key={listKey} className="my-1.5 list-decimal space-y-1 pl-5 text-slate-800 marker:font-medium marker:text-blue-800">
          {items.map((item, idx) => (
            <li key={`${listKey}-${idx}`} className="leading-relaxed">
              {renderInline(item, `${listKey}-${idx}`)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Simple markdown heading (### Heading)
    const headingMatch = /^(#{1,3})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      const headingKey = `h-${blockIdx++}`;
      blocks.push(
        <p key={headingKey} className="mt-2 mb-1 font-display text-sm font-semibold text-slate-900">
          {renderInline(headingMatch[2], headingKey)}
        </p>
      );
      i++;
      continue;
    }

    // Regular paragraph (preserve single line breaks inside consecutive non-list lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^[-*•]\s+/.test(lines[i].trim()) &&
      !/^\d+[.)]\s+/.test(lines[i].trim()) &&
      !/^#{1,3}\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    const paraKey = `p-${blockIdx++}`;
    blocks.push(
      <p key={paraKey} className="leading-relaxed text-slate-800">
        {paraLines.map((line, idx) => (
          <React.Fragment key={`${paraKey}-l-${idx}`}>
            {idx > 0 && <br />}
            {renderInline(line, `${paraKey}-l-${idx}`)}
          </React.Fragment>
        ))}
      </p>
    );
  }

  return <div className="space-y-2 text-[15px] break-words">{blocks}</div>;
}
