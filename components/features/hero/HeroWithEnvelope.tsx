import { Envelope } from "@/components/shared/Envelope";

export function HeroWithEnvelope() {
  return (
    <section className="relative">
      {/* Hero Content */}
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex min-h-[85vh] flex-col justify-center py-20">
          {/* Label */}
          <div className="mb-8">
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              Label
            </span>
          </div>

          {/* Editorial Heading */}
          <h1 className="mb-12 max-w-[900px] text-[56px] font-medium leading-[1.1] tracking-[-0.02em] text-neutral-950 md:text-[72px] lg:text-[96px]">
            Editorial Heading Placeholder
          </h1>

          {/* Supporting Paragraph */}
          <p className="mb-16 max-w-[560px] text-[17px] font-normal leading-[1.6] tracking-[0.01em] text-neutral-600 md:text-[19px]">
            Supporting paragraph with clear hierarchy and optimal line length
            for readability. Premium typography with generous whitespace.
          </p>

          {/* CTA */}
          <div>
            <button className="group relative inline-flex items-center gap-3 border border-neutral-950 px-8 py-4 text-[13px] font-medium uppercase tracking-[0.1em] text-neutral-950 transition-all duration-300 hover:bg-neutral-950 hover:text-neutral-50">
              <span>Call to Action</span>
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
              >
                <path d="M1 8h14M9 2l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Premium Envelope */}
      <div className="absolute bottom-20 right-8 hidden lg:block">
        <Envelope>
          <div className="rounded bg-[#f8f6f3] p-8 shadow-lg">
            <p className="text-[13px] leading-relaxed tracking-[0.01em] text-neutral-600">
              Content revealed after opening
            </p>
          </div>
        </Envelope>
      </div>
    </section>
  );
}
