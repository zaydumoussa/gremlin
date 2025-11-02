# Page Gremlins Chrome Extension

A Chrome extension that spawns animated gremlins on any website. They wander around autonomously, causing mischief by stealing images, scrambling text, clicking buttons, and battling each other.

## Features

- **Animated Gremlins**: Starts with 6 gremlins that reproduce up to 12
- **Image Mischief**: Steals images, swaps them with themed content, or spins them
- **Text Chaos**: Scrambles text or changes fonts randomly
- **Link & Button Interaction**: Grabs links and occasionally clicks buttons
- **Gremlin Battles**: Gremlins fight when they get close, with explosions and effects
- **Visual Effects**: Trails, confetti, screen shake
- **Procedural Sound Effects**: Generated in real-time using Web Audio API

## Installation

1. Navigate to `chrome://extensions/`
2. Enable "Developer mode" in the top right
3. Click "Load unpacked" and select this extension folder

## Usage

1. Visit any website
2. Click the extension icon in your toolbar
3. Toggle the switch to unleash the gremlins
4. Toggle off to recall them (restores scroll position)

## How It Works

The extension uses vanilla JavaScript with a state machine for gremlin behavior:
- **Idle**: Waiting and bobbing
- **Wandering**: Moving randomly
- **Targeting**: Approaching a victim element
- **Mischief**: Performing chaos actions

Gremlins are rendered using dynamically generated SVG. Animation runs on `requestAnimationFrame` for smooth performance. New gremlins spawn every 15 seconds (max 12 total).

## Customization

Key parameters in `content/content_script.js`:
- `this.speed = 1.5` - Movement speed
- `reproductionInterval = 15000` - Time between gremlin births (ms)
- `maxGremlins = 12` - Maximum gremlin count
- `GREMLIN_VARIANTS` - Color variations
- `gainNode.gain.value = 0.15` - Sound volume

## Known Limitations

- Doesn't work on `chrome://` pages (browser security restriction)
- Audio requires user interaction before playing (browser policy)
- Button clicking can be unpredictable on some sites

## Troubleshooting

**No gremlins appearing?**
- Check browser console for errors
- Ensure you're on an `http://` or `https://` site
- Try refreshing the page

**No sound?**
- Click anywhere on the page first
- Check system volume

**Performance issues?**
- Reduce `maxGremlins` value in the code
- Recall gremlins when not in use

---

*README written with GitHub Copilot and refined by me. It helped me to also debug and refine some part of my code in content_script.js*
