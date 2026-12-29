import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';

import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

type Props = {
  src: string;
  size: number;
  /** Bo'sh: rasm yonidagi yozuvni takrorlaydi, ekran o'quvchi aytmasin */
  alt?: string;
};

export function Picture({ src, size, alt = '' }: Props) {
  return (
    <Box
      component="img"
      alt={alt}
      src={`${CONFIG.site.basePath}${src}`}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      sx={{ flexShrink: 0, borderRadius: `${size * 0.2}px` }}
    />
  );
}

/** Dialogdagi qahramon: rasmi bo'lmasa, ismining bosh harfi */
export function SpeakerFace({ speaker, image }: { speaker: string; image?: string }) {
  return (
    <Avatar
      alt=""
      aria-hidden
      src={image && `${CONFIG.site.basePath}${image}`}
      slotProps={{ img: { loading: 'lazy' } }}
      sx={{ width: 40, height: 40 }}
    >
      {speaker[0]}
    </Avatar>
  );
}
