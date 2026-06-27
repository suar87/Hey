'use client';

import { audioManager, BACKGROUND_MUSIC_SRC } from '@/lib/audio-manager';
import { useLenis } from '@/components/providers/SmoothScrollProvider';

export function Hero() {
  const { lenis } = useLenis();

  const handleStartReading = () => {
    // Start background music
    try {
      audioManager.loadTrack(BACKGROUND_MUSIC_SRC);
      audioManager.play();
    } catch (error) {
      console.error('Failed to start audio playback:', error);
    }

    // Smooth scroll to Letter section
    const letterSection = document.querySelector('#letter-section') as HTMLElement;
    if (letterSection && lenis) {
      lenis.scrollTo(letterSection, {
        offset: 0,
        duration: 1.6,
        easing: (t: number) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
      });
    }
  };

  return (
    <section className="relative">
      {/* Hero Content */}
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex min-h-[85vh] flex-col justify-center py-24 md:py-32">
          {/* Label */}
          <div className="mb-6 md:mb-8">
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              A LETTER
            </span>
          </div>

          {/* Editorial Heading */}
          <h1 className="mb-10 max-w-[900px] text-[clamp(48px,8vw,96px)] font-medium leading-[1.1] tracking-[-0.02em] text-neutral-950 md:mb-12">
            There are some stories that deserve more than a message.
          </h1>

          {/* Supporting Paragraph */}
          <p className="mb-14 max-w-[560px] text-[clamp(16px,2vw,19px)] font-normal leading-[1.6] tracking-[0.01em] text-neutral-600 md:mb-16">
            Some words were never meant to fit inside a single message. This is where they found their place.
          </p>

          {/* CTA */}
          <div>
            <button
              onClick={handleStartReading}
              className="group relative inline-flex items-center gap-3 border border-neutral-950 px-7 py-[15px] text-[13px] font-medium uppercase tracking-[0.1em] text-neutral-950 transition-all duration-300 hover:bg-neutral-950 hover:text-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 md:px-8 md:py-4"
              aria-label="Start reading the letter"
            >
              <span>Start Reading</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path d="M1 8h14M9 2l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
