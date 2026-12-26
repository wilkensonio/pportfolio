import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { Resume } from "@/types/resume";
import { loadContent } from "@/lib/content";
import styles from "./resume.module.css";

export const metadata: Metadata = { title: "Resume" };
export const revalidate = 300;

/** Renders **bold** segments from the YAML text. */
function RichText({ text }: { text: string }) {
  return text
    .split("**")
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className={styles.bullets}>
      {items.map((b) => (
        <li key={b}>
          <RichText text={b} />
        </li>
      ))}
    </ul>
  );
}

export default async function ResumePage() {
  const r = await loadContent<Resume>("resume.yml");
  const { contact } = r;

  const chips = [
    contact.email && { label: contact.email, href: `mailto:${contact.email}` },
    contact.phone && { label: contact.phone, href: `tel:${contact.phone.replace(/[^\d+]/g, "")}` },
    contact.github && { label: contact.github, href: `https://${contact.github}` },
    contact.linkedin && { label: contact.linkedin, href: `https://${contact.linkedin}` },
  ].filter((c): c is { label: string; href: string } => Boolean(c));

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <h1 className={styles.name}>{r.name}</h1>
        {contact.location && <p className={styles.location}>{contact.location}</p>}
        <div className={styles.chips}>
          {chips.map((c) => (
            <a key={c.href} href={c.href} className={styles.chip}>{c.label}</a>
          ))}
        </div>
      </header>

      <div className={styles.grid}>
        <div className={styles.main}>
          <Section title="Work Experience">
            <div className={styles.timeline}>
              {r.experience.map((x) => (
                <article key={x.role} className={styles.timelineItem}>
                  <div className={styles.row}>
                    <h3 className={styles.itemTitle}>{x.role}</h3>
                    {x.date && <span className={styles.meta}>{x.date}</span>}
                  </div>
                  <p className={styles.meta}>
                    {[x.organization, x.company, x.location].filter(Boolean).join(" · ")}
                  </p>
                  <Bullets items={x.bullets} />
                </article>
              ))}
            </div>
          </Section>

          <Section title="Projects">
            <div className={styles.timeline}>
              {r.projects.map((p) => (
                <article key={p.name} className={styles.timelineItem}>
                  <div className={styles.row}>
                    <h3 className={styles.itemTitle}>{p.name}</h3>
                    {p.links && (
                      <span className={styles.links}>
                        {p.links.map((l) => (
                          <a key={l.href + l.label} href={l.href} target="_blank" rel="noopener">
                            {l.label} ↗
                          </a>
                        ))}
                      </span>
                    )}
                  </div>
                  {p.type && <p className={styles.meta}>{p.type}</p>}
                  <Bullets items={p.bullets} />
                </article>
              ))}
            </div>
          </Section>
        </div>

        <aside className={styles.side}>
          <Section title="Education">
            {r.education.map((e) => (
              <div key={e.school} className={styles.card}>
                <h3 className={styles.itemTitle}>{e.school}</h3>
                <p className={styles.meta}>{e.degree}</p>
                <p className={styles.meta}>
                  {[e.location, e.date].filter(Boolean).join(" · ")}
                </p>
                {e.coursework && (
                  <div className={styles.pills}>
                    {e.coursework.map((c) => (
                      <span key={c} className={styles.pill}>{c}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </Section>

          <Section title="Skills">
            <div className={styles.pills}>
              {r.skills.map((s) => (
                <span key={s} className={styles.pill}>{s}</span>
              ))}
            </div>
          </Section>

          <Section title="Leadership & Activities">
            {r.leadership.map((l) => (
              <div key={l.name} className={styles.card}>
                <h3 className={styles.itemTitle}>{l.name}</h3>
                <Bullets items={l.bullets} />
              </div>
            ))}
          </Section>
        </aside>
      </div>
    </div>
  );
}
