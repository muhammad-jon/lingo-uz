import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { setReminder } from 'src/server/actions/reminder';
import { formatHour, REMINDER_HOURS } from 'src/server/reminders/schedule';

import { useUser } from 'src/auth/user-context';

// ----------------------------------------------------------------------

const OFF = 'off';

export function ReminderCard() {
  const t = useTranslations('reminder');

  const { telegramId, reminderHour } = useUser();

  const [hour, setHour] = useState(reminderHour);

  const [failed, setFailed] = useState(false);

  const [botUrl, setBotUrl] = useState<string>();

  const [pending, startTransition] = useTransition();

  if (telegramId === null) return null;

  const handleChange = (value: string) => {
    const next = value === OFF ? null : Number(value);

    setHour(next);
    setFailed(false);
    setBotUrl(undefined);

    startTransition(async () => {
      try {
        const result = await setReminder(next);
        if (result.botUrl) {
          setHour(hour);
          setBotUrl(result.botUrl);
        }
      } catch {
        setHour(hour);
        setFailed(true);
      }
    });
  };

  return (
    <Card sx={{ p: 3, mb: 4 }}>
      <Box sx={{ gap: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <Typography variant="subtitle1">{t('title')}</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {t('hint')}
          </Typography>
        </div>

        <TextField
          select
          size="small"
          disabled={pending}
          value={hour ?? OFF}
          onChange={(event) => handleChange(event.target.value)}
          SelectProps={{ SelectDisplayProps: { 'aria-label': t('title') } }}
          sx={{ width: 112, flexShrink: 0 }}
        >
          <MenuItem value={OFF}>{t('off')}</MenuItem>
          {REMINDER_HOURS.map((option) => (
            <MenuItem key={option} value={option}>
              {formatHour(option)}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {botUrl && (
        <Alert severity="warning" sx={{ mt: 2 }}>
          {t('startBot')}{' '}
          <Link href={botUrl} target="_blank" rel="noopener noreferrer">
            {t('openBot')}
          </Link>
        </Alert>
      )}

      {failed && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {t('error')}
        </Alert>
      )}
    </Card>
  );
}
