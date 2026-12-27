import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import { DRAWINGS } from "@/components/scenes";
import ScenePlayer from "@/components/scenes/ScenePlayer";
import { cn } from "@/lib/utils";
import type { BlockTone, Project } from "@/types/content";

const TONES: Record<BlockTone, string> = {
  royal: "bg-royal text-paper",
  ink: "bg-ink text-paper",
  sky: "bg-sky text-ink",
  mist: "bg-mist text-ink",
  paper: "bg-paper text-ink",
  navy: "bg-navy text-paper",
};

/** Lets joined names such as EcoGrade break between their words. */
function Title({ children }: { children: string }) {
  return children.split(/(?<=[a-z])(?=[A-Z])/).map((part, index) => (
    <Fragment key={part}>
      {index > 0 && <wbr />}
      {part}
    </Fragment>
  ));
}

function Copy({ project }: { project: Project }) {
  return (
    <>
      <p className="max-w-125 text-lead text-pretty">{project.summary}</p>
      <p className="mt-3 text-[1.0625rem] opacity-85">{project.detail}</p>
    </>
  );
}

interface BlockProps {
  project: Project;
  /** The drawing or image. Without one, the block is just text on colour. */
  visual: ReactNode;
}

interface FullBlockProps extends BlockProps {
  side: "left" | "right";
  columns?: string;
}

function FullBlock({ project, visual, side, columns }: FullBlockProps) {
  return (
    <article
      className={cn(
        "wide:col-span-2 wide:grid wide:items-end",
        TONES[project.tone],
        visual &&
          (side === "right"
            ? "wide:grid-cols-[1fr_59.72%]"
            : "wide:grid-cols-[59.72%_1fr]"),
        visual && columns,
      )}
    >
      <div
        className={cn(
          "px-gutter pt-14 pb-10 wide:pt-16 wide:pb-16",
          visual && "wide:pr-10",
          visual && side === "left" && "wide:order-last wide:pl-14",
        )}
      >
        <h3 className="display mb-3.5 text-project-full">
          <Title>{project.title}</Title>
        </h3>
        <Copy project={project} />
      </div>
      {visual}
    </article>
  );
}

function HalfBlock({
  project,
  visual,
  side,
}: BlockProps & { side: "top" | "bottom" }) {
  const isLeft = project.layout === "left";
  return (
    <article
      className={cn(
        "flex flex-col",
        TONES[project.tone],
        isLeft ? "wide:col-start-1" : "wide:col-start-2",
      )}
    >
      <div
        className={cn(
          "px-gutter pt-14 pb-10 wide:pr-12",
          !isLeft && "wide:pl-12",
          side === "top" && "wide:order-last wide:pb-16",
        )}
      >
        <h3 className="display mb-3.5 text-project">
          <Title>{project.title}</Title>
        </h3>
        <Copy project={project} />
      </div>
      {visual && (
        <div className={cn(side === "bottom" && "mt-auto")}>{visual}</div>
      )}
    </article>
  );
}

function SceneBlock({ project, visual }: BlockProps) {
  return (
    <article className="relative bg-dusk text-paper wide:col-span-2 wide:bg-ink">
      {/* On wide screens the text sits on top of the drawing. */}
      <div className="px-gutter pt-14 pb-10 wide:pointer-events-none wide:absolute wide:inset-0 wide:z-10 wide:flex wide:flex-col wide:justify-between wide:pb-[8.3vw]">
        <h3 className="display mb-3.5 max-w-[9em] text-project-scene">
          <Title>{project.title}</Title>
        </h3>
        <div className="wide:max-w-[min(32vw,28.75rem)]">
          <Copy project={project} />
        </div>
      </div>
      {visual}
    </article>
  );
}

/** On small screens a scene is cropped around its subject. */
function CroppedScene({ title, children }: { title: string; children: ReactNode }) {
  return (
    <ScenePlayer
      title={title}
      className="h-100 overflow-hidden sm:h-130 wide:h-auto"
    >
      <div className="absolute left-1/2 aspect-[1440/700] h-full -translate-x-[66%] sm:-translate-x-[57%] wide:static wide:h-auto wide:translate-x-0">
        {children}
      </div>
    </ScenePlayer>
  );
}

function getVisual({ id, title, image, layout }: Project) {
  const entry = DRAWINGS[id];
  if (entry) {
    const { Drawing, frame, side, columns } = entry;
    return {
      side,
      columns,
      visual: (
        <div className={frame}>
          {layout === "scene" ? (
            <CroppedScene title={title}>
              <Drawing />
            </CroppedScene>
          ) : (
            <ScenePlayer title={title}>
              <Drawing />
            </ScenePlayer>
          )}
        </div>
      ),
    };
  }
  if (image) {
    return {
      visual: (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={`(min-width: 56.25rem) ${layout === "full" ? 60 : 53}vw, 100vw`}
          className="h-auto w-full"
        />
      ),
    };
  }
  return { visual: null };
}

function ProjectBlock({ project }: { project: Project }) {
  const { visual, side, columns } = getVisual(project);

  if (project.layout === "left" || project.layout === "right") {
    return (
      <HalfBlock
        project={project}
        visual={visual}
        side={side === "bottom" ? "bottom" : "top"}
      />
    );
  }
  if (project.layout === "scene" && DRAWINGS[project.id]) {
    return <SceneBlock project={project} visual={visual} />;
  }
  return (
    <FullBlock
      project={project}
      visual={visual}
      side={side === "left" ? "left" : "right"}
      columns={columns}
    />
  );
}

interface Props {
  projects: Project[];
}

export default function Projects({ projects }: Props) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-ink wide:grid wide:grid-cols-[760fr_680fr]"
    >
      <h2 id="projects-heading" className="sr-only">
        Projects
      </h2>
      {projects.map((project) => (
        <ProjectBlock key={project.id} project={project} />
      ))}
    </section>
  );
}
