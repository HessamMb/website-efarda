"use client";

import { useActionState, useRef, useState } from "react";
import Image from "next/image";
import { postCategories, type CoverImage, type PostContent } from "@/data/post-content";
import PostBuilder from "./post-builder";
import type { Locale } from "@/i18n/provider";
import { submitPost } from "./actions";

const categoryLabels = ["اخبار شرکت", "رویدادها و نمایشگاه", "مدیریت و هم‌بانکی", "اخبار سازمانی"];

export function ImagePreview({ image }: { image: CoverImage }) {
  return (
    <Image
      className="admin-image-preview"
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      unoptimized
    />
  );
}

export default function Editor({
  slug, locale, revision, initial, reader,
}: {
  slug?: string;
  locale: Locale;
  revision: number;
  initial?: PostContent;
  reader: boolean;
}) {
  const builderFiles = useRef(new Map<number, File>());
  const [state, formAction, pending] = useActionState((previous: { error: string }, form: FormData) => {
    for (const [id, file] of builderFiles.current) form.set(`file-${id}`, file);
    return submitPost({ slug, locale, revision }, previous, form);
  }, { error: "" });
  const [fields, setFields] = useState({
    slug: "",
    title: initial?.title ?? "",
    excerpt: initial?.excerpt ?? "",
    coverAlt: initial?.images[0]?.alt ?? "",
    imageNote: initial?.imageNote ?? "",
    sourceUrl: initial?.sourceUrl ?? "",
    category: initial?.categoryKey ?? postCategories[0],
  });
  const [flags, setFlags] = useState({
    sourceIsProfile: !!initial?.sourceIsProfile,
    isSummary: !!initial?.isSummary,
  });
  const contentDir = locale === "fa" ? "rtl" : "ltr";
  const cover = initial?.images[0];
  const gallery = initial?.images.slice(1) ?? [];
  const [retainedPhotos, setRetainedPhotos] = useState(() => gallery.map(() => true));
  const textField = (name: keyof typeof fields) => ({
    name,
    value: fields[name],
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setFields((previous) => ({ ...previous, [name]: event.target.value })),
  });

  return (
    <form action={formAction} className="admin-editor">
      {state.error && <p className="admin-message admin-error" role="alert">{state.error}</p>}
      <fieldset disabled={pending} className="admin-fields">
        <section className="admin-card">
          <h2>اطلاعات مطلب</h2>
          <div className="admin-form-grid">
            {!slug && (
              <label>
                نشانی مطلب
                <input {...textField("slug")} required placeholder="company-news" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" dir="ltr" maxLength={80} />
              </label>
            )}
            <label>
              عنوان
              <input {...textField("title")} dir={contentDir} required maxLength={240} />
            </label>
            <label>
              دسته‌بندی
              <select {...textField("category")}>
                {postCategories.map((key, index) => <option key={key} value={key}>{categoryLabels[index]}</option>)}
              </select>
            </label>
            <label className="admin-span">
              خلاصه
              <textarea {...textField("excerpt")} dir={contentDir} rows={3} maxLength={1000} />
            </label>
          </div>
        </section>
        <section className="admin-card">
          <h2>تصویر اصلی</h2>
          {cover && <ImagePreview image={cover} />}
          <div className="admin-form-grid">
            <label>
              {cover ? "جایگزینی تصویر اصلی" : "بارگذاری تصویر اصلی"}
              <input type="file" name="cover" accept="image/jpeg,image/png,image/webp" required={!cover} />
              <small>JPG، PNG یا WebP تا ۵ مگابایت</small>
            </label>
            <label>
              متن جایگزین تصویر
              <input {...textField("coverAlt")} dir={contentDir} maxLength={240} />
            </label>
            <label className="admin-span">
              توضیح زیر تصویر
              <input {...textField("imageNote")} dir={contentDir} maxLength={500} />
            </label>
          </div>
          <div className="admin-gallery">
            <h3>عکس‌های گالری</h3>
            {gallery.length > 0 && (
              <div className="admin-gallery-list">
                {gallery.map((image, index) => (
                  <div key={`${image.src}-${index}`}>
                    <ImagePreview image={image} />
                    <label className="admin-check">
                      <input
                        type="checkbox"
                        name="retainedPhoto"
                        value={index + 1}
                        checked={retainedPhotos[index]}
                        onChange={(event) => {
                          const keep = event.target.checked;
                          setRetainedPhotos((photos) => photos.map((photo, i) => i === index ? keep : photo));
                        }}
                      />
                      حفظ عکس {new Intl.NumberFormat("fa").format(index + 1)}
                    </label>
                  </div>
                ))}
              </div>
            )}
            <label>
              افزودن عکس به گالری
              <input type="file" name="gallery" multiple accept="image/jpeg,image/png,image/webp" />
            </label>
          </div>
        </section>
        <PostBuilder initial={initial?.blocks ?? []} contentDir={contentDir} files={builderFiles} />
        <section className="admin-card">
          <h2>منبع خبر</h2>
          <label>
            نشانی منبع
            <input {...textField("sourceUrl")} type="url" dir="ltr" maxLength={2000} />
          </label>
          <label className="admin-check">
            <input type="checkbox" name="sourceIsProfile" checked={flags.sourceIsProfile} onChange={(event) => setFlags({ ...flags, sourceIsProfile: event.target.checked })} />
            نشانی مربوط به صفحه رسمی شرکت است
          </label>
          <label className="admin-check">
            <input type="checkbox" name="isSummary" checked={flags.isSummary} onChange={(event) => setFlags({ ...flags, isSummary: event.target.checked })} />
            این مطلب خلاصه خبر است
          </label>
        </section>
        <div className="admin-toolbar">
          {reader ? (
            <button className="admin-button" name="intent" value="propose">ارسال پیشنهاد برای بررسی</button>
          ) : (
            <>
              <button className="admin-button secondary" name="intent" value="draft">ذخیره پیش‌نویس</button>
              <button className="admin-button" name="intent" value="publish">انتشار {locale === "fa" ? "فارسی" : "انگلیسی"}</button>
            </>
          )}
          {pending && <span role="status">در حال ذخیره…</span>}
        </div>
      </fieldset>
    </form>
  );
}
