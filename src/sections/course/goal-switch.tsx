import type { Goal } from 'src/server/current-user';

import { useTranslations } from 'next-intl';

import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

// ----------------------------------------------------------------------

type Props = {
  goal: Goal;
  disabled: boolean;
  onChange: (goal: Goal) => void;
};

/** Undan keyingi topshiriqlar tanlangan maqsadga qarab almashadi. */
export function GoalSwitch({ goal, disabled, onChange }: Props) {
  const t = useTranslations('goal');

  return (
    <Card sx={{ p: { xs: 2.5, md: 3 } }}>
      <Typography variant="h6" component="h2">
        {t('title')}
      </Typography>

      <Typography variant="body2" sx={{ mt: 1, mb: 2, color: 'text.secondary' }}>
        {t('hint')}
      </Typography>

      <ToggleButtonGroup
        exclusive
        fullWidth
        color="primary"
        value={goal}
        disabled={disabled}
        aria-label={t('title')}
        onChange={(_, value: Goal | null) => value && onChange(value)}
      >
        <ToggleButton value="life">{t('life')}</ToggleButton>
        <ToggleButton value="work">{t('work')}</ToggleButton>
      </ToggleButtonGroup>
    </Card>
  );
}
