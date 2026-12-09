"""Generate 1200x630 OpenGraph cards for the site and each guide.

Run from the project root: python3 scripts/generate_og.py
"""
import os
import textwrap

import matplotlib

FONT_DIR = os.path.join(os.path.dirname(matplotlib.__file__), "mpl-data", "fonts", "ttf")
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

W, H = 1200, 630
BG = (14, 17, 22)
INK = (238, 241, 245)
MUTED = (150, 160, 173)
ACCENT = (87, 211, 193)
LINE = (42, 50, 61)
PAPER = (251, 250, 247)

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "og")


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(os.path.join(FONT_DIR, name), size)


def wrap(draw, text, fnt, max_width):
    words = text.split()
    lines, current = [], ""
    for w in words:
        trial = (current + " " + w).strip()
        if draw.textlength(trial, font=fnt) <= max_width:
            current = trial
        else:
            if current:
                lines.append(current)
            current = w
    if current:
        lines.append(current)
    return lines


def card(filename: str, kicker: str, title: str, footer: str) -> None:
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)

    # subtle grid
    for x in range(0, W, 60):
        d.line([(x, 0), (x, H)], fill=(20, 24, 30), width=1)
    for y in range(0, H, 60):
        d.line([(0, y), (W, y)], fill=(20, 24, 30), width=1)

    # accent glow block
    d.rectangle([0, 0, 8, H], fill=ACCENT)
    d.rounded_rectangle([70, 70, 310, 116], radius=23, outline=(45, 62, 66), width=2)
    d.text((92, 84), "FLOWSTACK GUIDE", font=font("DejaVuSansMono-Bold.ttf", 17), fill=ACCENT)

    d.text((70, 168), kicker.upper(), font=font("DejaVuSansMono.ttf", 19), fill=MUTED)

    size = 62
    fnt = font("DejaVuSerif.ttf", size)
    lines = wrap(d, title, fnt, W - 150)
    while len(lines) > 4 and size > 44:
        size -= 5
        fnt = font("DejaVuSerif.ttf", size)
        lines = wrap(d, title, fnt, W - 150)

    y = 226
    for line in lines:
        d.text((70, y), line, font=fnt, fill=INK)
        y += size + 14

    d.line([(70, H - 110), (W - 70, H - 110)], fill=LINE, width=1)
    d.text((70, H - 84), footer, font=font("DejaVuSansMono.ttf", 18), fill=MUTED)
    d.text((W - 230, H - 84), "Pricing checked", font=font("DejaVuSansMono.ttf", 15), fill=MUTED)
    d.text((W - 230, H - 62), "December 9, 2026", font=font("DejaVuSansMono-Bold.ttf", 16), fill=ACCENT)

    os.makedirs(OUT, exist_ok=True)
    img.save(os.path.join(OUT, filename), optimize=True)
    print("wrote", os.path.join(OUT, filename))


CARDS = [
    (
        "home.png",
        "Independent B2B SaaS comparisons",
        "Tool decisions, settled in one read.",
        "7 tools · 5 guides · list prices, plan by plan",
    ),
    (
        "make-vs-zapier.png",
        "Automation · Make vs Zapier",
        "Make vs Zapier in 2026: which one actually costs less?",
        "Credits vs tasks · 5,000-run cost math · AI agents",
    ),
    (
        "elevenlabs-review-pricing.png",
        "AI audio · ElevenLabs",
        "ElevenLabs review: what each plan really buys you",
        "Free to Business · credit costs · four workloads",
    ),
    (
        "meetgeek-vs-fireflies.png",
        "Meetings · MeetGeek vs Fireflies.ai",
        "MeetGeek vs Fireflies.ai: which AI notetaker fits?",
        "Free tiers · bot-free capture · post-call automation",
    ),
    (
        "reclaim-ai-review.png",
        "Calendar · Reclaim.ai",
        "Reclaim.ai review: an AI calendar that defends focus time",
        "Free Lite plan · $10 and $15 seats · team limits",
    ),
    (
        "remote-team-time-tracking.png",
        "Remote work · Time Doctor",
        "Remote team time tracking: Time Doctor and the stack around it",
        "$12 per user · privacy and consent · 25-person stack",
    ),
]

if __name__ == "__main__":
    for args in CARDS:
        card(*args)
