import remarkGfm from 'remark-gfm';
import Markdown from 'react-markdown';

import Box from '@mui/material/Box';

// ----------------------------------------------------------------------

export function ItemMarkdown({ children }: { children: string }) {
  return (
    <Box
      sx={{
        mt: 1,
        typography: 'body1',
        overflowWrap: 'anywhere',
        '& ul, & ol': { pl: 3, my: 1 },
        '& ul': { listStyle: 'disc' },
        '& ol': { listStyle: 'decimal' },
        '& p': { my: 1 },
        '& a': { color: 'primary.main' },
        '& pre': { p: 2, overflowX: 'auto', borderRadius: 1, bgcolor: 'background.neutral' },
        '& blockquote': {
          m: 0,
          my: 2,
          pl: 2,
          borderLeft: (theme) => `3px solid ${theme.vars.palette.primary.main}`,
        },
        '& table': { my: 1, display: 'block', overflowX: 'auto', overflowWrap: 'normal' },
        '& th, & td': {
          py: 1,
          px: { xs: 0.5, sm: 1 },
          textAlign: 'left',
          verticalAlign: 'top',
          fontSize: { xs: 14, sm: 'inherit' },
        },
      }}
    >
      <Markdown remarkPlugins={[remarkGfm]}>{children}</Markdown>
    </Box>
  );
}
