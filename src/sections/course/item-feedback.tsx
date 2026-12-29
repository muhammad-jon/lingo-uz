import type { ItemFeedback as Feedback } from 'src/server/feedback/actions';

import { useTranslations } from 'next-intl';
import { useId, useState, useTransition } from 'react';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import CircularProgress from '@mui/material/CircularProgress';

import { sendFeedback, getItemFeedback } from 'src/server/feedback/actions';
import { MAX_NOTE_LENGTH, FEEDBACK_STATUSES } from 'src/server/feedback/status';

import { Iconify } from 'src/components/iconify';

import { STATUS_ICONS } from '../feedback/feedback-status';

// ----------------------------------------------------------------------

type Props = { dayId: string; item: string; title: string };

/** Bo'lim burchagidagi belgi: oynada qoldirilgan izohlar va yangi izoh formasi */
export function ItemFeedback({ dayId, item: itemKey, title }: Props) {
  const t = useTranslations('feedback');

  const id = useId();

  const [open, setOpen] = useState(false);

  // null: hali yuklanmagan
  const [items, setItems] = useState<Feedback[] | null>(null);

  const [note, setNote] = useState('');

  const [error, setError] = useState<'error' | 'limit' | null>(null);

  const [pending, startTransition] = useTransition();

  const handleClose = () => setOpen(false);

  // Izohlar faqat so'ralganda yuklanadi: dars sahifasi sekinlashmasin
  const handleOpen = () => {
    setOpen(true);
    setError(null);
    startTransition(async () => {
      try {
        setItems(await getItemFeedback(dayId, itemKey));
      } catch {
        setError('error');
      }
    });
  };

  const handleSend = () => {
    setError(null);
    startTransition(async () => {
      try {
        const sent = await sendFeedback(dayId, itemKey, note);
        if (!sent) {
          setError('limit');
          return;
        }
        setItems((prev) => [sent, ...(prev ?? [])]);
        setNote('');
      } catch {
        setError('error');
      }
    });
  };

  return (
    <>
      <Tooltip title={t('open')}>
        <IconButton aria-label={t('open')} onClick={handleOpen} sx={{ color: 'text.disabled' }}>
          <Iconify icon="solar:chat-round-dots-bold" />
        </IconButton>
      </Tooltip>

      <Dialog fullWidth maxWidth="xs" open={open} onClose={handleClose} aria-labelledby={id}>
        <DialogTitle id={id} sx={{ pb: 1.5, pr: 7 }}>
          {t('open')}
          <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary' }}>
            {title}
          </Typography>
          {/* Belgilar ma'nosi: telefonda ustiga borib bo'lmaydi, shuning uchun doim ko'rinadi */}
          <Box sx={{ mt: 1.5, columnGap: 1.5, rowGap: 0.5, display: 'flex', flexWrap: 'wrap' }}>
            {FEEDBACK_STATUSES.map((status) => (
              <Box key={status} sx={{ gap: 0.5, display: 'flex', alignItems: 'center' }}>
                <Iconify
                  width={14}
                  icon={STATUS_ICONS[status].icon}
                  sx={{ color: STATUS_ICONS[status].color }}
                />
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {t(status)}
                </Typography>
              </Box>
            ))}
          </Box>
        </DialogTitle>
        <IconButton
          aria-label={t('close')}
          onClick={handleClose}
          sx={{ top: 16, right: 12, position: 'absolute' }}
        >
          <Iconify icon="mingcute:close-line" />
        </IconButton>

        {/* Faqat ro'yxat aylanadi, forma doim ko'rinib turadi */}
        <DialogContent dividers sx={{ py: 0, minHeight: 96 }}>
          {!items && pending && (
            <Box sx={{ py: 3, display: 'flex', justifyContent: 'center' }}>
              <CircularProgress size={24} aria-label={t('list')} />
            </Box>
          )}
          {items?.length === 0 && (
            <Typography variant="body2" sx={{ py: 3, color: 'text.secondary' }}>
              {t('empty')}
            </Typography>
          )}
          <Box component="ul" aria-label={t('list')} sx={{ p: 0, m: 0, listStyle: 'none' }}>
            {items?.map((item) => (
              <Box
                key={item.id}
                component="li"
                sx={{
                  gap: 1,
                  py: 1.5,
                  display: 'flex',
                  alignItems: 'flex-start',
                  '&:not(:last-of-type)': { borderBottom: 1, borderColor: 'divider' },
                }}
              >
                <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                  <Typography
                    variant="body2"
                    sx={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}
                  >
                    {item.note}
                  </Typography>
                  {item.mine && (
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {t('mine')}
                    </Typography>
                  )}
                </Box>
                <Box
                  role="img"
                  aria-label={t(item.status)}
                  sx={{ p: 0.5, display: 'flex', color: STATUS_ICONS[item.status].color }}
                >
                  <Iconify icon={STATUS_ICONS[item.status].icon} />
                </Box>
              </Box>
            ))}
          </Box>
        </DialogContent>

        <Stack spacing={2} sx={{ p: 3, pt: 2, flexShrink: 0 }}>
          {error && <Alert severity="error">{t(error)}</Alert>}
          <TextField
            fullWidth
            multiline
            minRows={2}
            maxRows={4}
            value={note}
            label={t('note')}
            onChange={(event) => setNote(event.target.value)}
            inputProps={{ maxLength: MAX_NOTE_LENGTH }}
          />
          <Button
            fullWidth
            variant="contained"
            disabled={pending || !note.trim()}
            onClick={handleSend}
          >
            {t('send')}
          </Button>
          <Typography variant="caption" sx={{ color: 'text.secondary', textAlign: 'center' }}>
            {t('public')}
          </Typography>
        </Stack>
      </Dialog>
    </>
  );
}
