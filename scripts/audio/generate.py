"""Kursda yozilgan, lekin public/ da yo'q ovoz fayllarini yaratadi (Piper TTS).

Ishga tushirish: npm run content:audio
Bor fayl qayta yozilmaydi: jonli ovoz shu nom bilan qo'yilsa, saqlanib qoladi.
Ovozlar: dmitri - CC0; natasha - CC BY 4.0 (SOVA TTS), muallifi ko'rsatilishi shart.
"""

import json
import re
import subprocess
import sys
import urllib.request
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from piper import PiperVoice, SynthesisConfig

ROOT = Path(__file__).resolve().parents[2]
CACHE = ROOT / ".cache" / "voices"
MODELS = "https://huggingface.co/rhasspy/piper-voices/resolve/main/ru/ru_RU"

# model, cho'ziqlik (katta = sekin), ovoz balandligi (1 = o'zgarmaydi)
VOICES = {
    "narrator": ("natasha", 1.25, 1.0),
    "lena": ("natasha", 1.1, 1.0),
    "olga": ("natasha", 1.15, 0.94),
    "nilufar": ("natasha", 1.15, 1.09),
    "anna": ("natasha", 1.25, 0.87),
    "jasur": ("dmitri", 1.2, 1.06),
    "dima": ("dmitri", 1.15, 0.95),
    "viktor": ("dmitri", 1.2, 0.9),
    "madina": ("natasha", 1.15, 1.04),
    "sveta": ("natasha", 1.3, 0.92),
    "svetafast": ("natasha", 0.8, 0.92),
    "rustam": ("dmitri", 1.2, 0.85),
}

# Sintezator xato o'qiydigan so'zlar
FIXES = {
    "здра́вствуйте": "здра́ствуйте",
    "пожа́луйста": "пожа́луста",
    "хо́стел": "хо́стэл",
    "кафе́": "кафэ́",
    "его́": "ево́",
    "коне́чно": "коне́шно",
    "те́рмос": "тэ́рмос",
    "морко́вь": "[[mʌrkˈofʲ]]",
    "ску́чно": "ску́шно",
    "ме́неджер": "мэ́нэджэр",
    "курье́р": "[[kurʲjˈer]]",
    "до́рого": "[[dˈorʌɡʌ]]",
}


def soften(word: str, voice: PiperVoice) -> str:
    """espeak "ль", "нь" va "рь" ni qattiq beradi (учитель, день, дверь): yumshatib, fonema bilan qaytaradi."""
    # So'z oxiridagi "рь" (дверь, январь) espeak'da buzuq belgi bilan chiqadi
    phonemes = "".join(voice.phonemize(word)[0]).replace("rɪ^", "rʲ")
    for letter, phoneme in (("л", "ɭ"), ("н", "n")):
        soft = [m.group(1) == "ь" for m in re.finditer(f"{letter}(.?)", word.lower())]
        if len(soft) != phonemes.count(phoneme):
            continue
        head, *rest = re.split(f"{phoneme}ʲ?", phonemes)
        already = [m.group().endswith("ʲ") for m in re.finditer(f"{phoneme}ʲ?", phonemes)]
        for is_soft, was_soft, part in zip(soft, already, rest):
            head += phoneme + ("ʲ" if is_soft or was_soft else "") + part
        phonemes = head
    return f"[[{phonemes}]]"


def spoken(text: str, voice: PiperVoice) -> str:
    for word, fix in FIXES.items():
        text = re.sub(rf"(?<!\w){word}(?![\w\u0301])", fix, text, flags=re.IGNORECASE)
    text = re.sub("[«»]", "", text)
    # Urg'uli -о́го / -его́ oxiri "в" bilan o'qiladi (второ́го, никого́); мно́го, стро́го bundan mustasno
    text = re.sub(r"(?<=[а-яё])(?<!мн)(?<!стр)о́го(?!\w)", "о́во", text, flags=re.I)
    text = re.sub(r"(?<=[а-яё])([ое])го́(?!\w)", r"\1во́", text, flags=re.I)
    # Bir harfli в, к, с keyingi so'z bilan birga olinadi, aks holda harf nomi bo'lib o'qiladi ("эс", "вэ")
    text = re.sub(r"((?<![\w\u0301])[вкс] )?[\w\u0301]*[лнр]ь(?![яеёюи])[\w\u0301]*", lambda m: soften(m[0], voice), text, flags=re.I)
    # Tinish belgisiz so'zning oxirgi undoshi yutilib ketadi
    return text if text[-1] in ".!?…" else f"{text}."


def load(model: str) -> PiperVoice:
    CACHE.mkdir(parents=True, exist_ok=True)
    for ext in (".onnx", ".onnx.json"):
        path = CACHE / f"{model}{ext}"
        if not path.exists():
            part = path.with_suffix(".part")
            urllib.request.urlretrieve(f"{MODELS}/{model}/medium/ru_RU-{model}-medium{ext}", part)
            part.rename(path)
    return PiperVoice.load(CACHE / f"{model}.onnx")


def main() -> None:
    clips = json.load(sys.stdin)
    todo = [c for c in clips if not (ROOT / "public" / c["file"].lstrip("/")).exists()]
    models: dict[str, PiperVoice] = {}

    for clip in todo:
        model, length, pitch = VOICES[clip["voice"]]
        voice = models.get(model) or models.setdefault(model, load(model))
        # Balandlik chastota orqali o'zgaradi, shuning uchun tezlik oldindan qoplanadi
        config = SynthesisConfig(length_scale=length * pitch)
        chunks = list(voice.synthesize(spoken(clip["text"], voice), config))
        rate = chunks[0].sample_rate
        gap = np.zeros(int(rate * 0.25), dtype=np.float32)
        parts = [gap[: len(gap) // 2]]
        for chunk in chunks:
            parts += [chunk.audio_float_array, gap]
        audio = np.concatenate(parts)
        audio *= 0.89 / max(np.abs(audio).max(), 1e-6)

        target = ROOT / "public" / clip["file"].lstrip("/")
        target.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            [imageio_ffmpeg.get_ffmpeg_exe(), "-loglevel", "error", "-y",
             "-f", "f32le", "-ar", str(int(rate * pitch)), "-ac", "1", "-i", "-",
             "-ar", "24000", "-b:a", "48k", str(target)],
            input=audio.astype(np.float32).tobytes(), check=True,
        )

    print(f"{len(clips)} ta ovozdan {len(todo)} tasi yaratildi")


main()
