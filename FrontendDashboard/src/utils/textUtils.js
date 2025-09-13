// utils/textUtils.js

export const stripHtmlAndTruncate = (htmlString, maxLength = 100) => {
  if (!htmlString) return '';

  // Step 1: Remove HTML tags using a simple regex (safe for this use case)
  const plainText = htmlString.replace(/<[^>]*>/g, '');

  // Step 2: Replace common HTML entities (optional but recommended)
  const entityMap = {
    '&amp;': '&',
    '<': '<',
    '>': '>',
    '&quot;': '"',
    '&#39;': "'",
    '&nbsp;': ' ',
    '&ndash;': '–',
    '&mdash;': '—',
  };

  let result = plainText;
  Object.entries(entityMap).forEach(([entity, char]) => {
    result = result.replace(new RegExp(entity, 'g'), char);
  });

  // Step 3: Trim whitespace and truncate
  result = result.trim();
  if (result.length <= maxLength) return result;

  // Step 4: Find last space before maxLength to avoid cutting words
  const truncated = result.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  return lastSpace > 0 ? truncated.slice(0, lastSpace) + '...' : truncated + '...';
};
// utils/textUtils.js

export const sanitizeRichText = (htmlString) => {
  if (!htmlString || typeof htmlString !== 'string') return '';

  // Replace \r\n with <br /> (if they are literal strings)
  let cleaned = htmlString.replace(/\r\n/g, '<br />');

  // Normalize multiple <br> tags
  cleaned = cleaned.replace(/<br\s*\/?>\s*<br\s*\/?>/g, '<br />');

  // Remove empty paragraphs
  cleaned = cleaned.replace(/<p>\s*<\/p>/g, '');

  // Optional: remove inline styles (if needed)
  // cleaned = cleaned.replace(/ style="[^"]*"/gi, '');

  return cleaned;
};