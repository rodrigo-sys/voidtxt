export function toKebabCase(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatName(content: string): string {
  const firstLine = content.split("\n")[0]
  const withoutHeader = firstLine.replace(/^#+\s*/, '')
  return toKebabCase(withoutHeader)
}
