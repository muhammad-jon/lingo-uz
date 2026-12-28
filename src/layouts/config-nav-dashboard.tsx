import { useMemo } from 'react';
import { useTranslations } from 'next-intl';

import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/config-global';

import { SvgColor } from 'src/components/svg-color';

// ----------------------------------------------------------------------

const icon = (name: string) => (
  <SvgColor src={`${CONFIG.site.basePath}/assets/icons/navbar/${name}.svg`} />
);

export function useDashboardNav() {
  const t = useTranslations('nav');

  return useMemo(
    () => [
      {
        subheader: t('learning'),
        items: [{ title: t('courses'), path: paths.dashboard.root, icon: icon('ic-course') }],
      },
    ],
    [t]
  );
}
