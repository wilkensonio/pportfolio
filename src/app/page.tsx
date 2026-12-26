import { Container } from "@/components/Container";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { loadContent } from "@/lib/content";
import type { Project } from "@/types/project";
import type { Site } from "@/types/site";

export const revalidate = 300;

export default async function Home() {
  const [site, { projects }] = await Promise.all([
    loadContent<Site>("site.yml"),
    loadContent<{ projects: Project[] }>("projects.yml"),
  ]);

  return (
    <Container>
      <Header name={site.name} links={site.links} />
      <Hero tagline={site.tagline} />
      <main>
        <Projects projects={projects.map((p) => ({ ...p, liveUrl: p.liveUrl ?? undefined }))} />
      </main>
    </Container>
  );
}
