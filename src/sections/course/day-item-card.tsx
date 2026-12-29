import type { DayItem } from 'src/server/queries/courses';
import type { Build, Drill, Words, Dialog, Notebook } from 'src/server/content/format';

import { useRef, useEffect } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';

import { Iconify } from 'src/components/iconify';

import { DayQuiz } from './day-quiz';
import { DayWords } from './day-words';
import { DayDrill } from './day-drill';
import { DayBuild } from './day-build';
import { DayDialog } from './day-dialog';
import { DayNotebook } from './day-notebook';
import { ItemMarkdown } from './item-markdown';
import { ItemFeedback } from './item-feedback';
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
  drill: 'solar:volume-loud-bold',
  build: 'solar:pen-bold',
};

type Props = {
  item: DayItem;
  week?: { title: string; href: string }[];
  /** Burchakda "Xato yoki taklif" belgisi */
  feedback: boolean;
  done: boolean;
  open: boolean;
  /** Oldingi bo'lim tugab, shu bo'lim ochildi */
  focused: boolean;
  onToggle: () => void;
  /** Test yoki mashq oxirigacha bajarildi: bo'lim ochiq qoladi, izohlar o'qilsin */
  onDone: () => void;
  onUndo: () => void;
  /** Bajarildi, keyingi bo'limga */
  onNext: () => void;
};

export function DayItemCard({
  item,
  week,
  feedback,
  done,
  open,
  focused,
  onToggle,
  onDone,
  onUndo,
  onNext,
}: Props) {
  const t = useTranslations('day');

  const tCourse = useTranslations('course');

  const ref = useRef<HTMLDivElement>(null);

  const embedUrl = item.type === 'video' && item.url ? getYoutubeEmbedUrl(item.url) : null;

  const contentId = `item-${item.id}`;

  // Ochilgan bo'lim boshidan ko'rinsin: tepadagisi yig'ilganda sahifa siljib ketadi
  useEffect(() => {
    if (focused) ref.current?.scrollIntoView({ block: 'start' });
  }, [focused]);

  return (
    <Card
      ref={ref}
      component="section"
      sx={{
        p: { xs: 2.5, md: 3 },
        position: 'relative',
        scrollMarginTop: 'calc(var(--layout-header-mobile-height) + 8px)',
      }}
    >
      <ButtonBase
        disableRipple
        aria-expanded={open}
        aria-controls={contentId}
        onClick={onToggle}
        sx={{ width: 1, display: 'block', textAlign: 'left', borderRadius: 1 }}
      >
        <Box sx={{ gap: 1, display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
          <Iconify
            icon={done ? 'solar:check-circle-bold' : ICONS[item.type]}
            sx={{ ...(done && { color: 'success.main' }) }}
          />
          <Typography variant="caption">
            {t(item.type)}
            {` · ${item.minutes ? tCourse('minutes', { count: item.minutes }) : t('optional')}`}
            {done && ` · ${t('itemDone')}`}
          </Typography>
          {item.core && (
            <Typography variant="caption" sx={{ ml: 'auto', color: 'primary.main' }}>
              {t('core')}
            </Typography>
          )}
          <Iconify
            icon={open ? 'eva:arrow-ios-upward-fill' : 'eva:arrow-ios-downward-fill'}
            sx={{ ...(!item.core && { ml: 'auto' }) }}
          />
        </Box>

        <Typography variant="h6" component="h2" sx={{ mt: 1, ...(feedback && open && { pr: 5 }) }}>
          {item.title}
        </Typography>
      </ButtonBase>

      {feedback && open && (
        <Box sx={{ position: 'absolute', top: { xs: 44, md: 48 }, right: { xs: 12, md: 16 } }}>
          <ItemFeedback title={item.title} />
        </Box>
      )}

      {/* Yig'ilganda ham o'chmaydi: test javoblari saqlanib qoladi */}
      <div id={contentId} hidden={!open}>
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

        {item.type === 'quiz' && (
          <DayQuiz dayId={item.dayId} questions={item.questions} onCheck={onDone} week={week} />
        )}

        {(item.type === 'words' || item.type === 'grammar') && item.data !== null && (
          <DayWords data={item.data as Words} />
        )}

        {item.type === 'drill' && <DayDrill data={item.data as Drill} onFinish={onDone} />}

        {item.type === 'build' && <DayBuild data={item.data as Build} onFinish={onDone} />}

        {item.type === 'notebook' && <DayNotebook data={item.data as Notebook} />}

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

        <Stack spacing={1} sx={{ mt: 3 }}>
          <Button
            fullWidth
            size="large"
            variant="soft"
            color="primary"
            onClick={onNext}
            startIcon={<Iconify icon="solar:check-circle-bold" />}
          >
            {(done && t('continue')) || t(item.type === 'notebook' ? 'markNotebook' : 'markItem')}
          </Button>
          {done && (
            <Button size="small" color="inherit" onClick={onUndo}>
              {t('unmarkItem')}
            </Button>
          )}
        </Stack>
      </div>
    </Card>
  );
}
