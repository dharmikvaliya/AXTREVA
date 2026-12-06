import asyncio
import math
import os
import random
import struct
import subprocess
import wave
import edge_tts

SAMPLE_RATE = 48000
DURATION = 25.0
VOICES = ["en-US-GuyNeural", "en-US-AndrewMultilingualNeural", "en-US-BrianNeural"]

VOICE_SEGMENTS = [
    ("v1", 100, "+14%", "Got a business idea? What if you could turn it into your own software product?"),
    (
        "v2",
        3350,
        "+16%",
        "Instead of relying on disconnected tools, imagine building one platform designed around your business.",
    ),
    (
        "v3",
        7400,
        "+14%",
        "From dashboards and user management to automation, analytics and integrations, the right product can transform how your business operates.",
    ),
    (
        "v4",
        15200,
        "+10%",
        "Axtreva turns ambitious ideas into intelligent digital products.",
    ),
    ("v5", 20150, "+8%", "Have a product idea? Let's build it."),
]


async def synth_segment(name: str, rate: str, text: str, out_path: str):
    last_err = None
    for voice in VOICES:
        for attempt in range(3):
            try:
                communicate = edge_tts.Communicate(text, voice, rate=rate)
                await communicate.save(out_path)
                print(f"Synthesized {name}.mp3 ({voice})")
                return
            except Exception as exc:
                last_err = exc
                await asyncio.sleep(0.6 * (attempt + 1))
    raise RuntimeError(f"Failed to synthesize {name}: {last_err}")


async def synth_all(audio_dir: str):
    for name, _, rate, text in VOICE_SEGMENTS:
        await synth_segment(name, rate, text, os.path.join(audio_dir, f"{name}.mp3"))


