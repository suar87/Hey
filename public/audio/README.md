# Audio Files

## Background Music Setup

### Current Status
The audio playback architecture is fully implemented and ready to use. A placeholder file currently exists at:
- `placeholder-background-music.mp3` (REPLACE THIS FILE)

### To Add Your Background Music

1. **Replace the placeholder file** with your actual audio file:
   - Supported formats: `.mp3`, `.wav`, `.ogg`, `.m4a`
   - Recommended: `.mp3` for best browser compatibility
   - Keep the filename as `placeholder-background-music.mp3` OR
   - Update the path in `/lib/audio-manager.ts` (line 171)

2. **Update the audio source** (if using a different filename):
   ```typescript
   // In /lib/audio-manager.ts
   export const BACKGROUND_MUSIC_SRC = '/audio/your-music-file.mp3';
   ```

### Audio Manager Features

The audio system (`/lib/audio-manager.ts`) provides:

- **Play/Pause**: Start and stop playback
- **Volume Control**: Set volume level (0-1)
- **Mute/Unmute**: Toggle audio muting
- **Looping**: Enable/disable continuous playback (enabled by default)
- **Track Replacement**: Swap audio files without component changes
- **Playback Info**: Check play state, current time, duration

### Usage Example

```typescript
import { audioManager } from '@/lib/audio-manager';

// Play
await audioManager.play();

// Pause
audioManager.pause();

// Set volume to 50%
audioManager.setVolume(0.5);

// Mute
audioManager.setMute(true);

// Check if playing
const isPlaying = audioManager.isPlaying();

// Replace track
audioManager.replaceTrack('/audio/new-track.mp3', true);
```

### Current Integration

The Hero component's "Start Reading" button:
1. Scrolls smoothly to the Letter section
2. Automatically starts background music playback

### Browser Autoplay Policy

Modern browsers may block autoplay until user interaction. The current implementation:
- ✅ Triggers on button click (user interaction)
- ✅ Handles errors gracefully
- ✅ No console spam if audio fails to load

### File Requirements

- **File size**: Recommended under 10MB for web delivery
- **Format**: MP3 (128-320 kbps recommended)
- **Length**: Any duration (looping enabled by default)
- **Location**: Must be in `/public/audio/` directory
