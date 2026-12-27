import type { Certification, TechGroup } from "@/types/content";

interface Props {
  certifications: Certification[];
  techStack: TechGroup[];
}

const heading = "display mb-7 text-subsection wide:mb-10";
const rule = "border-t border-navy/25";

export default function Credentials({ certifications, techStack }: Props) {
  return (
    <div className="grid gap-16 bg-paper px-gutter py-18 wide:grid-cols-2 wide:gap-[min(6.67vw,6rem)] wide:py-30">
      <section id="certifications" aria-labelledby="certifications-heading">
        <h2 id="certifications-heading" className={heading}>
          Certifications
        </h2>
        <ul>
          {certifications.map((item) => (
            <li key={item.id} className={rule}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener"
                className="group block py-4"
              >
                <span className="block text-xl/normal font-bold decoration-2 underline-offset-[5px] group-hover:underline">
                  {item.title}
                </span>
                <span className="flex justify-between gap-6 text-ink/75">
                  <span>{item.issuer}</span>
                  <span className="shrink-0">{item.date}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tech-stack-heading">
        <h2 id="tech-stack-heading" className={heading}>
          Tech stack
        </h2>
        <dl className="text-xl/normal">
          {techStack.map((group) => (
            <div
              key={group.id}
              className={`${rule} grid gap-x-6 py-4 sm:grid-cols-[9.375rem_1fr] wide:grid-cols-[7.5rem_1fr] xl:grid-cols-[9.375rem_1fr]`}
            >
              <dt className="font-bold">{group.name}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
