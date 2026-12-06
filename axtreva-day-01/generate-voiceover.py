import asyncio
import os
import subprocess
import edge_tts

VOICE = "en-US-AndrewMultilingualNeural"

SEGMENTS = [
    ("s1", 50, "+6%", "Your next big idea shouldn't stay an idea."),
    ("s2", 3100, "+10%", "Turning ideas into digital products."),
    (
        "s3",
        6050,
        "+14%",
        "SaaS, AI agents, automation, software engineering, and cybersecurity.",
    ),
    ("s4", 11050, "+16%", "Axtreva Technologies. Build. Automate. Secure. Evolve."),
    (
        "s5",
        15600,
        "+10%",
        "Let's build what's next. DM 'BUILD' to start a conversation.",
    ),
]


async def synth_all(audio_dir: str):
    for name, _, rate, text in SEGMENTS:
        out_path = os.path.join(audio_dir, f"{name}.mp3")
        communicate = edge_tts.Communicate(text, VOICE, rate=rate)
        await communicate.save(out_path)
        print(f"Synthesized {name}.mp3")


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

    mp4_path = os.path.join(base_dir, "output", "axtreva-day-01-brand-launch.mp4")
    if os.path.exists(mp4_path):
        tmp_mp4 = os.path.join(base_dir, "output", "axtreva-day-01-brand-launch.tmp.mp4")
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
        print(f"Muxed non-overlapping voiceover into {mp4_path}")


if __name__ == "__main__":
    main()
