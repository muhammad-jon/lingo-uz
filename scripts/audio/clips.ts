import '../../content/russian';
import { getClips } from '../../content/russian/voice';

// ----------------------------------------------------------------------

/** Kursda ishlatilgan ovozlar ro'yxati, generate.py uchun */
process.stdout.write(JSON.stringify(getClips()));
