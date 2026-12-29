import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import CommandBlock from "@site/src/components/CommandBlock";
import HomepageFeatures from "@site/src/components/HomepageFeatures";
import HomepageWorkflows from "@site/src/components/HomepageWorkflows";
import Heading from "@theme/Heading";
import Layout from "@theme/Layout";
import clsx from "clsx";
import type { ReactNode } from "react";

import styles from "./index.module.css";

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={styles.heroBanner}>
      <div className={clsx("container", styles.heroContent)}>
        <Heading as="h1" className={styles.heroTitle}>
          {siteConfig.title}
        </Heading>
        <p className={styles.heroTagline}>{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className={clsx("button button--lg", styles.getStarted)}
            to="/tutorial/start"
          >
            Get Started
          </Link>
          <CommandBlock command="npm create presenter" />
        </div>
      </div>
      <div aria-hidden="true" className={styles.heroSlides} />
    </header>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description="A presentation tool for programmatically building animated slides."
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <HomepageWorkflows />
      </main>
    </Layout>
  );
}
