"use client";

import { useEffect, useRef, useState, type DragEvent, type PointerEvent, type RefObject } from "react";
import {
  Columns2, GripVertical, Heading, ImageIcon, List, Minus, Plus, Quote, Rows2, Trash2, Type, Video,
} from "lucide-react";
import Image from "next/image";
import { blockKinds, type BlockKind, type CoverImage, type PostBlock, type WidgetStyle } from "@/data/post-content";
import { equalWidths, layoutCss, maxColumns, maxRows, maxWidgets, minColumnWidth, rowCss, videoUrl, widgetCss } from "@/data/post-layout";

const widgets = {
  paragraph: { label: "متن", icon: Type },
  heading: { label: "تیتر", icon: Heading },
  quote: { label: "نقل‌قول", icon: Quote },
  list: { label: "فهرست", icon: List },
  image: { label: "تصویر", icon: ImageIcon },
  divider: { label: "جداکننده", icon: Minus },
  video: { label: "ویدیو", icon: Video },
};
const dragType = "application/x-efarda-builder";
type Item = { id: number; kind: BlockKind; text: string; url: string; loop: boolean; style: WidgetStyle; source?: number; image?: CoverImage };
type Column = { id: number; width: number; style: WidgetStyle; blocks: Item[] };
type Row = { id: number; gap: number; style: WidgetStyle; columns: Column[] };
type Selection = { row: number; column?: number; widget?: number };
type DragData = { kind: "add"; item: BlockKind | "row" | "row-pair" | "column" }
  | { kind: "move"; selection: Selection };

function initialize(blocks: PostBlock[]) {
  let id = 0;
  let source = 0;
  return blocks.map((block): Row => {
    const row = block.kind === "row" ? block : {
      columns: [{ width: 100, style: {}, blocks: [block] }], gap: 12, style: {},
    };
    return {
      id: id++, gap: row.gap, style: row.style,
      columns: row.columns.map((column) => ({
        ...column, id: id++,
        blocks: column.blocks.map((item) => ({
          id: id++,
          kind: item.kind,
          source: source++,
          text: item.kind === "image" ? item.image.alt : item.kind === "video" ? item.title : "text" in item ? item.text : "",
          image: item.kind === "image" ? item.image : undefined,
          url: item.kind === "video" ? item.url : "",
          loop: item.kind === "video" && item.loop,
          style: item.style ?? {},
        })),
      })),
    };
  });
}

function rebalance(columns: Column[]) {
  const widths = equalWidths(columns.length);
  return columns.map((column, index) => ({ ...column, width: widths[index] }));
}

function changeWidth(columns: Column[], index: number, desired: number) {
  if (columns.length < 2) return columns;
  const next = columns.map((column) => ({ ...column }));
  const target = next[index];
  const value = Math.min(100 - (columns.length - 1) * minColumnWidth, Math.max(minColumnWidth, Math.round(desired)));
  let delta = value - target.width;
  target.width = value;
  for (let offset = 1; offset < next.length && delta !== 0; offset++) {
    const neighbor = next[(index + offset) % next.length];
    const take = delta > 0 ? Math.min(delta, neighbor.width - minColumnWidth) : delta;
    neighbor.width -= take;
    delta -= take;
  }
  return next;
}

function numberField(label: string, value: number, min: number, max: number, onChange: (number: number) => void) {
  return (
    <label>{label}
      <input type="number" dir="ltr" min={min} max={max} value={value} onChange={(event) => {
        const numeric = event.currentTarget.valueAsNumber;
        if (Number.isFinite(numeric)) onChange(Math.min(max, Math.max(min, Math.round(numeric))));
      }} />
    </label>
  );
}

function colorField(label: string, value: string | undefined, fallback: string, onChange: (color: string | undefined) => void) {
  return (
    <div className="builder-color">
      <label>{label}<input type="color" value={value ?? fallback} onChange={(event) => onChange(event.currentTarget.value)} /></label>
      {value && <button type="button" onClick={() => onChange(undefined)}>بازنشانی</button>}
    </div>
  );
}

