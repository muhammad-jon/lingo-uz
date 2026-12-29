import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

const KINDS = ['text', 'audio', 'unclear', 'hard', 'broken', 'idea'] as const;

const STATUSES = {
  new: { icon: 'solar:clock-circle-bold', color: 'text.disabled' },
  seen: { icon: 'solar:eye-bold', color: 'info.main' },
  fixed: { icon: 'solar:check-circle-bold', color: 'success.main' },
  declined: { icon: 'solar:close-circle-bold', color: 'error.main' },
};

const STATUS_LIST = ['new', 'seen', 'fixed', 'declined'] as const;

type Feedback = {
  id: number;
  kind: (typeof KINDS)[number];
  note: string;
  status: keyof typeof STATUSES;
  mine?: boolean;
};

// NAMUNA: ko'rinishi kelishilmoqda. Saqlash qo'shilganda bazadan keladi
const SAMPLES: Feedback[] = [
  { id: 1, kind: 'audio', note: "«ра» bo'g'ini past eshitilyapti.", status: 'fixed' },
  { id: 2, kind: 'unclear', note: "Urg'u belgisi nimaligini tushunmadim.", status: 'seen' },
  { id: 3, kind: 'hard', note: '', status: 'declined' },
  { id: 4, kind: 'idea', note: "Ko'proq so'z bo'lsa yaxshi bo'lardi.", status: 'new' },
];

/** Bo'lim burchagidagi belgi: oynada qoldirilgan izohlar va yangi izoh formasi */
export function ItemFeedback({ title }: { title: string }) {
  const t = useTranslations('feedback');

  const id = useId();

  const [open, setOpen] = useState(false);

  const [items, setItems] = useState(SAMPLES);

  const [kind, setKind] = useState<Feedback['kind']>();

  const [note, setNote] = useState('');

  const handleClose = () => setOpen(false);

  const handleSend = () => {
    if (!kind) return;
    setItems([
      { id: items.length + 1, kind, note: note.trim(), status: 'new', mine: true },
      ...items,
    ]);
    setKind(undefined);
    setNote('');
  };

  return (
    <>
      <Tooltip title={t('open')}>
        <IconButton
          aria-label={t('open')}
          onClick={() => setOpen(true)}
          sx={{ color: 'text.disabled' }}
        >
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
            {STATUS_LIST.map((status) => (
              <Box key={status} sx={{ gap: 0.5, display: 'flex', alignItems: 'center' }}>
                <Iconify
                  width={14}
                  icon={STATUSES[status].icon}
                  sx={{ color: STATUSES[status].color }}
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
          {!items.length && (
            <Typography variant="body2" sx={{ py: 3, color: 'text.secondary' }}>
              {t('empty')}
            </Typography>
          )}
          <Box component="ul" aria-label={t('list')} sx={{ p: 0, m: 0, listStyle: 'none' }}>
            {items.map((item) => (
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
                  <Typography variant="subtitle2">
                    {t(item.kind)}
                    {item.mine && (
                      <Typography component="span" variant="caption" color="text.secondary">
                        {` · ${t('mine')}`}
                      </Typography>
                    )}
                  </Typography>
                  {item.note && (
                    <Typography
                      variant="body2"
                      sx={{ mt: 0.25, color: 'text.secondary', overflowWrap: 'anywhere' }}
                    >
                      {item.note}
                    </Typography>
                  )}
                </Box>
                <Box
                  role="img"
                  aria-label={t(item.status)}
                  sx={{ p: 0.5, display: 'flex', color: STATUSES[item.status].color }}
                >
                  <Iconify icon={STATUSES[item.status].icon} />
                </Box>
              </Box>
            ))}
          </Box>
        </DialogContent>

        <Stack spacing={2} sx={{ p: 3, pt: 2, flexShrink: 0 }}>
          <Box
            role="group"
            aria-label={t('title')}
            sx={{ gap: 1, display: 'flex', flexWrap: 'wrap' }}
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
            maxRows={4}
            value={note}
            label={t('note')}
            onChange={(event) => setNote(event.target.value)}
            inputProps={{ maxLength: 1000 }}
          />
          <Button fullWidth variant="contained" disabled={!kind} onClick={handleSend}>
            {t('send')}
          </Button>
          <Typography variant="caption" sx={{ color: 'text.secondary', textAlign: 'center' }}>
            {t('preview')}
          </Typography>
        </Stack>
      </Dialog>
    </>
  );
}
