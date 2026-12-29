import type { ReviewMark } from 'src/server/review/queries';
import type { ReviewEntry } from 'src/server/review/entries';

import { memo, useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { ItemMarkdown } from '../course/item-markdown';
import { AudioButton } from '../course/audio/audio-button';

// ----------------------------------------------------------------------

type Props = {
  entry: ReviewEntry;
  mark?: ReviewMark;
  onSave: (keys: string[], mark: ReviewMark | null) => Promise<boolean>;
};

export const ReviewEntryCard = memo(({ entry, mark, onSave }: Props) => {
  const t = useTranslations('review');

  const [note, setNote] = useState(mark?.note ?? '');

  const { speaker, ru, uz, hint, example, audio, options, body } = entry;

  const isError = mark?.status === 'error';

  const toggle = (status: ReviewMark['status']) =>
    onSave([entry.key], mark?.status === status ? null : { status, note: '' });

  return (
    <Box
      component="li"
      sx={{
        py: 1.5,
        pl: 1.5,
        borderBottom: (theme) => `1px dashed ${theme.vars.palette.divider}`,
        borderLeft: '3px solid',
        borderLeftColor:
          (isError && 'error.main') || (mark?.status === 'ok' && 'success.main') || 'transparent',
      }}
    >
      <Box sx={{ gap: 1, display: 'flex', alignItems: 'flex-start' }}>
        <Box sx={{ minWidth: 0, flexGrow: 1, overflowWrap: 'anywhere' }}>
          {speaker && (
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {speaker}
            </Typography>
          )}
          {ru && (
            <Typography variant="subtitle1">
              <span lang="ru">{ru}</span>
              {hint && (
                <Typography component="span" variant="body2" sx={{ color: 'text.secondary' }}>
                  {' '}
                  [{hint}]
                </Typography>
              )}
            </Typography>
          )}
          {options && (
            <Box component="ul" sx={{ my: 0.5, pl: 2.5, listStyle: 'disc' }}>
              {options.map((option) => (
                <Typography
                  key={option.text}
                  component="li"
                  variant="body2"
                  sx={{ fontWeight: option.correct ? 'fontWeightBold' : undefined }}
                >
                  {option.text}
                  {option.correct && ` (${t('correct')})`}
                </Typography>
              ))}
            </Box>
          )}
          {example && <Typography variant="body2">{example}</Typography>}
          {uz && (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {uz}
            </Typography>
          )}
          {body && <ItemMarkdown>{body}</ItemMarkdown>}
        </Box>

        {audio && <AudioButton src={audio} label={ru ?? ''} />}
      </Box>

      <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
        <Button
          color="success"
          aria-pressed={mark?.status === 'ok'}
          variant={mark?.status === 'ok' ? 'contained' : 'outlined'}
          startIcon={<Iconify icon="eva:checkmark-fill" />}
          onClick={() => toggle('ok')}
        >
          {t('ok')}
        </Button>
        <Button
          color="error"
          aria-pressed={isError}
          variant={isError ? 'contained' : 'outlined'}
          startIcon={<Iconify icon="solar:danger-triangle-bold" />}
          onClick={() => {
            setNote('');
            toggle('error');
          }}
        >
          {t('error')}
        </Button>
      </Stack>

      {isError && (
        <Stack spacing={1} alignItems="flex-start" sx={{ mt: 1.5 }}>
          <TextField
            fullWidth
            multiline
            minRows={2}
            label={t('note')}
            placeholder={t('notePlaceholder')}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            // Tugmani bosish esdan chiqsa ham izoh yo'qolmasin
            onBlur={() => {
              if (note.trim() !== mark.note) onSave([entry.key], { status: 'error', note });
            }}
            inputProps={{ maxLength: 2000 }}
            InputLabelProps={{ shrink: true }}
          />
          <Button size="small" variant="soft" disabled={note.trim() === mark.note}>
            {t(note.trim() && note.trim() === mark.note ? 'saved' : 'saveNote')}
          </Button>
        </Stack>
      )}
    </Box>
  );
});
