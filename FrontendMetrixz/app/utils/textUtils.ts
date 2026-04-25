export const sanitizeRichText = (htmlString: string): string => {
  if (!htmlString || typeof htmlString !== 'string') return '';

  // Step 1: Decode HTML entities using a temporary div
  const textarea = document.createElement('textarea');
  textarea.innerHTML = htmlString;
  let decoded = textarea.value;

  // Step 2: Replace literal \n or \r\n (if any remain as actual newlines) with <br />
  // Note: If content was truly rich text (HTML), newlines may not exist—paragraphs should handle spacing.
  // But if it's plain text with line breaks, convert them.
  decoded = decoded.replace(/\r\n|\r|\n/g, '<br />');

  // Step 3: Normalize multiple <br> tags
  decoded = decoded.replace(/(<br\s*\/?>\s*){2,}/g, '<br /><br />');

  // Step 4: Remove empty paragraphs or divs
  decoded = decoded.replace(/<(p|div)>\s*<\/(p|div)>/gi, '');

  // Optional: Remove dangerous tags/scripts (minimal XSS protection)
  // Only allow safe tags if you control input; otherwise, consider a proper sanitizer.
  // For now, we assume your content is trusted (since you're using dangerouslySetInnerHTML).

  return decoded;
};