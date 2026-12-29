import { useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

const KINDS = ['text', 'audio', 'unclear', 'hard', 'broken', 'idea'] as const;

/** Bo'lim tagidagi "Xato yoki taklif". NAMUNA: joyi va ko'rinishi kelishilmoqda, hali saqlanmaydi. */
export function ItemFeedback() {
  const t = useTranslations('feedback');

  const [status, setStatus] = useState<'closed' | 'open' | 'sent'>('closed');

  const [kind, setKind] = useState<(typeof KINDS)[number]>();

  const [note, setNote] = useState('');

  const handleClose = () => {
    setStatus('closed');
    setKind(undefined);
    setNote('');
  };

  if (status === 'closed') {
    return (
      <Button
        size="small"
        color="inherit"
        onClick={() => setStatus('open')}
        startIcon={<Iconify icon="solar:chat-round-dots-bold" />}
        sx={{ alignSelf: 'center', color: 'text.secondary', fontWeight: 'fontWeightMedium' }}
      >
        {t('open')}
      </Button>
    );
  }

  if (status === 'sent') {
    return (
      <Alert severity="info" onClose={handleClose}>
        {t('preview')}
      </Alert>
    );
  }

  return (
    <Stack spacing={1.5} sx={{ p: 2, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
      <Typography variant="subtitle2">{t('title')}</Typography>

      <Box role="group" aria-label={t('title')} sx={{ gap: 1, display: 'flex', flexWrap: 'wrap' }}>
        {KINDS.map((value) => (
          <Chip
            key={value}
            label={t(value)}
            aria-pressed={value === kind}
            color={value === kind ? 'primary' : 'default'}
            variant={value === kind ? 'filled' : 'outlined'}
            onClick={() => setKind(value)}
          />
        ))}
      </Box>

      <TextField
        multiline
        minRows={2}
        value={note}
        label={t('note')}
        onChange={(event) => setNote(event.target.value)}
        inputProps={{ maxLength: 1000 }}
      />

      <Stack direction="row" spacing={1}>
        <Button fullWidth variant="contained" disabled={!kind} onClick={() => setStatus('sent')}>
          {t('send')}
        </Button>
        <Button fullWidth color="inherit" onClick={handleClose}>
          {t('cancel')}
        </Button>
      </Stack>
    </Stack>
  );
}
