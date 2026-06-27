/**
 * Audio Manager
 * Centralized audio playback system with support for play, pause, volume, mute, looping
 */

class AudioManager {
  private audio: HTMLAudioElement | null = null;
  private currentTrack: string | null = null;
  private volume: number = 0.7; // Default volume (0-1)
  private isMuted: boolean = false;
  private isLooping: boolean = true; // Default to loop

  /**
   * Initialize and load an audio track
   * @param src - Path to audio file (e.g., '/audio/background-music.mp3')
   */
  loadTrack(src: string): void {
    if (this.audio) {
      this.audio.pause();
      this.audio = null;
    }

    this.currentTrack = src;
    this.audio = new Audio(src);
    this.audio.volume = this.isMuted ? 0 : this.volume;
    this.audio.loop = this.isLooping;

    // Preload the audio
    this.audio.preload = 'auto';
  }

  /**
   * Play the currently loaded track
   */
  async play(): Promise<void> {
    if (!this.audio) {
      console.warn('No audio track loaded');
      return;
    }

    try {
      await this.audio.play();
    } catch (error) {
      console.error('Failed to play audio:', error);
      throw error;
    }
  }

  /**
   * Pause the currently playing track
   */
  pause(): void {
    if (this.audio) {
      this.audio.pause();
    }
  }

  /**
   * Stop the audio and reset to beginning
   */
  stop(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
  }

  /**
   * Set volume (0-1)
   */
  setVolume(value: number): void {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.audio && !this.isMuted) {
      this.audio.volume = this.volume;
    }
  }

  /**
   * Get current volume (0-1)
   */
  getVolume(): number {
    return this.volume;
  }

  /**
   * Toggle mute
   */
  toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.audio) {
      this.audio.volume = this.isMuted ? 0 : this.volume;
    }
    return this.isMuted;
  }

  /**
   * Set mute state
   */
  setMute(muted: boolean): void {
    this.isMuted = muted;
    if (this.audio) {
      this.audio.volume = this.isMuted ? 0 : this.volume;
    }
  }

  /**
   * Get mute state
   */
  isMutedState(): boolean {
    return this.isMuted;
  }

  /**
   * Set looping
   */
  setLoop(loop: boolean): void {
    this.isLooping = loop;
    if (this.audio) {
      this.audio.loop = loop;
    }
  }

  /**
   * Get loop state
   */
  isLoopEnabled(): boolean {
    return this.isLooping;
  }

  /**
   * Check if audio is currently playing
   */
  isPlaying(): boolean {
    return this.audio ? !this.audio.paused : false;
  }

  /**
   * Get current playback time in seconds
   */
  getCurrentTime(): number {
    return this.audio?.currentTime || 0;
  }

  /**
   * Get total duration in seconds
   */
  getDuration(): number {
    return this.audio?.duration || 0;
  }

  /**
   * Seek to specific time (seconds)
   */
  seekTo(time: number): void {
    if (this.audio) {
      this.audio.currentTime = time;
    }
  }

  /**
   * Replace the current track with a new one
   * Useful for future track updates without modifying components
   */
  replaceTrack(newSrc: string, autoPlay: boolean = false): void {
    const wasPlaying = this.isPlaying();
    this.loadTrack(newSrc);
    
    if (autoPlay || wasPlaying) {
      this.play();
    }
  }

  /**
   * Clean up audio resources
   */
  destroy(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
      this.audio = null;
    }
    this.currentTrack = null;
  }
}

// Singleton instance
export const audioManager = new AudioManager();

export const BACKGROUND_MUSIC_SRC = '/audio/Jhol.mp3';
