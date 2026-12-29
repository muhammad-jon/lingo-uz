import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

const KINDS = ['text', 'audio', 'unclear', 'hard', 'broken', 'idea'] as const;

/** Bo'lim burchagidagi belgi va fikr oynasi. NAMUNA: ko'rinishi kelishilmoqda, hali saqlanmaydi. */
export function ItemFeedback({ title }: { title: string }) {
  const t = useTranslations('feedback');

  const id = useId();

  const [open, setOpen] = useState(false);

  const [sent, setSent] = useState(false);

  const [kind, setKind] = useState<(typeof KINDS)[number]>();

  const [note, setNote] = useState('');

  const handleOpen = () => {
    setSent(false);
    setKind(undefined);
    setNote('');
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  return (
    <>
      <Tooltip title={t('open')}>
        <IconButton aria-label={t('open')} onClick={handleOpen} sx={{ color: 'text.disabled' }}>
          <Iconify icon="solar:chat-round-dots-bold" />
        </IconButton>
      </Tooltip>

      <Dialog fullWidth maxWidth="xs" open={open} onClose={handleClose} aria-labelledby={id}>
        <DialogTitle id={id} sx={{ pb: 1 }}>
          {t('open')}
          <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary' }}>
            {title}
          </Typography>
        </DialogTitle>

        <DialogContent>
          {sent ? (
            <Alert severity="info">{t('preview')}</Alert>
          ) : (
            <>
              <Box
                role="group"
                aria-label={t('title')}
                sx={{ mt: 1, gap: 1, display: 'flex', flexWrap: 'wrap' }}
              >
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
                fullWidth
                multiline
                minRows={3}
                value={note}
                label={t('note')}
                onChange={(event) => setNote(event.target.value)}
                inputProps={{ maxLength: 1000 }}
                sx={{ mt: 2.5 }}
              />
            </>
          )}
        </DialogContent>

        <DialogActions>
          <Button color="inherit" onClick={handleClose}>
            {t(sent ? 'close' : 'cancel')}
          </Button>
          {!sent && (
            <Button variant="contained" disabled={!kind} onClick={() => setSent(true)}>
              {t('send')}
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </>
  );
}
