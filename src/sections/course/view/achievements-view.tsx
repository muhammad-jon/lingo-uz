'use client';

import type { Badge } from 'src/server/achievements';
import type { Collection } from 'src/server/words/queries';

import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';

import { Picture } from '../picture';
import { play } from '../audio/player';

// ----------------------------------------------------------------------

type Props = {
  courseSlug: string;
  courseTitle: string;
  badges: Badge[];
  collection: Collection;
};

const GRID = {
  p: 0,
  m: 0,
  gap: 2,
  display: 'grid',
  listStyle: 'none',
  gridTemplateColumns: 'repeat(auto-fill, minmax(88px, 1fr))',
};

export function AchievementsView({ courseSlug, courseTitle, badges, collection }: Props) {
  const t = useTranslations('achievements');

  const pictures = collection.flatMap((week) => week.pictures);

  return (
    <DashboardContent maxWidth="sm">
      <Link
        component={RouterLink}
        href={paths.dashboard.course(courseSlug)}
        variant="body2"
        sx={{ mb: 2 }}
      >
        ← {courseTitle}
      </Link>

      <Typography variant="h4">{t('title')}</Typography>

      <Heading
        title={t('badges')}
        count={badges.filter(({ earned }) => earned).length}
        total={badges.length}
        hint={t('badgesHint')}
      />

      <Box component="ul" sx={GRID}>
        {badges.map(({ number, image, done, total, earned }) => (
          <Stack key={number} component="li" alignItems="center">
            <Box
              sx={{ display: 'flex', ...(!earned && { filter: 'grayscale(1)', opacity: 0.45 }) }}
            >
              <Picture src={image} size={88} />
            </Box>
            <Typography variant="subtitle2" sx={{ mt: 1 }}>
              {t('week', { number })}
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: earned ? 'success.main' : 'text.secondary' }}
            >
              {earned ? t('earned') : t('days', { done, total })}
            </Typography>
          </Stack>
        ))}
      </Box>

      {pictures.length > 0 && (
        <Heading
          title={t('pictures')}
          count={pictures.filter(({ color }) => color === 1).length}
          total={pictures.length}
          hint={t('picturesHint')}
        />
      )}

      <Stack spacing={3}>
        {collection.map((week) => (
          <section key={week.id}>
            <Typography variant="subtitle2" component="h3" sx={{ mb: 1.5 }}>
              {week.title}
            </Typography>

            <Box component="ul" sx={GRID}>
              {week.pictures.map((picture) => (
                <li key={picture.key}>
                  <PictureTile picture={picture} />
                </li>
              ))}
            </Box>
          </section>
        ))}
      </Stack>
    </DashboardContent>
  );
}

// ----------------------------------------------------------------------

type HeadingProps = { title: string; count: number; total: number; hint: string };

function Heading({ title, count, total, hint }: HeadingProps) {
  return (
    <Box sx={{ mt: 4, mb: 2 }}>
      <Stack direction="row" justifyContent="space-between">
        <Typography variant="h6" component="h2">
          {title}
        </Typography>
        <Typography variant="h6" component="p">
          {count} / {total}
        </Typography>
      </Stack>
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        {hint}
      </Typography>
    </Box>
  );
}

// ----------------------------------------------------------------------

function PictureTile({ picture }: { picture: Collection[number]['pictures'][number] }) {
  const t = useTranslations('achievements');

  const { key, ru, uz, image, audio, color } = picture;

  if (color === null) {
    return (
      <Box
        role="img"
        aria-label={t('locked')}
        sx={{
          width: 88,
          height: 88,
          mx: 'auto',
          display: 'flex',
          borderRadius: '18px',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'text.disabled',
          bgcolor: 'action.hover',
        }}
      >
        <Iconify icon="solar:lock-bold" width={24} />
      </Box>
    );
  }

  return (
    <ButtonBase
      disabled={!audio}
      onClick={() => audio && play(`picture-${key}`, [audio])}
      sx={{ width: 1, borderRadius: '18px', flexDirection: 'column', justifyContent: 'flex-start' }}
    >
      <Box sx={{ display: 'flex', filter: `grayscale(${1 - color})`, opacity: 0.6 + color * 0.4 }}>
        <Picture src={image} size={88} />
      </Box>
      <Typography lang="ru" variant="subtitle2" component="span" sx={{ mt: 1 }}>
        {ru}
      </Typography>
      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
        {uz}
      </Typography>
    </ButtonBase>
  );
}
