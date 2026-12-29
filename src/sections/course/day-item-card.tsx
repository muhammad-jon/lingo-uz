import type { DayItem } from 'src/server/queries/courses';
import type { Words, Dialog, Notebook } from 'src/server/content/format';

import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { DayQuiz } from './day-quiz';
import { DayWords } from './day-words';
import { DayDialog } from './day-dialog';
import { DayNotebook } from './day-notebook';
import { ItemMarkdown } from './item-markdown';
import { getYoutubeEmbedUrl } from './youtube';

// ----------------------------------------------------------------------

const ICONS = {
  video: 'solar:play-circle-bold',
  article: 'solar:document-text-bold',
  exercise: 'solar:pen-bold',
  quiz: 'solar:question-circle-bold',
  words: 'solar:notebook-bold',
  dialog: 'solar:chat-round-dots-bold',
  grammar: 'solar:notes-bold',
  notebook: 'solar:pen-bold',
};

type Props = { item: DayItem; notebookDone: boolean };

export function DayItemCard({ item, notebookDone }: Props) {
  const t = useTranslations('day');

  const tCourse = useTranslations('course');

  const embedUrl = item.type === 'video' && item.url ? getYoutubeEmbedUrl(item.url) : null;

  return (
    <Card component="section" sx={{ p: { xs: 2.5, md: 3 } }}>
      <Box sx={{ gap: 1, display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
        <Iconify icon={ICONS[item.type]} />
        <Typography variant="caption">
          {t(item.type)}
          {item.minutes && ` · ${tCourse('minutes', { count: item.minutes })}`}
        </Typography>
        {item.core && (
          <Typography variant="caption" sx={{ ml: 'auto', color: 'primary.main' }}>
            {t('core')}
          </Typography>
        )}
      </Box>

      <Typography variant="h6" component="h2" sx={{ mt: 1 }}>
        {item.title}
      </Typography>

      {embedUrl && (
        <Box
          component="iframe"
          src={embedUrl}
          title={item.title}
          loading="lazy"
          allowFullScreen
          allow="encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          sx={{ mt: 2, width: 1, border: 0, borderRadius: 1.5, aspectRatio: '16 / 9' }}
        />
      )}

      {item.body && <ItemMarkdown>{item.body}</ItemMarkdown>}

      {item.type === 'quiz' && <DayQuiz dayId={item.dayId} questions={item.questions} />}

      {(item.type === 'words' || item.type === 'grammar') && item.data !== null && (
        <DayWords data={item.data as Words} />
      )}

      {item.type === 'notebook' && (
        <DayNotebook dayId={item.dayId} data={item.data as Notebook} done={notebookDone} />
      )}

      {item.type === 'dialog' && (
        <DayDialog data={item.data as Dialog} dayId={item.dayId} questions={item.questions} />
      )}

      {item.url && (
        <Button
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          variant={embedUrl ? 'text' : 'outlined'}
          endIcon={<Iconify icon="eva:external-link-fill" />}
          sx={{ mt: 2 }}
        >
          {t(embedUrl ? 'source' : 'openSource', { name: item.sourceName ?? '' })}
        </Button>
      )}
    </Card>
  );
}
