const modules = import.meta.glob("@/assets/images/*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const registry: Record<string, string> = {};
for (const [path, url] of Object.entries(modules)) {
  const name = path.split("/").pop();
  if (name) registry[name] = url;
}

export function asset(name: string): string {
  return registry[name] ?? "";
}
