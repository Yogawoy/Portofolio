import { profile } from "@/data/profile";

export function TechStackMarquee() {
  const items = profile.marqueeStack;

  return (
    <section
      aria-label="Teknologi inti"
      className="mx-auto w-full max-w-[1200px] px-6 py-8 md:px-10"
    >
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max items-center gap-10 py-1 animate-[marquee_28s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-8 motion-reduce:gap-y-3 motion-reduce:animate-none">
          {[...items, ...items].map((tech, index) => (
            <span
              key={`${tech}-${index}`}
              aria-hidden={index >= items.length}
              className="whitespace-nowrap text-[14px] font-medium tracking-[0.01em] text-accent-hover transition-colors duration-200 hover:text-accent"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
