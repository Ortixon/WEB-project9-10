import TrainList from "../components/TrainList";
import { trains } from "../data/trains";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.logoLine}>🇺🇦 Укрзалізниця</div>
          <h1 className={styles.heading}>Знайдіть свій рейс</h1>
          <p className={styles.sub}>
            Зручне бронювання квитків по всій Україні
          </p>
        </div>
      </div>
      <div className={styles.content}>
        <TrainList trains={trains} />
      </div>
    </div>
  );
}
