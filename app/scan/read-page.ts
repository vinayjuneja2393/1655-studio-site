import { Parser } from "htmlparser2";

// Turns a page's HTML into plain facts. It reads the code that arrives before any script runs, which is also
// what most AI crawlers see. It never looks at the design: colours, photos and layout are out of its reach.

export type Facts = {
  lang: string;
  title: string;
  description: string;
  /** Contents of every robots and googlebot meta tag, lowercased. */
  robots: string;
  canonical: string;
  viewport: string;
  shareImage: string;
  headings: { level: number; text: string }[];
  images: { src: string; described: boolean; lazy: boolean }[];
  links: { href: string; name: string; at: number }[];
  buttons: { name: string; at: number }[];
  /** Fields a person fills in, and whether anything tells a screen reader what they're for. */
  fields: { kind: string; labelled: boolean }[];
  /** Scripts in the head that hold up the page. The ones only old browsers run (nomodule) are left out. */
  blocking: string[];
  schema: { types: string[]; broken: number };
  quotes: number;
  words: number;
  text: string;
};

const VOID = new Set("area base br col embed hr img input link meta source track wbr".split(" "));
const SILENT = new Set(["script", "style", "noscript", "template", "svg", "head"]);
const NAMED = new Set(["a", "button", "label", "h1", "h2", "h3", "h4", "h5", "h6"]);