def generate_music_and_sfx_wav(wav_path: str):
    """Generate original minimal ambient electronic music bed + cinematic SFX."""
    total_samples = int(DURATION * SAMPLE_RATE)
    buf = [0.0] * total_samples
    rng = random.Random(202603)

    # 1. Warm minimal ambient chord bed (Cadd9 -> Gsus4 -> Am7 -> Fmaj7)
    chords = [
        (0.0, 6.5, [130.81, 196.00, 293.66, 329.63]),
        (6.5, 13.0, [98.00, 196.00, 261.63, 293.66]),
        (13.0, 19.5, [110.00, 164.81, 261.63, 329.63]),
        (19.5, 25.0, [87.31, 174.61, 261.63, 329.63]),
    ]
    for start_s, end_s, freqs in chords:
        s_i = int(start_s * SAMPLE_RATE)
        e_i = min(total_samples, int(end_s * SAMPLE_RATE))
        n = e_i - s_i
        for i in range(n):
            u = i / n
            env = math.sin(min(1.0, u * 6) * math.pi * 0.5) * math.sin(min(1.0, (1 - u) * 6) * math.pi * 0.5)
            t = (s_i + i) / SAMPLE_RATE
            val = sum(math.sin(2 * math.pi * f * t) for f in freqs) / len(freqs)
            # Subtle 120 BPM pulse
            pulse = 0.78 + 0.22 * math.sin(2 * math.pi * 2.0 * t)
            buf[s_i + i] += val * env * pulse * 0.14

    def add_tone(start_s, dur_s, f0, f1, amp, wave_type="sine"):
        start_i = int(start_s * SAMPLE_RATE)
        n = int(dur_s * SAMPLE_RATE)
        phase = 0.0
        for i in range(n):
            idx = start_i + i
            if idx >= total_samples:
                break
            u = i / n
            env = math.sin(min(1.0, u * 12) * math.pi * 0.5) * math.exp(-4.5 * u)
            freq = f0 + (f1 - f0) * (1 - math.exp(-5.0 * u))
            phase += 2 * math.pi * freq / SAMPLE_RATE
            val = math.sin(phase) if wave_type == "sine" else math.tanh(2.0 * math.sin(phase))
            buf[idx] += val * env * amp

    def add_whoosh(start_s, dur_s, amp):
        start_i = int(start_s * SAMPLE_RATE)
        n = int(dur_s * SAMPLE_RATE)
        lp = 0.0
        for i in range(n):
            idx = start_i + i
            if idx >= total_samples:
                break
            u = i / n
            env = math.sin(u * math.pi) ** 1.6
            noise = rng.uniform(-1.0, 1.0)
            alpha = 0.03 + 0.18 * math.sin(u * math.pi)
            lp = lp + alpha * (noise - lp)
            buf[idx] += lp * env * amp

    # Opening cinematic hit
    add_tone(0.0, 0.75, 92.0, 35.0, 0.50, "tanh")
    # Scene transition whooshes
    for tw in [2.85, 6.85, 14.85, 19.85]:
        add_whoosh(tw, 0.50, 0.24)
    # UI assembly clicks in Scene 3
    for tc in [7.4, 8.3, 9.2, 10.1, 11.0, 11.9, 12.8]:
        add_tone(tc, 0.10, 720.0, 340.0, 0.13, "sine")
    # Scene 4 Brand reveal bass impact
    add_tone(15.05, 0.9, 86.0, 34.0, 0.45, "tanh")
    # Scene 5 CTA resolving chime
    add_tone(20.15, 0.5, 523.25, 523.25, 0.10, "sine")
    add_tone(20.32, 0.8, 659.25, 659.25, 0.11, "sine")

    with wave.open(wav_path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        pcm = bytearray()
        for sample in buf:
            clamped = max(-0.98, min(0.98, sample))
            pcm.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(bytes(pcm))
    print(f"Generated ambient music + SFX: {wav_path}")


def main():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    audio_dir = os.path.join(base_dir, "audio")
    os.makedirs(audio_dir, exist_ok=True)

    ffmpeg_bin = os.path.join(base_dir, "node_modules", "ffmpeg-static", "ffmpeg.exe")
    if not os.path.exists(ffmpeg_bin):
        ffmpeg_bin = "ffmpeg"

    asyncio.run(synth_all(audio_dir))
    music_sfx_wav = os.path.join(audio_dir, "music-sfx.wav")
    generate_music_and_sfx_wav(music_sfx_wav)

    # Save isolated voiceover.mp3 + mastered mix
    inputs = []
    filters = []
    voice_labels = []
    for idx, (name, delay_ms, _, _) in enumerate(VOICE_SEGMENTS):
        inputs.extend(["-i", os.path.join(audio_dir, f"{name}.mp3")])
        filters.append(f"[{idx}:a]adelay={delay_ms}|{delay_ms},apad=whole_dur=25[v{idx}]")
        voice_labels.append(f"[v{idx}]")

    vo_mp3 = os.path.join(audio_dir, "voiceover.mp3")
    subprocess.run(
        [
            ffmpeg_bin,
            "-y",
            *inputs,
            "-filter_complex",
            ";".join(filters)
            + f";{''.join(voice_labels)}amix=inputs={len(VOICE_SEGMENTS)}:duration=longest:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=11,apad=whole_dur=25[vo]",
            "-map",
            "[vo]",
            "-t",
            "25",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "192k",
            vo_mp3,
        ],
        check=True,
    )

    master_mp3 = os.path.join(audio_dir, "master-mix.mp3")
    subprocess.run(
        [
            ffmpeg_bin,
            "-y",
            "-i",
            vo_mp3,
            "-i",
            music_sfx_wav,
            "-filter_complex",
            "[1:a]volume=0.40[bg];[0:a][bg]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95,apad=whole_dur=25[out]",
            "-map",
            "[out]",
            "-t",
            "25",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "192k",
            master_mp3,
        ],
        check=True,
    )
    print(f"Created isolated voiceover ({vo_mp3}) and master mix ({master_mp3})")


if __name__ == "__main__":
    main()
