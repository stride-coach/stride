import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { splitMentions } from "../thread";
import { Highlighted, type Highlight } from "./highlighted";
import {
  parseMarkdown,
  type MarkdownList,
  type MarkdownSpan,
  type MarkdownTable,
} from "../markdown";

function Spans({
  spans,
  highlight,
}: {
  spans: readonly MarkdownSpan[];
  highlight?: Highlight;
}) {
  return spans.map((span, index) => {
    let node: React.ReactNode = splitMentions(span.text).map(
      (part, partIndex) =>
        partIndex % 2 === 1 ? (
          <span key={partIndex} className="font-medium text-primary">
            <Highlighted text={part} highlight={highlight} />
          </span>
        ) : (
          <Fragment key={partIndex}>
            <Highlighted text={part} highlight={highlight} />
          </Fragment>
        ),
    );
    if (span.italic) node = <em>{node}</em>;
    if (span.bold) node = <strong className="font-semibold">{node}</strong>;
    return <Fragment key={index}>{node}</Fragment>;
  });
}

function List({
  list,
  nested = false,
  highlight,
}: {
  list: MarkdownList;
  nested?: boolean;
  highlight?: Highlight;
}) {
  const Tag = list.ordered ? "ol" : "ul";
  return (
    <Tag
      className={cn(
        "flex flex-col gap-1 pl-5",
        list.ordered ? "list-decimal" : "list-disc",
        nested && "mt-1",
      )}
    >
      {list.items.map((item, index) => (
        <li key={index} className="pl-0.5 marker:text-muted-foreground">
          <Spans spans={item.spans} highlight={highlight} />
          {item.children && (
            <List list={item.children} nested highlight={highlight} />
          )}
        </li>
      ))}
    </Tag>
  );
}

function Table({
  table,
  highlight,
}: {
  table: MarkdownTable;
  highlight?: Highlight;
}) {
  return (
    <div
      role="region"
      aria-label="Tableau"
      tabIndex={0}
      className="max-w-xl overflow-x-auto rounded-lg border border-border bg-card"
    >
      <table className="w-full border-collapse text-body">
        <thead className="bg-muted">
          <tr>
            {table.header.map((cell, index) => (
              <th
                key={index}
                scope="col"
                className="h-8 border-b border-border px-3 text-left text-label font-medium whitespace-nowrap text-muted-foreground"
              >
                <Spans spans={cell} highlight={highlight} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-b border-border last:border-b-0"
            >
              {row.map((cell, index) =>
                index === 0 ? (
                  <th
                    key={index}
                    scope="row"
                    className="h-8.5 px-3 text-left font-medium whitespace-nowrap text-secondary-foreground"
                  >
                    <Spans spans={cell} highlight={highlight} />
                  </th>
                ) : (
                  <td
                    key={index}
                    className="h-8.5 px-3 whitespace-nowrap tabular-nums"
                  >
                    <Spans spans={cell} highlight={highlight} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Markdown({
  text,
  className,
  highlight,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  text: string;
  highlight?: Highlight;
}) {
  return (
    <div className={cn("flex flex-col gap-2.5", className)} {...props}>
      {parseMarkdown(text).map((block, index) => {
        if (block.type === "heading")
          return (
            <p key={index} className="font-semibold">
              <Spans spans={block.spans} highlight={highlight} />
            </p>
          );
        if (block.type === "list")
          return <List key={index} list={block} highlight={highlight} />;
        if (block.type === "table")
          return <Table key={index} table={block} highlight={highlight} />;
        return (
          <p key={index}>
            {block.lines.map((line, lineIndex) => (
              <Fragment key={lineIndex}>
                {lineIndex > 0 && <br />}
                <Spans spans={line} highlight={highlight} />
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
