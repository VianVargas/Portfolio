import type { Experience as ExperienceEntry } from "@/types/content";

interface Props {
  entries: ExperienceEntry[];
}

export default function Experience({ entries }: Props) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-royal px-gutter pt-18 pb-14 text-paper wide:pt-30 wide:pb-24"
    >
      <h2
        id="experience-heading"
        className="display mb-10 text-section wide:mb-16"
      >
        Experience
      </h2>
      {entries.map((entry) => (
        <article
          key={entry.id}
          className="grid gap-5 border-t-2 border-paper/20 py-9 wide:grid-cols-[480fr_760fr] wide:gap-18 wide:py-11"
        >
          <div>
            <h3 className="text-[1.625rem] leading-[1.15] font-bold tracking-[-0.02em] wide:text-[2rem]">
              {entry.title}
            </h3>
            <p className="mt-3 text-lead font-semibold">{entry.organization}</p>
            <p>{entry.period}</p>
          </div>
          <div className="space-y-3 wide:text-xl/normal">
            {entry.points.map((point) => (
              <p key={point}>{point}</p>
            ))}
            {entry.skills && (
              <p className="text-[1.0625rem] opacity-85">{entry.skills}</p>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
