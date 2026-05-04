import { useEffect, useState } from "react";
import type { BootstrapResponse, PullOutcome, PullResponse } from "@pocketrealm/shared";
import { fetchBootstrap, performPull, resetPlayer } from "./lib/api";

export function App() {
  const [bootstrap, setBootstrap] = useState<BootstrapResponse | null>(null);
  const [lastPull, setLastPull] = useState<PullOutcome[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [pulling, setPulling] = useState(false);

  useEffect(() => {
    void load();
  }, []);

  async function load() {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchBootstrap();
      setBootstrap(data);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Failed to load game.");
    } finally {
      setLoading(false);
    }
  }

  async function handlePull(count: 1 | 10) {
    setPulling(true);
    setError(null);

    try {
      const result: PullResponse = await performPull(count);
      if (!bootstrap) {
        return;
      }

      setBootstrap({ ...bootstrap, player: result.player });
      setLastPull(result.results);
    } catch (pullError) {
      setError(pullError instanceof Error ? pullError.message : "Pull failed.");
    } finally {
      setPulling(false);
    }
  }

  async function handleReset() {
    setError(null);

    try {
      const response = await resetPlayer();
      if (!bootstrap) {
        return;
      }

      setBootstrap({ ...bootstrap, player: response.player });
      setLastPull([]);
    } catch (resetError) {
      setError(resetError instanceof Error ? resetError.message : "Reset failed.");
    }
  }

  if (loading) {
    return <main className="shell"><section className="panel">Loading Pocketrealm...</section></main>;
  }

  if (!bootstrap) {
    return <main className="shell"><section className="panel">Bootstrap data unavailable.</section></main>;
  }

  const { player, characters, gacha } = bootstrap;

  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Pocketrealm</p>
        <h1>Backend-first gacha RPG scaffold</h1>
        <p className="lede">
          Currency, pity, and roster state live on the API. This UI is a thin client over shared contracts.
        </p>
      </section>

      <section className="panel stats">
        <article>
          <span>Currency</span>
          <strong>{player.currency}</strong>
        </article>
        <article>
          <span>Stamina</span>
          <strong>{player.stamina}</strong>
        </article>
        <article>
          <span>Pity</span>
          <strong>{player.pityCounter} / {gacha.rarePityThreshold}</strong>
        </article>
        <article>
          <span>Roster</span>
          <strong>{player.roster.length}</strong>
        </article>
      </section>

      <section className="grid">
        <section className="panel">
          <div className="section-head">
            <h2>Banner</h2>
            <button className="ghost" onClick={() => void handleReset()}>Reset Account</button>
          </div>
          <p className="muted">Rates: Common {gacha.rates.Common * 100}%, Rare {gacha.rates.Rare * 100}%, Epic {gacha.rates.Epic * 100}%, Legendary {gacha.rates.Legendary * 100}%</p>
          <div className="actions">
            <button disabled={pulling} onClick={() => void handlePull(1)}>
              Pull 1 · {gacha.singlePullCost}
            </button>
            <button disabled={pulling} onClick={() => void handlePull(10)}>
              Pull 10 · {gacha.tenPullCost}
            </button>
          </div>
          {error ? <p className="error">{error}</p> : null}
        </section>

        <section className="panel">
          <h2>Latest Pull</h2>
          <div className="results">
            {lastPull.length === 0 ? <p className="muted">No pulls yet.</p> : null}
            {lastPull.map((entry) => (
              <article className={`card rarity-${entry.definition.rarity.toLowerCase()}`} key={entry.instance.instanceId}>
                <div className="card-top">
                  <span className="emoji">{entry.definition.emoji}</span>
                  <div>
                    <h3>{entry.definition.name}</h3>
                    <p>{entry.definition.rarity} {entry.definition.classType}</p>
                  </div>
                </div>
                <p>{entry.definition.activeSkill.name}</p>
                {entry.triggeredPity ? <span className="tag">Pity</span> : null}
              </article>
            ))}
          </div>
        </section>
      </section>

      <section className="panel">
        <div className="section-head">
          <h2>Character Catalog</h2>
          <span className="muted">{characters.length} units defined in shared content</span>
        </div>
        <div className="catalog">
          {characters.map((character) => (
            <article className="catalog-item" key={character.id}>
              <span className="emoji">{character.emoji}</span>
              <div>
                <h3>{character.name}</h3>
                <p>{character.rarity} {character.classType}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
