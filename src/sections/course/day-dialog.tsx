import type { Dialog } from 'src/server/content/format';
import type { KeyedQuestion } from 'src/server/answers/questions';

import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import { Iconify } from 'src/components/iconify';

import { DayQuiz } from './day-quiz';
import { SpeakerFace } from './picture';
import { usePlayer } from './audio/player';
import { ItemMarkdown } from './item-markdown';
import { DialogRole, getSpeakers } from './dialog-role';
import { AudioButton, PlayAllButton } from './audio/audio-button';

// ----------------------------------------------------------------------

type Stage = 'listen' | 'text' | 'translation';

type Props = { data: Dialog; dayId: string; questions: KeyedQuestion[] };

export function DayDialog({ data, dayId, questions }: Props) {
  const t = useTranslations('dialog');

  const id = useId();

  const { owner, index: playingIndex } = usePlayer();

  const [stage, setStage] = useState<Stage>('listen');

  // Hikoya davomi javobni aytib qo'ymasin: tanlov tekshirilgandan keyin ochiladi
  const [afterOpen, setAfterOpen] = useState(!data.choice);

  const [role, setRole] = useState(false);

  if (role) return <DialogRole data={data} onClose={() => setRole(false)} />;

  return (
    <Box sx={{ mt: 2 }}>
      <ToggleButtonGroup
        exclusive
        fullWidth
        size="small"
        value={stage}
        onChange={(_, value: Stage | null) => value && setStage(value)}
      >
        <ToggleButton value="listen">{t('listen')}</ToggleButton>
        <ToggleButton value="text">{t('text')}</ToggleButton>
        <ToggleButton value="translation">{t('translation')}</ToggleButton>
      </ToggleButtonGroup>

      {data.scenes.map((scene, sceneIndex) => {
        const sceneId = `${id}-${sceneIndex}`;
        const voiced = scene.lines.filter((line) => line.audio);
        const current = owner === sceneId ? voiced[playingIndex] : null;

        return (
          <Stack key={sceneIndex} spacing={1} sx={{ mt: 3 }}>
            {scene.title && <Typography variant="subtitle2">{scene.title}</Typography>}

            {!!voiced.length && (
              <Stack direction="row" alignItems="center" spacing={2}>
                <PlayAllButton id={sceneId} sources={voiced.map((line) => line.audio!)} />
              </Stack>
            )}

            {scene.lines.map((line, index) => (
              <Box
                key={index}
                sx={{
                  px: 1.5,
                  py: 0.75,
                  gap: 1,
                  display: 'flex',
                  borderRadius: 1.5,
                  alignItems: 'center',
                  bgcolor: line === current ? 'action.selected' : 'background.neutral',
                }}
              >
                <SpeakerFace speaker={line.speaker} image={line.image} />

                <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {line.speaker}
                  </Typography>
                  {stage === 'listen' ? (
                    <Typography aria-hidden sx={{ color: 'text.disabled' }}>
                      • • •
                    </Typography>
                  ) : (
                    <Typography lang="ru">{line.ru}</Typography>
                  )}
                  {stage === 'translation' && (
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {line.uz}
                    </Typography>
                  )}
                </Box>

                {line.audio && (
                  <AudioButton
                    src={line.audio}
                    label={stage === 'listen' ? `${line.speaker}, ${index + 1}` : line.ru}
                  />
                )}
              </Box>
            ))}
          </Stack>
        );
      })}

      {getSpeakers(data).length > 1 && (
        <Button
          fullWidth
          variant="outlined"
          startIcon={<Iconify icon="solar:microphone-bold" />}
          onClick={() => setRole(true)}
          sx={{ mt: 3 }}
        >
          {t('role')}
        </Button>
      )}

      {data.choice && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle1">{t('choice')}</Typography>
          <DayQuiz dayId={dayId} questions={questions} onCheck={() => setAfterOpen(true)} />
        </Box>
      )}

      {afterOpen && data.after && <ItemMarkdown>{data.after}</ItemMarkdown>}
    </Box>
  );
}
