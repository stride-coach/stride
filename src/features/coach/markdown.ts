export type MarkdownSpan = { text: string; bold: boolean; italic: boolean };

export type MarkdownListItem = {
  spans: MarkdownSpan[];
  children: MarkdownList | null;
};

export type MarkdownList = { ordered: boolean; items: MarkdownListItem[] };

export type MarkdownTable = {
  header: MarkdownSpan[][];
  rows: MarkdownSpan[][][];
};

export type MarkdownBlock =
  | { type: "paragraph"; lines: MarkdownSpan[][] }
  | { type: "heading"; spans: MarkdownSpan[] }
  | ({ type: "list" } & MarkdownList)
  | ({ type: "table" } & MarkdownTable);

const listPattern = /^(\s*)([-*+•]|\d{1,3}[.)])\s+(.*)$/;
const headingPattern = /^\s{0,3}#{1,6}\s+(.*?)\s*#*\s*$/;
const delimiterCellPattern = /^:?-+:?$/;

function tableCells(line: string) {
  const trimmed = line.trim();
  if (!trimmed.includes("|")) return null;
  const inner = trimmed.replace(/^\|/, "").replace(/(?<!\\)\|$/, "");
  return inner
    .split(/(?<!\\)\|/)
    .map((cell) => cell.trim().replace(/\\\|/g, "|"));
}

function isDelimiterRow(line: string, columns: number) {
  const cells = tableCells(line);
  return (
    cells !== null &&
    cells.length === columns &&
    cells.every((cell) => delimiterCellPattern.test(cell))
  );
}

function tableAt(
  lines: string[],
  start: number,
): { table: MarkdownTable; end: number } | null {
  const header = tableCells(lines[start]);
  if (!header || start + 1 >= lines.length) return null;
  if (!isDelimiterRow(lines[start + 1], header.length)) return null;
  const rows: MarkdownSpan[][][] = [];
  let end = start + 2;
  for (; end < lines.length; end++) {
    const cells = lines[end].trim() ? tableCells(lines[end]) : null;
    if (!cells) break;
    rows.push(
      header.map((_, index) =>
        index < cells.length ? parseInline(cells[index]) : [],
      ),
    );
  }
  return {
    table: { header: header.map((cell) => parseInline(cell)), rows },
    end,
  };
}

export function parseInline(text: string): MarkdownSpan[] {
  const spans: MarkdownSpan[] = [];
  const pattern = /\*\*(.+?)\*\*|__(.+?)__|\*(\S(?:.*?\S)?)\*|`([^`]+)`/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last)
      spans.push({ text: text.slice(last, index), bold: false, italic: false });
    if (match[1] !== undefined || match[2] !== undefined)
      spans.push(
        ...parseInline(match[1] ?? match[2]).map((span) => ({
          ...span,
          bold: true,
        })),
      );
    else if (match[3] !== undefined)
      spans.push({ text: match[3], bold: false, italic: true });
    else spans.push({ text: match[4], bold: false, italic: false });
    last = index + match[0].length;
  }
  if (last < text.length)
    spans.push({ text: text.slice(last), bold: false, italic: false });
  return spans.filter((span) => span.text.length > 0);
}

export function parseMarkdown(source: string): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = [];
  let paragraph: MarkdownSpan[][] | null = null;
  let list: (MarkdownList & { type: "list" }) | null = null;
  let lastItem: MarkdownListItem | null = null;

  const close = () => {
    paragraph = null;
    list = null;
    lastItem = null;
  };

  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  for (let index = 0; index < lines.length; index++) {
    const raw = lines[index];
    if (!raw.trim()) {
      close();
      continue;
    }
    const table = tableAt(lines, index);
    if (table) {
      close();
      blocks.push({ type: "table", ...table.table });
      index = table.end - 1;
      continue;
    }
    const heading = headingPattern.exec(raw);
    if (heading) {
      close();
      blocks.push({ type: "heading", spans: parseInline(heading[1]) });
      continue;
    }
    const item = listPattern.exec(raw);
    if (item) {
      const ordered = /\d/.test(item[2]);
      const nested = item[1].replace(/\t/g, "  ").length >= 2;
      const entry: MarkdownListItem = {
        spans: parseInline(item[3]),
        children: null,
      };
      paragraph = null;
      if (nested && lastItem) {
        lastItem.children ??= { ordered, items: [] };
        lastItem.children.items.push(entry);
        continue;
      }
      if (!list || list.ordered !== ordered) {
        list = { type: "list", ordered, items: [] };
        blocks.push(list);
      }
      list.items.push(entry);
      lastItem = entry;
      continue;
    }
    if (list && lastItem && /^\s+/.test(raw)) {
      const target: MarkdownListItem =
        lastItem.children?.items.at(-1) ?? lastItem;
      target.spans.push(
        { text: " ", bold: false, italic: false },
        ...parseInline(raw.trim()),
      );
      continue;
    }
    list = null;
    lastItem = null;
    if (!paragraph) {
      paragraph = [];
      blocks.push({ type: "paragraph", lines: paragraph });
    }
    paragraph.push(parseInline(raw.trim()));
  }
  return blocks;
}

function spansText(spans: readonly MarkdownSpan[]) {
  return spans.map((span) => span.text).join("");
}

function listText(list: MarkdownList): string[] {
  return list.items.flatMap((item) => [
    spansText(item.spans),
    ...(item.children ? listText(item.children) : []),
  ]);
}

export function markdownPlainText(source: string) {
  return parseMarkdown(source)
    .flatMap((block) =>
      block.type === "paragraph"
        ? block.lines.map(spansText)
        : block.type === "heading"
          ? [spansText(block.spans)]
          : block.type === "table"
            ? [block.header, ...block.rows].flat().map(spansText)
            : listText(block),
    )
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}
