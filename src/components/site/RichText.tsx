import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

/** Convierte enlaces internos y referencias HTTPS en enlaces navegables. */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\((?:(art|cat):([a-z0-9-]+)|(https:\/\/[^)\s]+))\)/g;
  let last = 0;
  let m: RegExpExecArray | null;

  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));

    const [, label, kind, slug, externalUrl] = m;
    if (label && externalUrl) {
      parts.push(
        <a key={m.index} href={externalUrl} target="_blank" rel="noopener noreferrer">
          {label}
        </a>,
      );
    } else if (label && slug) {
      parts.push(
        kind === "art" ? (
          <Link key={m.index} to="/articulos/$slug" params={{ slug }}>
            {label}
          </Link>
        ) : (
          <Link key={m.index} to="/categoria/$slug" params={{ slug }}>
            {label}
          </Link>
        ),
      );
    }

    last = m.index + m[0].length;
  }

  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export function stripLinks(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}
