import asyncio
import os
import subprocess
import edge_tts

VOICES = ["en-US-AndrewMultilingualNeural", "en-US-GuyNeural", "en-US-BrianNeural"]

SEGMENTS = [
    (
        "s1",
        50,
        "+16%",
        "Most businesses use five tools. What if one partner built them all?",
    ),
    ("s2", 3650, "+12%", "Technology that moves business forward."),
    (
        "s3",
        6050,
        "+14%",
        "SaaS, AI agents, business automation, custom software, and cybersecurity.",
    ),
    (
        "s4",
        11950,
        "+14%",
        "Axtreva Technologies. One partner. Multiple possibilities.",
    ),
    (
        "s5",
        15650,
        "+14%",
        "Which capability do you need first? DM 'BUILD' to start.",
    ),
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
    for name, _, rate, text in SEGMENTS:
        out_path = os.path.join(audio_dir, f"{name}.mp3")
        await synth_segment(name, rate, text, out_path)


def main():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    audio_dir = os.path.join(base_dir, "audio")
    os.makedirs(audio_dir, exist_ok=True)

    ffmpeg_bin = os.path.join(base_dir, "node_modules", "ffmpeg-static", "ffmpeg.exe")
    if not os.path.exists(ffmpeg_bin):
        ffmpeg_bin = "ffmpeg"

    asyncio.run(synth_all(audio_dir))

    inputs = []
    filters = []
    mix_labels = []
    for idx, (name, delay_ms, _, _) in enumerate(SEGMENTS):
        inputs.extend(["-i", os.path.join(audio_dir, f"{name}.mp3")])
        filters.append(f"[{idx}:a]adelay={delay_ms}|{delay_ms},apad=whole_dur=20[a{idx}]")
        mix_labels.append(f"[a{idx}]")

    filter_complex = (
        ";".join(filters)
        + f";{''.join(mix_labels)}amix=inputs={len(SEGMENTS)}:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[out]"
    )

    voiceover_mp3 = os.path.join(audio_dir, "voiceover.mp3")
    cmd = [
        ffmpeg_bin,
        "-y",
        *inputs,
        "-filter_complex",
        filter_complex,
        "-map",
        "[out]",
        "-t",
        "20",
        "-c:a",
        "libmp3lame",
        "-b:a",
        "192k",
        voiceover_mp3,
    ]
    subprocess.run(cmd, check=True)
    print(f"Created synced 20s voiceover: {voiceover_mp3}")

    mp4_path = os.path.join(base_dir, "output", "axtreva-day-02-capabilities.mp4")
    if os.path.exists(mp4_path):
        tmp_mp4 = os.path.join(base_dir, "output", "axtreva-day-02-capabilities.tmp.mp4")
        mux_cmd = [
            ffmpeg_bin,
            "-y",
            "-i",
            mp4_path,
            "-i",
            voiceover_mp3,
            "-map",
            "0:v:0",
            "-map",
            "1:a:0",
            "-c:v",
            "copy",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-shortest",
            "-movflags",
            "+faststart",
            tmp_mp4,
        ]
        subprocess.run(mux_cmd, check=True)
        os.replace(tmp_mp4, mp4_path)
        print(f"Muxed voiceover into {mp4_path}")


if __name__ == "__main__":
    main()
