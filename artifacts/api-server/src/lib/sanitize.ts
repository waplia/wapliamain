import sanitizeHtml from "sanitize-html";

const ALLOWED_TAGS = [
  "h1","h2","h3","h4","h5","h6","p","a","ul","ol","li","blockquote","code","pre",
  "em","strong","b","i","u","s","br","hr","img","figure","figcaption","table","thead","tbody",
  "tr","th","td","span","div",
];

const ALLOWED_ATTR: sanitizeHtml.IOptions["allowedAttributes"] = {
  a: ["href", "name", "target", "rel", "title"],
  img: ["src", "alt", "title", "width", "height", "loading"],
  "*": ["class", "id"],
};

export function cleanHtml(input: unknown): string {
  if (typeof input !== "string") return "";
  return sanitizeHtml(input, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: ALLOWED_ATTR,
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener nofollow" }, true),
    },
  });
}

export function cleanString(input: unknown, max = 1000): string {
  if (typeof input !== "string") return "";
  return sanitizeHtml(input, { allowedTags: [], allowedAttributes: {} }).slice(0, max).trim();
}
