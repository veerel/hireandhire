// Basic HTML sanitizer — strips dangerous tags/attributes without requiring DOMPurify
// For production, install dompurify + @types/dompurify for richer sanitization

const ALLOWED_TAGS = new Set([
  'p', 'br', 'strong', 'em', 'u', 's', 'b', 'i',
  'h2', 'h3', 'h4',
  'ul', 'ol', 'li',
  'a', 'blockquote', 'code', 'pre',
  'img', 'figure', 'figcaption',
  'table', 'thead', 'tbody', 'tr', 'th', 'td',
  'hr',
]);

const ALLOWED_ATTRS = new Set(['href', 'src', 'alt', 'title', 'target', 'rel', 'class']);
const DANGEROUS_PROTOCOLS = /^(javascript|data|vbscript):/i;

function sanitizeAttr(name: string, value: string): string | null {
  if (!ALLOWED_ATTRS.has(name)) return null;
  if ((name === 'href' || name === 'src') && DANGEROUS_PROTOCOLS.test(value.trim())) return null;
  return value;
}

export function sanitizeHtmlSync(dirty: string): string {
  // Strip script tags entirely
  let result = dirty.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  // Strip on* event attributes
  result = result.replace(/\s+on\w+\s*=\s*(['"])[^'"]*\1/gi, '');
  result = result.replace(/\s+on\w+\s*=\s*[^\s>]*/gi, '');
  // Remove disallowed tags (keep content)
  result = result.replace(/<\/?([a-zA-Z][a-zA-Z0-9]*)[^>]*>/g, (match, tag: string) => {
    if (ALLOWED_TAGS.has(tag.toLowerCase())) {
      // Sanitize attributes
      return match.replace(/(\w[\w-]*)=(['"])(.*?)\2/g, (_: string, attr: string, quote: string, val: string) => {
        const safe = sanitizeAttr(attr.toLowerCase(), val);
        return safe !== null ? `${attr}=${quote}${safe}${quote}` : '';
      });
    }
    return '';
  });
  return result;
}

// Async version — same implementation for now, can be upgraded to DOMPurify later
export async function sanitizeHtml(dirty: string): Promise<string> {
  return sanitizeHtmlSync(dirty);
}
