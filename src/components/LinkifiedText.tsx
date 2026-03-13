'use client';

import Link from 'next/link';

interface LinkifiedTextProps {
  text: string;
}

// Matches external URLs (https?://...) and internal paths (/user/character/N)
const LINK_PATTERN = /(?:https?:\/\/[^\s\u3000]+|\/user\/character\/\d+)/g;

// Japanese punctuation that should not be part of a URL
const TRAILING_PUNCT = /[。、！？）」』】〉》]+$/;

function parseSegments(text: string) {
  const segments: { type: 'text' | 'external' | 'internal'; value: string }[] = [];
  let lastIndex = 0;
  const regex = new RegExp(LINK_PATTERN.source, 'g');
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const start = match.index;
    let url = match[0];

    // Push preceding plain text
    if (start > lastIndex) {
      segments.push({ type: 'text', value: text.slice(lastIndex, start) });
    }

    // Strip trailing Japanese punctuation from URL
    const trailingMatch = url.match(TRAILING_PUNCT);
    let suffix = '';
    if (trailingMatch) {
      suffix = trailingMatch[0];
      url = url.slice(0, -suffix.length);
    }

    const isInternal = url.startsWith('/');
    segments.push({ type: isInternal ? 'internal' : 'external', value: url });

    // Re-append stripped punctuation as plain text
    if (suffix) {
      segments.push({ type: 'text', value: suffix });
    }

    lastIndex = start + match[0].length;
  }

  // Push remaining plain text
  if (lastIndex < text.length) {
    segments.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return segments;
}

export default function LinkifiedText({ text }: LinkifiedTextProps) {
  const segments = parseSegments(text);

  return (
    <>
      {segments.map((seg, i) => {
        if (seg.type === 'external') {
          return (
            <a
              key={i}
              href={seg.value}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-600 underline hover:text-teal-700"
            >
              {seg.value}
            </a>
          );
        }
        if (seg.type === 'internal') {
          return (
            <Link
              key={i}
              href={seg.value}
              className="text-teal-600 underline hover:text-teal-700"
            >
              {seg.value}
            </Link>
          );
        }
        return <span key={i}>{seg.value}</span>;
      })}
    </>
  );
}
