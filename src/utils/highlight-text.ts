/**
 * Utility for highlighting search matches in text
 * Requirements: 19.2
 */

/**
 * Splits text into parts with matches highlighted
 * @param text - The text to search in
 * @param query - The search query
 * @returns Array of text parts with match indicators
 */
export function getHighlightedParts(
  text: string,
  query: string
): Array<{ text: string; isMatch: boolean }> {
  if (!query || !text) {
    return [{ text, isMatch: false }];
  }

  const parts: Array<{ text: string; isMatch: boolean }> = [];
  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  
  let lastIndex = 0;
  let index = lowerText.indexOf(lowerQuery);
  
  while (index !== -1) {
    // Add non-matching text before the match
    if (index > lastIndex) {
      parts.push({
        text: text.substring(lastIndex, index),
        isMatch: false,
      });
    }
    
    // Add matching text
    parts.push({
      text: text.substring(index, index + query.length),
      isMatch: true,
    });
    
    lastIndex = index + query.length;
    index = lowerText.indexOf(lowerQuery, lastIndex);
  }
  
  // Add remaining non-matching text
  if (lastIndex < text.length) {
    parts.push({
      text: text.substring(lastIndex),
      isMatch: false,
    });
  }
  
  return parts;
}

/**
 * Escapes special regex characters in a string
 * @param str - String to escape
 * @returns Escaped string
 */
export function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
