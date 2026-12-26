import type { SiteLink } from "@/types/site";
import styles from "./Header.module.css";

type HeaderProps = {
  name: string;
  links: SiteLink[];
};

function HeaderLink({ label, href }: SiteLink) {
  if (!href) {
    return <span className={styles.item}>{label}</span>;
  }

  const opensInNewTab = !href.startsWith("mailto:");

  return (
    <a
      className={styles.item}
      href={href}
      {...(opensInNewTab && { target: "_blank", rel: "noopener" })}
    >
      {label}
    </a>
  );
}

export function Header({ name, links }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.name}>{name}</div>
      <nav className={styles.links} aria-label="Contact">
        {links.map((link) => (
          <HeaderLink key={link.label} {...link} />
        ))}
      </nav>
    </header>
  );
}
