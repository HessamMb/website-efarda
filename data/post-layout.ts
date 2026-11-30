import type { CSSProperties } from "react";
import type { LayoutStyle, PostColumn, WidgetStyle } from "./post-content";

export const maxRows = 40;
export const maxColumns = 6;
export const maxWidgets = 40;
export const minColumnWidth = 5;

export function equalWidths(count: number) {
  const base = Math.floor(100 / count);
  return Array.from({ length: count }, (_, index) => base + Number(index < 100 % count));
}

export function layoutCss(style: LayoutStyle = {}): CSSProperties {
  return {
    padding: style.padding,
    borderWidth: style.borderWidth,
    borderStyle: style.borderWidth ? "solid" : undefined,
    borderColor: style.borderColor,
    borderRadius: style.radius,
    backgroundColor: style.background,
  };
}

export function rowCss(columns: Pick<PostColumn, "width">[], gap: number): CSSProperties {
  return {
    gridTemplateColumns: columns.map(({ width }) => `minmax(0, ${width}fr)`).join(" "),
    gap,
  };
}

export function widgetCss(style: WidgetStyle = {}): CSSProperties {
  return { ...layoutCss(style), textAlign: style.align, fontSize: style.fontSize, color: style.color };
}

export function videoUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password && /\.(mp4|webm)$/i.test(url.pathname)) {
      return url.href;
    }
  } catch {
    return;
  }
}
