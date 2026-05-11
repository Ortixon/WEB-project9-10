import { useState, useMemo } from "react";
import TrainCard from "./TrainCard";
import styles from "./TrainList.module.css";

export default function TrainList({ trains }) {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("Всі");

  const types = ["Всі", ...new Set(trains.map((t) => t.type))];

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return trains.filter((t) => {
      const matchSearch =
        !q ||
        t.from.toLowerCase().includes(q) ||
        t.to.toLowerCase().includes(q) ||
        t.number.toLowerCase().includes(q);
      const matchType = filterType === "Всі" || t.type === filterType;
      return matchSearch && matchType;
    });
  }, [trains, search, filterType]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.controls}>
        <div className={styles.searchBox}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            className={styles.searchInput}
            placeholder="Пошук за маршрутом або номером потяга..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className={styles.clearBtn} onClick={() => setSearch("")}>
              ✕
            </button>
          )}
        </div>

        <div className={styles.filters}>
          {types.map((type) => (
            <button
              key={type}
              className={`${styles.filterBtn} ${filterType === type ? styles.active : ""}`}
              onClick={() => setFilterType(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>🚂</span>
          <p>Рейсів не знайдено</p>
          <small>Спробуйте змінити умови пошуку</small>
        </div>
      ) : (
        <div className={styles.grid}>
          {filtered.map((train) => (
            <TrainCard key={train.id} train={train} />
          ))}
        </div>
      )}

      <div className={styles.count}>
        Знайдено рейсів: <strong>{filtered.length}</strong>
      </div>
    </div>
  );
}
