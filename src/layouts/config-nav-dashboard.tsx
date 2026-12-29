import { useMemo } from 'react';
import { useTranslations } from 'next-intl';

import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/config-global';

import { SvgColor } from 'src/components/svg-color';

import { useUser } from 'src/auth/user-context';

// ----------------------------------------------------------------------

const icon = (name: string) => (
  <SvgColor src={`${CONFIG.site.basePath}/assets/icons/navbar/${name}.svg`} />
);

export function useDashboardNav() {
  const t = useTranslations('nav');

  const isAdmin = useUser().role === 'admin';

  return useMemo(
    () => [
      {
        subheader: t('learning'),
        items: [
          { title: t('courses'), path: paths.dashboard.root, icon: icon('ic-course') },
          ...(isAdmin
            ? [
                { title: t('results'), path: paths.dashboard.results, icon: icon('ic-analytics') },
                { title: t('feedback'), path: paths.dashboard.feedback, icon: icon('ic-chat') },
              ]
            : []),
        ],
      },
    ],
    [t, isAdmin]
  );
}