const squash = (text: string) => text.replace(/[\s\u00a0\u200b-\u200d\ufeff]+/g, " ").trim();
const countWords = (text: string) => text.match(/[\p{L}\p{N}][\p{L}\p{N}’'.-]*/gu)?.length ?? 0;

type Open = {
  tag: string;
  attrs: Record<string, string>;
  hidden: boolean;
  silent: boolean;
  /** Text gathered for things that need a name. */
  name: string[] | null;
  at: number;
};

export function readPage(html: string): Facts {
  const f: Facts = {
    lang: "", title: "", description: "", robots: "", canonical: "", viewport: "", shareImage: "",
    headings: [], images: [], links: [], buttons: [], fields: [], blocking: [],
    schema: { types: [], broken: 0 }, quotes: 0, words: 0, text: "",
  };
  const stack: Open[] = [];
  const text: string[] = [];
  const labelFor = new Set<string>();
  const ids = new Map<string, string>();
  const waiting: { kind: string; id: string; labelled: boolean; by: string }[] = [];
  let capture: { what: "title" | "json"; parts: string[] } | null = null;
  let titleDone = false;
  let words = 0;

  const say = (value: string) => {
    for (const open of stack) open.name?.push(value);
  };

  const parser = new Parser(
    {
      onopentag(tag, attrs) {
        const parent = stack.at(-1);
        const hidden = Boolean(parent?.hidden) || "hidden" in attrs || attrs["aria-hidden"] === "true";
        const silent = Boolean(parent?.silent) || SILENT.has(tag);
        const inHead = stack.some((o) => o.tag === "head");
        const inSvg = stack.some((o) => o.tag === "svg");

        if (tag === "html") f.lang = (attrs.lang ?? "").trim();
        else if (tag === "title" && !inSvg && !titleDone) capture = { what: "title", parts: [] };
        else if (tag === "meta") {
          const name = (attrs.name ?? attrs.property ?? "").toLowerCase();
          const content = squash(attrs.content ?? "");
          if (name === "description" && !f.description) f.description = content;
          else if (name === "robots" || name === "googlebot") f.robots += ` ${content.toLowerCase()}`;
          else if (name === "viewport") f.viewport = content.toLowerCase();
          else if (name === "og:image" && !f.shareImage) f.shareImage = content;
        } else if (tag === "link") {
          if (/(^|\s)canonical(\s|$)/i.test(attrs.rel ?? "") && !f.canonical) f.canonical = (attrs.href ?? "").trim();
        } else if (tag === "script") {
          const type = (attrs.type ?? "").toLowerCase();
          if (type === "application/ld+json") capture = { what: "json", parts: [] };
          else if (inHead && attrs.src && !("async" in attrs) && !("defer" in attrs) && !("nomodule" in attrs) && type !== "module" && (!type || /javascript/.test(type)))
            f.blocking.push(attrs.src);
        } else if (tag === "img") {
          const alt = attrs.alt;
          const described = alt !== undefined || hidden || Boolean(attrs["aria-label"]) || /^(presentation|none)$/.test(attrs.role ?? "");
          f.images.push({ src: attrs.src || attrs["data-src"] || attrs.srcset || "", described, lazy: attrs.loading === "lazy" });
          if (alt) say(alt);
        } else if (tag === "blockquote" && !silent) f.quotes++;

        if (/^(input|select|textarea)$/.test(tag) && !hidden) {
          const kind = tag === "input" ? (attrs.type ?? "text").toLowerCase() : tag;
          if (!/^(hidden|submit|button|reset|image)$/.test(kind) && !/captcha/i.test(`${attrs.name ?? ""} ${attrs.id ?? ""}`)) {
            waiting.push({
              kind,
              id: attrs.id ?? "",
              labelled: Boolean(squash(attrs["aria-label"] ?? "") || squash(attrs.title ?? "")) || stack.some((o) => o.tag === "label"),
              by: attrs["aria-labelledby"] ?? "",
            });
          }
        }
        if (tag === "label" && attrs.for) labelFor.add(attrs.for);
        if (attrs.id) ids.set(attrs.id, "");

        if (!VOID.has(tag))
          stack.push({
            tag, attrs, hidden, silent, at: words,
            name: NAMED.has(tag) || attrs.role === "button" ? [] : null,
          });
      },
      ontext(value) {
        if (capture) return void capture.parts.push(value);
        const here = stack.at(-1);
        // An svg's own <title> names the icon button around it.
        if (here?.tag === "title" && stack.some((o) => o.tag === "svg")) return say(value);
        if (!here || here.silent || here.hidden) return;
        words += countWords(value);
        text.push(value);
        say(value);
      },
      onclosetag(tag) {
        if (capture && (tag === "title" || tag === "script")) {
          const raw = capture.parts.join("");
          if (capture.what === "title") {
            f.title = squash(raw);
            titleDone = true;
          } else {
            try {
              collectTypes(JSON.parse(raw), f.schema.types);
            } catch {
              if (raw.trim()) f.schema.broken++;
            }
          }
          capture = null;
        }
        const i = stack.findLastIndex((o) => o.tag === tag);
        if (i < 0) return;
        const [open] = stack.splice(i);
        // Words in neighbouring blocks shouldn't run together.
        text.push(" ");
        say(" ");
        if (!open.name || open.hidden || open.silent) return;
        const name = squash(open.attrs["aria-label"] ?? "") || squash(open.name.join("")) || squash(open.attrs.title ?? "") || (open.attrs["aria-labelledby"] ? "named elsewhere" : "");
        if (/^h[1-6]$/.test(tag)) {
          if (name) f.headings.push({ level: Number(tag[1]), text: name });
        } else if (tag === "a") {
          if (open.attrs.href !== undefined) f.links.push({ href: open.attrs.href.trim(), name, at: open.at });
        } else if (tag === "button" || open.attrs.role === "button") f.buttons.push({ name, at: open.at });
      },
    },
    { decodeEntities: true, lowerCaseTags: true, lowerCaseAttributeNames: true },
  );
  parser.write(html);
  parser.end();

  f.fields = waiting.map((w) => ({
    kind: w.kind,
    labelled: w.labelled || (w.id !== "" && labelFor.has(w.id)) || w.by.split(/\s+/).some((id) => id && ids.has(id)),
  }));
  f.schema.types = [...new Set(f.schema.types)];
  f.text = squash(text.join(""));
  f.words = words;

  // Framer and others print the same block once per screen size and hide the spares with CSS. Count each once.
  const once = <T>(list: T[], key: (x: T) => string) => {
    const seen = new Set<string>();
    return list.filter((x) => !seen.has(key(x)) && seen.add(key(x)));
  };
  f.headings = once(f.headings, (h) => `${h.level}|${h.text.toLowerCase()}`);
  f.links = once(f.links, (l) => `${l.href}|${l.name.toLowerCase()}`);
  f.images = once(f.images, (i) => `${i.src}|${i.described}`);
  f.blocking = [...new Set(f.blocking)];
  return f;
}

/** Every @type in a block of structured data, however deep. */
function collectTypes(value: unknown, into: string[], depth = 0) {
  if (depth > 12 || !value || typeof value !== "object") return;
  if (Array.isArray(value)) return value.forEach((v) => collectTypes(v, into, depth + 1));
  const type = (value as Record<string, unknown>)["@type"];
  for (const name of Array.isArray(type) ? type : [type]) if (typeof name === "string") into.push(name.replace(/^https?:\/\/schema\.org\//, ""));
  for (const child of Object.values(value)) collectTypes(child, into, depth + 1);
}
