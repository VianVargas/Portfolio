import Footer from "@/components/layout/Footer";
import Nav from "@/components/layout/Nav";
import Button from "@/components/ui/Button";
import { getSite } from "@/lib/content";

export default async function Home() {
  const site = await getSite();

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
        {/* Placeholder hero and section anchors until the static page is built. */}
        <section className="min-h-[90vh] bg-royal px-5 pt-32 pb-16 text-paper wide:min-h-225 wide:px-16 wide:pt-46">
          <h1 className="display text-name">
            {site.name.split(" ").map((word) => (
              <span key={word} className="block">
                {word}{" "}
              </span>
            ))}
          </h1>
          <p className="mt-10 text-2xl leading-tight font-semibold">
            {site.role}
            <br />
            {site.location}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#contact">Get in touch</Button>
            <Button href={site.resume} download variant="ink">
              Download résumé
            </Button>
          </div>
        </section>
        {site.nav.map((link) => (
          <div key={link.href} id={link.href.slice(1)} />
        ))}
      </main>

      <Footer name={site.name} />
    </>
  );
}
