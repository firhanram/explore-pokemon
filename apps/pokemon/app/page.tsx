import { Button } from "@repo/ui/button";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Pokémon</h1>
        <p>Browse and explore Pokémon.</p>
        <ol>
          <li>
            Get started by editing <code>apps/pokemon/app/page.tsx</code>
          </li>
          <li>Save and see your changes instantly.</li>
        </ol>
        <Button appName="pokemon" className={styles.secondary}>
          Open alert
        </Button>
      </main>
    </div>
  );
}
