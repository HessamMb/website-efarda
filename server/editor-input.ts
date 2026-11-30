import { createHash } from "node:crypto";
import sharp from "sharp";
import { blockKinds, postCategories, postWidgets, type PostBlock, type PostContent, type WidgetStyle } from "@/data/post-content";
import { maxRows, maxColumns, maxWidgets, minColumnWidth, videoUrl } from "@/data/post-layout";
import { imagePath, type PendingImage } from "./posts";

export function field(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value : "";
}

async function upload(file: FormDataEntryValue | null, alt: string, uploads: PendingImage[]) {
  if (!(file instanceof File) || file.size === 0) return;
  if (file.size > 5_000_000 || uploads.length >= 6) throw new Error("image");
  const input = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 25_000_000 });
  const { format } = await input.metadata();
  if (format !== "jpeg" && format !== "png" && format !== "webp") throw new Error("image");

  const { data, info } = await input.rotate().resize({
    width: 2000, height: 2000, fit: "inside", withoutEnlargement: true,
  }).webp({ quality: 86 }).toBuffer({ resolveWithObject: true });

  const id = createHash("sha256").update(data).digest("hex");
  const image = { src: imagePath(id), width: info.width, height: info.height, alt };
  uploads.push({ id, bytes: data, image });
  return image;
}

function record(value: unknown): Record<string, unknown> {
  if (value && typeof value === "object" && !Array.isArray(value)) return value as Record<string, unknown>;
  throw new Error("blocks");
}

function numberBetween(value: unknown, min: number, max: number): number {
  if (typeof value !== "number" || !Number.isInteger(value) || value < min || value > max) throw new Error("blocks");
  return value;
}

function textValue(value: unknown, max: number) {
  if (typeof value !== "string" || value.length > max) throw new Error("blocks");
  return value.trim();
}

function parseStyle(value: unknown, widget = false): WidgetStyle {
  const input = record(value);
  const style: WidgetStyle = {};
  const ranges = { padding: 96, borderWidth: 16, radius: 96, fontSize: 64, imageWidth: 100 } as const;
  const numbers = widget ? Object.keys(ranges) as (keyof typeof ranges)[] : ["padding", "borderWidth", "radius"] as const;
  for (const key of numbers) {
    if (input[key] !== undefined) {
      style[key] = numberBetween(input[key], key === "fontSize" ? 10 : key === "imageWidth" ? 10 : 0, ranges[key]);
    }
  }
  for (const key of widget ? ["borderColor", "background", "color"] as const : ["borderColor", "background"] as const) {
    const color = input[key];
    if (color === undefined) continue;
    if (typeof color !== "string" || !/^#[0-9a-f]{6}$/i.test(color)) throw new Error("blocks");
    style[key] = color;
  }
  if (widget) {
    if (input.align === "start" || input.align === "center" || input.align === "end") style.align = input.align;
    if (input.ratio === "16 / 9" || input.ratio === "4 / 3" || input.ratio === "1 / 1") style.ratio = input.ratio;
  }
  return style;
}

async function parseLayout(form: FormData, current: PostContent | undefined, uploads: PendingImage[]): Promise<PostBlock[]> {
  const json = field(form, "layout");
  if (!json || json.length > 500_000) throw new Error("blocks");
  const rows: unknown = JSON.parse(json);
  if (!Array.isArray(rows) || rows.length > maxRows) throw new Error("blocks");
  const previous = postWidgets(current?.blocks ?? []);
  const usedIds = new Set<number>();
  const output: PostBlock[] = [];

  for (const rowInput of rows) {
    const row = record(rowInput);
    if (!Array.isArray(row.columns) || row.columns.length < 1 || row.columns.length > maxColumns) throw new Error("blocks");
    const columns: Extract<PostBlock, { kind: "row" }>["columns"] = [];
    for (const columnInput of row.columns) {
      const column = record(columnInput);
      if (!Array.isArray(column.blocks) || column.blocks.length > maxWidgets) throw new Error("blocks");
      const blocks: typeof columns[number]["blocks"] = [];
      for (const input of column.blocks) {
        const item = record(input);
        const id = numberBetween(item.id, 0, 99_999_999);
        if (usedIds.has(id) || usedIds.size >= maxWidgets) throw new Error("blocks");
        usedIds.add(id);
        const kind = blockKinds.find((key) => key === item.kind);
        if (!kind) throw new Error("blocks");
        const style = parseStyle(item.style, true);
        if (kind === "divider") {
          blocks.push({ kind, style });
        } else if (kind === "image") {
          const alt = textValue(item.text, 240);
          const original = Number.isInteger(item.source) ? previous[Number(item.source)] : undefined;
          const image = await upload(form.get(`file-${id}`), alt, uploads) ??
            (original?.kind === "image" && { ...original.image, alt });
          if (!image) throw new Error("image");
          blocks.push({ kind, style, image });
        } else if (kind === "video") {
          const url = videoUrl(textValue(item.url, 2000));
          if (!url) throw new Error("blocks");
          blocks.push({ kind, style, url, title: textValue(item.text, 240), loop: item.loop === true });
        } else {
          const text = textValue(item.text, 10_000);
          if (text) blocks.push({ kind, style, text });
        }
      }
      columns.push({ width: numberBetween(column.width, minColumnWidth, 100), style: parseStyle(column.style), blocks });
    }
    if (columns.reduce((sum, column) => sum + column.width, 0) !== 100) throw new Error("blocks");
    output.push({ kind: "row", style: parseStyle(row.style), gap: numberBetween(row.gap, 0, 64), columns });
  }
  return output;
}

export async function parseContent(form: FormData, current?: PostContent) {
  const title = field(form, "title").trim();
  const excerpt = field(form, "excerpt").trim();
  const categoryKey = postCategories.find((key) => key === field(form, "category"));
  const sourceUrl = field(form, "sourceUrl").trim();
  const imageNote = field(form, "imageNote").trim();
  const alt = field(form, "coverAlt").trim();
  if (!title || title.length > 240 || excerpt.length > 1000 || !categoryKey || alt.length > 240 ||
      imageNote.length > 500 || sourceUrl.length > 2000) throw new Error("fields");
  if (sourceUrl && !["https:", "http:"].includes(new URL(sourceUrl).protocol)) throw new Error("fields");

  const uploads: PendingImage[] = [];
  const previous = current?.images[0];
  const cover = await upload(form.get("cover"), alt || title, uploads) ?? (previous && {
    ...previous, alt: alt || title,
  });
  if (!cover) throw new Error("cover");

  const blocks = await parseLayout(form, current, uploads);

  const retained = new Set(form.getAll("retainedPhoto"));
  const images = [cover, ...(current?.images.slice(1).filter(
    (_, index) => retained.has(String(index + 1)),
  ) ?? [])];
  for (const file of form.getAll("gallery")) {
    const image = await upload(file, title, uploads);
    if (image) images.push(image);
  }
  if (images.length > 20) throw new Error("image");

  const content: PostContent = {
    title, excerpt, categoryKey, blocks, images,
    sourceUrl: sourceUrl || undefined,
    sourceIsProfile: !!sourceUrl && form.has("sourceIsProfile"),
    imageNote: imageNote || undefined,
    isSummary: form.has("isSummary"),
  };
  return { content, uploads };
}
