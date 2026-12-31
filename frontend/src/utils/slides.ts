import fs from "node:fs";
import path from "node:path";
import { z } from "zod";

import { externalSlides } from "@/data/externalSlides";

export const slideSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  image: z.string().optional(),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD")
    .optional(),
  url: z.string().min(1),
  eventName: z.string().optional(),
  eventUrl: z.url().optional(),
});

export type Slide = z.infer<typeof slideSchema>;

const getSlidesDir = (): string => {
  const defaultDir = path.resolve(process.cwd(), "../slides");
  const candidates = [defaultDir, path.resolve(process.cwd(), "slides")];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return defaultDir;
};

const parseFrontmatter = (source: string): Record<string, string> => {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const block = match?.[1];
  if (!block) return {};
  const result: Record<string, string> = {};
  for (const line of block.split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_-]*)\s*:\s*(.*)$/);
    const key = m?.[1];
    const rawValue = m?.[2];
    if (!key || rawValue === undefined) continue;
    let value = rawValue.trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    result[key] = value;
  }
  return result;
};

const extractDateFromFilename = (slug: string): string | undefined => {
  const m = slug.match(/^(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : undefined;
};

export const parseSlideSource = (slug: string, source: string): Slide => {
  const fm = parseFrontmatter(source);
  return slideSchema.parse({
    slug,
    title: fm.listTitle || fm.title || slug,
    description: fm.listDescription || fm.description || undefined,
    image: fm.image || undefined,
    date: extractDateFromFilename(slug),
    url: `/slides/${slug}.html`,
    eventName: fm.eventName || undefined,
    eventUrl: fm.eventUrl || undefined,
  });
};

export const compareSlides = (a: Slide, b: Slide): number => {
  if (a.date && b.date) return b.date.localeCompare(a.date);
  if (a.date) return -1;
  if (b.date) return 1;
  return a.title.localeCompare(b.title, "ja");
};

export const getAllSlides = (): Slide[] => {
  const dir = getSlidesDir();
  const files = fs.readdirSync(dir).filter((name) => name.endsWith(".md"));

  const localSlides = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const source = fs.readFileSync(path.join(dir, file), "utf-8");
    return parseSlideSource(slug, source);
  });

  const slides = [...localSlides, ...externalSlides];
  slides.sort(compareSlides);
  return slides;
};
