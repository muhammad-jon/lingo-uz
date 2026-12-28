import { useId } from 'react';
import { useTranslations } from 'next-intl';

import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { play, stop, usePlayer } from './player';

// ----------------------------------------------------------------------

const PLAY_ICON = 'solar:volume-loud-bold';
const STOP_ICON = 'solar:stop-circle-bold';
const ERROR_ICON = 'solar:danger-triangle-bold';

export function AudioButton({ src, label }: { src: string; label: string }) {
  const t = useTranslations('audio');

  const id = useId();

  const { owner, failedOwner } = usePlayer();

  const playing = owner === id;

  const failed = failedOwner === id;

  return (
    <IconButton
      color={failed ? 'error' : 'primary'}
      title={failed ? t('error') : undefined}
      aria-label={playing ? t('stop') : t('play', { text: label })}
      onClick={() => (playing ? stop() : play(id, [src]))}
      sx={{ width: 44, height: 44, flexShrink: 0 }}
    >
      <Iconify icon={(playing && STOP_ICON) || (failed && ERROR_ICON) || PLAY_ICON} />
    </IconButton>
  );
}

// ----------------------------------------------------------------------

type PlayAllProps = {
  id: string;
  sources: string[];
  label?: string;
};

export function PlayAllButton({ id, sources, label }: PlayAllProps) {
  const t = useTranslations('audio');

  const { owner, failedOwner } = usePlayer();

  const playing = owner === id;

  return (
    <>
      <Button
        variant="contained"
        startIcon={<Iconify icon={playing ? STOP_ICON : PLAY_ICON} />}
        onClick={() => (playing ? stop() : play(id, sources))}
      >
        {playing ? t('stop') : label ?? t('playAll')}
      </Button>
      {failedOwner === id && (
        <Typography role="alert" variant="body2" color="error">
          {t('error')}
        </Typography>
      )}
    </>
  );
}
