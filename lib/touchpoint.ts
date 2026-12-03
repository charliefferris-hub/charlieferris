// Reads The Touchpoint issues from content/touchpoint/*.md.
// Each file starts with a front-matter block:
//
//   ---
//   title: Lloyds goes dark, bots at the till, and Britain's big shrug
//   date: 2026-11-29
//   summary: One or two sentences for the list page.
//   ---
//
// The file name (without .md) is the URL, e.g. /touchpoint/2026-11-29.

import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";

export type Issue = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  html: string;
};

const folder = path.join(process.cwd(), "content", "touchpoint");

// Links to other sites open in a new tab.
const marked = new Marked({
  renderer: {
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const titleAttr = title ? ` title="${title}"` : "";
      const external = /^https?:\/\//.test(href);
      const extra = external ? ' target="_blank" rel="noopener"' : "";
      return `<a href="${href}"${titleAttr}${extra}>${text}</a>`;
    },
  },
});

function readIssue(fileName: string): Issue {
  const raw = fs.readFileSync(path.join(folder, fileName), "utf8");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    throw new Error(`${fileName} is missing its front-matter block.`);
  }

  const fields: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    const value = line
      .slice(colon + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    fields[key] = value;
  }

  for (const key of ["title", "date", "summary"]) {
    if (!fields[key]) {
      throw new Error(`${fileName} is missing "${key}" in its front matter.`);
    }
  }

  return {
    slug: fileName.replace(/\.md$/, ""),
    title: fields.title,
    date: fields.date,
    summary: fields.summary,
    html: marked.parse(match[2], { async: false }),
  };
}

/** Every issue, newest first. */
export function getIssues(): Issue[] {
  if (!fs.existsSync(folder)) return [];
  return fs
    .readdirSync(folder)
    .filter((name) => name.endsWith(".md"))
    .map(readIssue)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getIssue(slug: string): Issue | undefined {
  return getIssues().find((issue) => issue.slug === slug);
}

/** "2026-11-29" -> "29 November 2026" */
export function formatIssueDate(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
