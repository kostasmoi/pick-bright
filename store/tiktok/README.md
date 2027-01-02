# TikTok ad (1080x1920, 16.5 s)

Text, timing and colours are in `ad.html`, the music in `mus.py`, the version with sound effects only in `sfx.py` (use sfx.wav instead of m.wav) (made in code, no outside sounds). The app screens show made-up products.

    python3 mus.py; python3 sfx.py; node ren.cjs el   # or en; frames go to fr-el or fr-en
    ffmpeg -framerate 30 -i fr-el/%04d.jpg -i m.wav -vf "scale=in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -crf 16 -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -shortest -movflags +faststart PickBright-TikTok.mp4