export default function PostBuilder({ initial, contentDir, files }: {
  initial: PostBlock[];
  contentDir: "rtl" | "ltr";
  files: RefObject<Map<number, File>>;
}) {
  const [rows, setRows] = useState(() => initialize(initial));
  const nextId = useRef(rows.reduce((count, row) => count + 1 + row.columns.reduce((sum, column) => sum + 1 + column.blocks.length, 0), 0));
  const [selection, select] = useState<Selection>();
  const [previewUrls, setPreviewUrls] = useState<Record<number, string>>({});
  const objectUrls = useRef(new Map<number, string>());
  const [dragging, setDragging] = useState(false);
  const row = rows.find(({ id }) => id === selection?.row);
  const column = row?.columns.find(({ id }) => id === selection?.column);
  const item = column?.blocks.find(({ id }) => id === selection?.widget);
  const count = rows.reduce((sum, entry) => sum + entry.columns.reduce((total, part) => total + part.blocks.length, 0), 0);

  useEffect(() => {
    const urls = objectUrls.current;
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  function editRow(id: number, update: (value: Row) => Row) {
    setRows((entries) => entries.map((entry) => entry.id === id ? update(entry) : entry));
  }

  function editColumn(rowId: number, columnId: number, update: (value: Column) => Column) {
    editRow(rowId, (entry) => ({
      ...entry,
      columns: entry.columns.map((part) => part.id === columnId ? update(part) : part),
    }));
  }

  function editWidget(patch: Partial<Item>) {
    if (!row || !column || !item) return;
    editColumn(row.id, column.id, (part) => ({
      ...part,
      blocks: part.blocks.map((block) => block.id === item.id ? { ...block, ...patch } : block),
    }));
  }

  function addRow(cols = 1, before?: number) {
    if (rows.length >= maxRows) return;
    const id = nextId.current++;
    const newRow = {
      id, gap: 12, style: {},
      columns: equalWidths(cols).map((width) => ({ id: nextId.current++, width, style: {}, blocks: [] })),
    };
    setRows((entries) => before === undefined ? [...entries, newRow] : entries.flatMap((entry) => entry.id === before ? [newRow, entry] : [entry]));
    select({ row: id });
    return newRow;
  }

  function addColumn(target = row) {
    if (!target || target.columns.length >= maxColumns) return;
    const id = nextId.current++;
    editRow(target.id, (entry) => ({ ...entry, columns: rebalance([...entry.columns, { id, width: 0, style: {}, blocks: [] }]) }));
    select({ row: target.id, column: id });
  }

  function addWidget(kind: BlockKind, target = row, part = column, before?: number) {
    if (count >= maxWidgets) return;
    target ??= rows.at(-1) ?? addRow();
    part ??= target?.columns[0];
    if (!target || !part) return;
    const id = nextId.current++;
    const added: Item = { id, kind, text: "", url: "", loop: false, style: {} };
    editColumn(target.id, part.id, (entry) => ({
      ...entry,
      blocks: before === undefined ? [...entry.blocks, added] : entry.blocks.flatMap((block) => block.id === before ? [added, block] : [block]),
    }));
    select({ row: target.id, column: part.id, widget: id });
  }

  function clearFiles(blocks: Item[]) {
    for (const block of blocks) {
      files.current.delete(block.id);
      const url = objectUrls.current.get(block.id);
      if (url) URL.revokeObjectURL(url);
      objectUrls.current.delete(block.id);
    }
  }

  function remove() {
    if (!row) return;
    if (item && column) {
      clearFiles([item]);
      editColumn(row.id, column.id, (part) => ({ ...part, blocks: part.blocks.filter(({ id }) => id !== item.id) }));
      select({ row: row.id, column: column.id });
    } else if (column && row.columns.length > 1) {
      clearFiles(column.blocks);
      editRow(row.id, (entry) => ({ ...entry, columns: rebalance(entry.columns.filter(({ id }) => id !== column.id)) }));
      select({ row: row.id });
    } else {
      clearFiles(row.columns.flatMap(({ blocks }) => blocks));
      setRows((entries) => entries.filter(({ id }) => id !== row.id));
      select(undefined);
    }
  }

  function startDrag(event: DragEvent<HTMLElement>, data: DragData) {
    event.dataTransfer.setData(dragType, JSON.stringify(data));
    event.dataTransfer.effectAllowed = data.kind === "add" ? "copy" : "move";
    setDragging(true);
  }

  function acceptDrop(event: DragEvent<HTMLElement>) {
    if (event.dataTransfer.types.includes(dragType)) event.preventDefault();
  }

  function drop(event: DragEvent<HTMLElement>, target?: Row, part?: Column, before?: number) {
    const raw = event.dataTransfer.getData(dragType);
    if (!raw) return;
    event.preventDefault();
    event.stopPropagation();
    setDragging(false);
    const data = JSON.parse(raw) as DragData;
    if (data.kind === "add") {
      if (data.item === "row") addRow(1, target?.id);
      else if (data.item === "row-pair") addRow(2, target?.id);
      else if (data.item === "column") addColumn(target);
      else addWidget(data.item, target, part, before);
      return;
    }

    const origin = rows.find(({ id }) => id === data.selection.row);
    if (!origin) return;
    if (data.selection.column === undefined) {
      if (origin.id === target?.id) return;
      setRows((entries) => {
        const others = entries.filter(({ id }) => id !== origin.id);
        return target ? others.flatMap((entry) => entry.id === target.id ? [origin, entry] : [entry]) : [...others, origin];
      });
      return;
    }
    const source = origin.columns.find(({ id }) => id === data.selection.column);
    const destination = part ?? target?.columns[0];
    if (!source || !destination || !target) return;
    if (data.selection.widget === undefined) {
      if (origin.id !== target.id) {
        if (origin.columns.length <= 1 || target.columns.length >= maxColumns) return;
        editRow(origin.id, (entry) => ({ ...entry, columns: rebalance(entry.columns.filter(({ id }) => id !== source.id)) }));
        editRow(target.id, (entry) => ({
          ...entry,
          columns: rebalance(entry.columns.flatMap((part) => part.id === destination.id ? [source, part] : [part])),
        }));
        select({ row: target.id, column: source.id });
        return;
      }
      if (source.id === destination.id) return;
      editRow(origin.id, (entry) => {
        const columns = entry.columns.filter(({ id }) => id !== source.id);
        columns.splice(entry.columns.findIndex(({ id }) => id === destination.id), 0, source);
        return { ...entry, columns };
      });
      return;
    }
    const moving = source.blocks.find(({ id }) => id === data.selection.widget);
    if (!moving || moving.id === before) return;
    editColumn(origin.id, source.id, (entry) => ({ ...entry, blocks: entry.blocks.filter(({ id }) => id !== moving.id) }));
    editColumn(target.id, destination.id, (entry) => ({
      ...entry,
      blocks: before === undefined ? [...entry.blocks, moving] : entry.blocks.flatMap((block) => block.id === before ? [moving, block] : [block]),
    }));
    select({ row: target.id, column: destination.id, widget: moving.id });
  }

  function resize(event: PointerEvent<HTMLButtonElement>, target: Row, index: number) {
    if (event.button !== 0) return;
    const handle = event.currentTarget;
    const grid = handle.closest(".builder-columns");
    if (!grid) return;
    event.preventDefault();
    handle.setPointerCapture(event.pointerId);
    const start = event.clientX;
    const original = target.columns;
    const width = Math.max(1, grid.clientWidth - target.gap * (original.length - 1));
    const direction = contentDir === "rtl" ? -1 : 1;
    handle.onpointermove = (move) => {
      const delta = Math.round((move.clientX - start) * direction / width * 100);
      const left = original[index].width;
      const right = original[index + 1].width;
      const change = Math.min(right - minColumnWidth, Math.max(minColumnWidth - left, delta));
      editRow(target.id, (entry) => ({
        ...entry,
        columns: entry.columns.map((part, i) => i === index ? { ...part, width: left + change }
          : i === index + 1 ? { ...part, width: right - change } : part),
      }));
    };
    handle.onlostpointercapture = () => { handle.onpointermove = null; };
  }

  function updateStyle(patch: WidgetStyle) {
    if (!row) return;
    if (item) editWidget({ style: { ...item.style, ...patch } });
    else if (column) editColumn(row.id, column.id, (part) => ({ ...part, style: { ...part.style, ...patch } }));
    else editRow(row.id, (entry) => ({ ...entry, style: { ...entry.style, ...patch } }));
  }

  function chooseFile(file: File | undefined) {
    if (!item || !file) return;
    clearFiles([item]);
    files.current.set(item.id, file);
    const url = URL.createObjectURL(file);
    objectUrls.current.set(item.id, url);
    setPreviewUrls((previous) => ({ ...previous, [item.id]: url }));
  }

  const style = item?.style ?? column?.style ?? row?.style;

  function isSelected(target: Selection) {
    return selection?.row === target.row && selection.column === target.column && selection.widget === target.widget;
  }

  return (
    <section className="admin-card post-builder" onDragEnd={() => setDragging(false)}>
      <h2>صفحه‌ساز مطلب</h2>
      <input type="hidden" name="layout" value={JSON.stringify(rows)} />
      <div className="builder-layout">
        <aside className="builder-tools">
          <h3>ابزارها</h3>
          <p>ابزار را روی صفحه بکشید یا برای افزودن کلیک کنید.</p>
          <div className="builder-palette">
            <button type="button" draggable disabled={rows.length >= maxRows}
              onDragStart={(event) => startDrag(event, { kind: "add", item: "row" })} onClick={() => addRow()}>
              <Rows2 size={17} /> ردیف
            </button>
            <button type="button" draggable disabled={rows.length >= maxRows}
              onDragStart={(event) => startDrag(event, { kind: "add", item: "row-pair" })} onClick={() => addRow(2)}>
              <Columns2 size={17} /> ردیف دو ستونه
            </button>
            <button type="button" draggable disabled={!rows.length}
              onDragStart={(event) => startDrag(event, { kind: "add", item: "column" })} onClick={() => addColumn(row ?? rows.at(-1))}>
              <Plus size={17} /> ستون
            </button>
            {blockKinds.map((kind) => {
              const { label, icon: Icon } = widgets[kind];
              return (
                <button type="button" key={kind} draggable disabled={count >= maxWidgets}
                  onDragStart={(event) => startDrag(event, { kind: "add", item: kind })} onClick={() => addWidget(kind)}>
                  <Icon size={17} /> {label}
                </button>
              );
            })}
          </div>
        </aside>

        <div className="builder-canvas" data-dragging={dragging}>
          {rows.map((entry) => (
            <div className="builder-row" key={entry.id} onDragOver={acceptDrop} onDrop={(event) => drop(event, entry)}>
              <div className="builder-row-bar">
                <button type="button" draggable aria-pressed={isSelected({ row: entry.id })}
                  onDragStart={(event) => startDrag(event, { kind: "move", selection: { row: entry.id } })}
                  onClick={() => select({ row: entry.id })}>
                  <GripVertical size={16} /> ردیف
                </button>
                <button type="button" disabled={entry.columns.length >= maxColumns} onClick={() => addColumn(entry)}>
                  <Plus size={16} /> ستون
                </button>
              </div>
              <div className="builder-row-preview" style={layoutCss(entry.style)}>
                <div className="builder-columns" dir={contentDir} style={rowCss(entry.columns, entry.gap)}>
                  {entry.columns.map((part, index) => (
                    <div className="builder-column" key={part.id} onDragOver={acceptDrop} onDrop={(event) => drop(event, entry, part)}>
                      <button className="builder-column-select" type="button" draggable aria-pressed={isSelected({ row: entry.id, column: part.id })}
                        onDragStart={(event) => startDrag(event, { kind: "move", selection: { row: entry.id, column: part.id } })}
                        onClick={() => select({ row: entry.id, column: part.id })}>
                        ستون {part.width}٪
                      </button>
                      <div className="builder-col-preview" style={layoutCss(part.style)}>
                        {part.blocks.map((block) => {
                          const { label, icon: Icon } = widgets[block.kind];
                          const selected = { row: entry.id, column: part.id, widget: block.id };
                          const picture = previewUrls[block.id] ?? block.image?.src;
                          return (
                            <div key={block.id} className="builder-widget" onDragOver={acceptDrop}
                              onDrop={(event) => drop(event, entry, part, block.id)}>
                              <button type="button" className="builder-widget-select" draggable aria-pressed={isSelected(selected)}
                                onDragStart={(event) => startDrag(event, { kind: "move", selection: selected })}
                                onClick={() => select(selected)}>
                                <Icon size={15} /> {label}
                              </button>
                              <div className={`builder-preview builder-preview-${block.kind}`} style={widgetCss(block.style)}>
                                {block.kind === "image" && picture ? (
                                  <Image src={picture} alt={block.text} width={block.image?.width ?? 640} height={block.image?.height ?? 400}
                                    unoptimized style={{ width: `${block.style.imageWidth ?? 100}%` }} />
                                ) : block.kind === "video" ? (
                                  <div className="builder-video-preview" style={{ aspectRatio: block.style.ratio ?? "16 / 9" }}>
                                    <Video size={20} /> {block.text || (videoUrl(block.url) ? label : "نشانی ویدیو را وارد کنید")}
                                  </div>
                                ) : block.kind === "divider" ? <hr /> : block.text || label}
                              </div>
                            </div>
                          );
                        })}
                        {part.blocks.length === 0 && <span className="builder-empty">عنصر را اینجا رها کنید</span>}
                      </div>
                      {index < entry.columns.length - 1 && (
                        <button type="button" className="builder-resize" title="تغییر عرض ستون"
                          aria-label="تنظیم عرض ستون"
                          style={{ insetInlineEnd: -entry.gap / 2 }}
                          onClick={() => select({ row: entry.id, column: part.id })}
                          onPointerDown={(event) => resize(event, entry, index)}>
                          <GripVertical size={15} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <button className="builder-add-row" type="button" disabled={rows.length >= maxRows}
            onDragOver={acceptDrop} onDrop={(event) => drop(event)} onClick={() => addRow()}>
            <Plus size={18} /> ردیف تازه
          </button>
        </div>

        <aside className="builder-inspector">
          <h3>{item ? `تنظیمات ${widgets[item.kind].label}` : column ? "تنظیمات ستون" : row ? "تنظیمات ردیف" : "تنظیمات"}</h3>
          {!style && <p>برای ویرایش، یک ردیف، ستون یا عنصر را انتخاب کنید.</p>}
          {style && row && (
            <div className="builder-settings">
              {column && !item && numberField("عرض ستون (٪)", column.width, minColumnWidth, 100, (width) =>
                editRow(row.id, (entry) => ({
                  ...entry, columns: changeWidth(entry.columns, entry.columns.findIndex(({ id }) => id === column.id), width),
                })))}
              {!column && numberField("فاصلهٔ ستون‌ها (px)", row.gap, 0, 64, (gap) => editRow(row.id, (entry) => ({ ...entry, gap })))}
              {item && item.kind !== "divider" && (
                <label>{item.kind === "image" ? "متن جایگزین" : item.kind === "video" ? "عنوان ویدیو" : item.kind === "list" ? "هر گزینه در یک خط" : "متن"}
                  <textarea dir={contentDir} value={item.text} maxLength={item.kind === "image" || item.kind === "video" ? 240 : 10_000}
                    rows={item.kind === "image" || item.kind === "video" ? 2 : 5}
                    onChange={(event) => editWidget({ text: event.target.value })} />
                </label>
              )}
              {item?.kind === "image" && (
                <>
                  <label>فایل تصویر
                    <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => chooseFile(event.target.files?.[0])} />
                    {files.current.get(item.id)?.name && <small>{files.current.get(item.id)?.name}</small>}
                  </label>
                  {numberField("عرض تصویر (٪)", style.imageWidth ?? 100, 10, 100, (imageWidth) => updateStyle({ imageWidth }))}
                </>
              )}
              {item?.kind === "video" && (
                <>
                  <label>نشانی HTTPS فایل MP4 یا WebM
                    <input type="url" value={item.url} dir="ltr" maxLength={2000} onChange={(event) => editWidget({ url: event.target.value })} />
                  </label>
                  <label>نسبت تصویر
                    <select value={style.ratio ?? "16 / 9"} onChange={(event) => updateStyle({ ratio: event.target.value as WidgetStyle["ratio"] })}>
                      <option>16 / 9</option><option>4 / 3</option><option>1 / 1</option>
                    </select>
                  </label>
                  <label className="admin-check">
                    <input type="checkbox" checked={item.loop} onChange={(event) => editWidget({ loop: event.target.checked })} /> پخش تکرارشونده
                  </label>
                </>
              )}
              {item && item.kind !== "divider" && (
                <label>تراز
                  <select value={style.align ?? "start"} onChange={(event) => updateStyle({ align: event.target.value as WidgetStyle["align"] })}>
                    <option value="start">ابتدا</option><option value="center">وسط</option><option value="end">انتها</option>
                  </select>
                </label>
              )}
              {item && (item.kind === "paragraph" || item.kind === "heading" || item.kind === "list" || item.kind === "quote") && (
                <>
                  {numberField("اندازهٔ متن (px)", style.fontSize ?? (item.kind === "heading" ? 24 : 16), 10, 64, (fontSize) => updateStyle({ fontSize }))}
                  {colorField("رنگ متن", style.color, "#103f32", (color) => updateStyle({ color }))}
                </>
              )}
              {numberField("فاصلهٔ داخلی (px)", style.padding ?? 0, 0, 96, (padding) => updateStyle({ padding }))}
              {numberField("ضخامت حاشیه (px)", style.borderWidth ?? 0, 0, 16, (borderWidth) => updateStyle({ borderWidth }))}
              {numberField("گردی گوشه (px)", style.radius ?? 0, 0, 96, (radius) => updateStyle({ radius }))}
              {colorField("رنگ حاشیه", style.borderColor, "#b5c9bf", (borderColor) => updateStyle({ borderColor }))}
              {colorField("پس‌زمینه", style.background, "#ffffff", (background) => updateStyle({ background }))}
              <button type="button" className="builder-remove" onClick={remove} disabled={!!column && !item && row.columns.length === 1}>
                <Trash2 size={16} /> حذف {item ? "عنصر" : column ? "ستون" : "ردیف"}
              </button>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
