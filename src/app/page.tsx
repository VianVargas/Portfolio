import Footer from "@/components/layout/Footer";
import Nav from "@/components/layout/Nav";
import Contact from "@/components/sections/Contact";
import Credentials from "@/components/sections/Credentials";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import Projects from "@/components/sections/Projects";
import {
  getCertifications,
  getExperience,
  getProjects,
  getSite,
  getTechStack,
} from "@/lib/content";

export default async function Home() {
  const [site, projects, experience, certifications, techStack] =
    await Promise.all([
      getSite(),
      getProjects(),
      getExperience(),
      getCertifications(),
      getTechStack(),
    ]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-30 bg-sky font-bold text-ink focus:not-sr-only focus:absolute focus:top-5 focus:left-5 focus:px-6 focus:py-3"
      >
        Skip to content
      </a>

      <header>
        <Nav links={site.nav} github={site.github} linkedin={site.linkedin} />
      </header>

      <main
        id="main"
        tabIndex={-1}
        className="focus-visible:shadow-none focus-visible:outline-none"
      >
        <Hero site={site} />
        <Intro text={site.intro} />
        <Projects projects={projects} />
        <Experience entries={experience} />
        <Credentials certifications={certifications} techStack={techStack} />
        <Contact
          line={site.contactLine}
          email={site.email}
          github={site.github}
          linkedin={site.linkedin}
        />
      </main>

      <Footer name={site.name} />
    </>
  );
}
