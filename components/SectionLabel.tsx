import type { ReactNode } from "react";

/**
 * The monospaced mark that opens a band.
 *
 * It is a component rather than a class because the mark glyph is decorative
 * and has to be hidden from assistive technology, which a utility class
 * cannot do. Everything else about it is in `.label` in `globals.css`.
 */
export function SectionLabel({
  children,
  as: Tag = "p",
  className = "",
}: {
  children: ReactNode;
  as?: "p" | "h2" | "span" | "div";
  className?: string;
}) {
  return (
    <Tag className={`label label-mark text-parchment-dim ${className}`}>{children}</Tag>
  );
}

/** A counter such as `01 / 08`, set in the same caption voice. */
export function Counter({
  value,
  total,
  className = "",
}: {
  value: number;
  total: number;
  className?: string;
}) {
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <span className={`label text-parchment-dim ${className}`}>
      <span className="text-amber-soft">{pad(value)}</span>
      <span aria-hidden className="mx-1.5 opacity-50">
        /
      </span>
      {pad(total)}
    </span>
  );
}
