import asyncio
import math
import os
import random
import struct
import subprocess
import wave
import edge_tts

SAMPLE_RATE = 48000
DURATION = 24.0
VOICES = ["en-US-GuyNeural", "en-US-AndrewMultilingualNeural", "en-US-BrianNeural"]

VOICE_SEGMENTS = [
    ("v1", 100, "+12%", "Still wasting hours on tasks that software could handle?"),
    (
        "v2",
        3100,
        "+14%",
        "Manual work slows your team down, wastes time, and makes scaling harder.",
    ),
    (
        "v3",
        7150,
        "+12%",
        "What if your business could automate repetitive workflows and focus on what really matters?",
    ),
    (
        "v4",
        14100,
        "+10%",
        "At Axtreva, we build intelligent digital solutions that help businesses move forward.",
    ),
    ("v5", 19150, "+10%", "Ready to work smarter? DM us the word AUTOMATE."),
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


def generate_sfx_wav(sfx_path: str):
    """Generate original synthesized cinematic SFX track (bass hits, whooshes, UI pops, chimes)."""
    total_samples = int(DURATION * SAMPLE_RATE)
    buf = [0.0] * total_samples
    rng = random.Random(202602)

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

    # Opening bass hit (0.00s)
    add_tone(0.0, 0.75, 95.0, 36.0, 0.55, "tanh")
    add_tone(0.0, 0.08, 1200.0, 300.0, 0.14, "sine")

    # Scene transition whooshes
    add_whoosh(2.85, 0.45, 0.25)
    add_whoosh(6.85, 0.55, 0.28)
    add_whoosh(13.85, 0.55, 0.28)
    add_whoosh(18.85, 0.50, 0.22)

    # 5 tactile UI pops in Scene 2 (problem cards)
    for t_pop in [3.2, 3.85, 4.5, 5.15, 5.8]:
        add_tone(t_pop, 0.09, 640.0, 280.0, 0.16, "sine")

    # Digital node chimes in Scene 3 (solution dashboard)
    for idx_c, t_chime in enumerate([7.5, 8.6, 9.7, 10.8, 11.9]):
        freq = 523.25 * (1.122 ** idx_c)  # clean ascending pentatonic feel
        add_tone(t_chime, 0.35, freq, freq, 0.11, "sine")

    # Scene 4 Brand Reveal bass impact + warm harmonic chord (14.05s)
    add_tone(14.05, 0.9, 88.0, 34.0, 0.48, "tanh")
    add_tone(14.10, 1.4, 261.63, 261.63, 0.10, "sine")
    add_tone(14.12, 1.4, 329.63, 329.63, 0.09, "sine")
    add_tone(14.14, 1.4, 392.00, 392.00, 0.09, "sine")

    # Scene 5 CTA resolving two-note chime (19.10s)
    add_tone(19.10, 0.5, 523.25, 523.25, 0.11, "sine")
    add_tone(19.28, 0.7, 659.25, 659.25, 0.12, "sine")

    with wave.open(sfx_path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        pcm = bytearray()
        for sample in buf:
            clamped = max(-0.98, min(0.98, sample))
            pcm.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(bytes(pcm))
    print(f"Generated original SFX track: {sfx_path}")


def main():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    audio_dir = os.path.join(base_dir, "audio")
    os.makedirs(audio_dir, exist_ok=True)

    ffmpeg_bin = os.path.join(base_dir, "node_modules", "ffmpeg-static", "ffmpeg.exe")
    if not os.path.exists(ffmpeg_bin):
        ffmpeg_bin = "ffmpeg"

    asyncio.run(synth_all(audio_dir))
    sfx_wav = os.path.join(audio_dir, "sfx.wav")
    generate_sfx_wav(sfx_wav)

    # Mix all 5 voiceover segments + SFX track with clean foreground voiceover
    inputs = []
    filters = []
    voice_labels = []
    for idx, (name, delay_ms, _, _) in enumerate(VOICE_SEGMENTS):
        inputs.extend(["-i", os.path.join(audio_dir, f"{name}.mp3")])
        filters.append(f"[{idx}:a]adelay={delay_ms}|{delay_ms},apad=whole_dur=24[v{idx}]")
        voice_labels.append(f"[v{idx}]")

    sfx_idx = len(VOICE_SEGMENTS)
    inputs.extend(["-i", sfx_wav])

    filter_complex = (
        ";".join(filters)
        + f";{''.join(voice_labels)}amix=inputs={len(VOICE_SEGMENTS)}:duration=longest:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=11[vo]"
        + f";[{sfx_idx}:a]volume=0.38[sfx]"
        + ";[vo][sfx]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95,apad=whole_dur=24[out]"
    )

    master_mp3 = os.path.join(audio_dir, "master-mix.mp3")
    subprocess.run(
        [
            ffmpeg_bin,
            "-y",
            *inputs,
            "-filter_complex",
            filter_complex,
            "-map",
            "[out]",
            "-t",
            "24",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "192k",
            master_mp3,
        ],
        check=True,
    )
    print(f"Created mastered audio mix (Voiceover + SFX): {master_mp3}")


if __name__ == "__main__":
    main()
