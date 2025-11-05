/**
 * HighlightedText component for displaying text with search matches highlighted
 * Requirements: 19.2
 */

import { Box } from '@mui/material';
import { getHighlightedParts } from '@/utils/highlight-text';

export interface HighlightedTextProps {
  text: string;
  query: string;
  highlightColor?: string;
  highlightBgColor?: string;
}

/**
 * Component that highlights matching text in search results
 */
export function HighlightedText({
  text,
  query,
  highlightColor = 'primary.main',
  highlightBgColor = 'primary.light',
}: HighlightedTextProps) {
  const parts = getHighlightedParts(text, query);

  return (
    <>
      {parts.map((part, index) =>
        part.isMatch ? (
          <Box
            key={index}
            component="span"
            sx={{
              color: highlightColor,
              backgroundColor: highlightBgColor,
              fontWeight: 600,
              px: 0.5,
              borderRadius: 0.5,
            }}
          >
            {part.text}
          </Box>
        ) : (
          <span key={index}>{part.text}</span>
        )
      )}
    </>
  );
}
