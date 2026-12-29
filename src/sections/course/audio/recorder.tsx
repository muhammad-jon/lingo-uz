import { useTranslations } from 'next-intl';
import { useId, useRef, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { play, stop } from './player';

// ----------------------------------------------------------------------

const MAX_MS = 60_000;

/** O'quvchi o'z ovozini yozib, namuna bilan solishtiradi. Yozuv faqat shu sahifada turadi, serverga ketmaydi. */
export function Recorder({ sample }: { sample?: string }) {
  const t = useTranslations('recorder');

  const id = useId();

  const recorder = useRef<MediaRecorder | null>(null);

  const mounted = useRef(true);

  const [status, setStatus] = useState<'idle' | 'starting' | 'recording'>('idle');

  const [url, setUrl] = useState<string>();

  const [failed, setFailed] = useState(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (recorder.current?.state === 'recording') recorder.current.stop();
    };
  }, []);

  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url]
  );

  // Namuna ochilganda ovozi eshitiladi: u yozuvga tushib qolmasin
  useEffect(() => {
    if (sample && recorder.current?.state === 'recording') recorder.current.stop();
  }, [sample]);

  const handleStart = async () => {
    stop();
    setFailed(false);
    setStatus('starting');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const release = () => stream.getTracks().forEach((track) => track.stop());

      // Ruxsat so'ralayotganda sahifadan chiqib ketgan bo'lsa, mikrofon yoniq qolmasin
      if (!mounted.current) {
        release();
        return;
      }

      const chunks: Blob[] = [];
      const current = new MediaRecorder(stream);
      const timer = setTimeout(() => current.state === 'recording' && current.stop(), MAX_MS);

      current.ondataavailable = ({ data }) => chunks.push(data);
      current.onstop = () => {
        clearTimeout(timer);
        release();
        if (!mounted.current) return;
        setUrl(URL.createObjectURL(new Blob(chunks, { type: current.mimeType })));
        setStatus('idle');
      };
      current.start();
      recorder.current = current;
      setStatus('recording');
    } catch {
      setFailed(true);
      setStatus('idle');
    }
  };

  return (
    <Box sx={{ mt: 1 }}>
      <Box sx={{ gap: 1, display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
        {status === 'recording' ? (
          <Button
            color="error"
            variant="contained"
            onClick={() => recorder.current?.stop()}
            startIcon={<Iconify icon="solar:stop-circle-bold" />}
          >
            {t('stop')}
          </Button>
        ) : (
          <Button
            variant="outlined"
            disabled={status === 'starting'}
            onClick={handleStart}
            startIcon={<Iconify icon="solar:microphone-bold" />}
          >
            {url ? t('again') : t('start')}
          </Button>
        )}

        {url && status === 'idle' && (
          <>
            <Button variant="soft" onClick={() => play(`${id}-mine`, [url])}>
              {t('mine')}
            </Button>
            {sample && (
              <Button variant="soft" onClick={() => play(`${id}-both`, [sample, url])}>
                {t('compare')}
              </Button>
            )}
            <Link href={url} download="ovozim" variant="body2">
              {t('download')}
            </Link>
          </>
        )}
      </Box>

      {failed && (
        <Typography role="alert" variant="body2" color="error" sx={{ mt: 1 }}>
          {t('error')}
        </Typography>
      )}
    </Box>
  );
}
