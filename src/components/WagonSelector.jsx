import { useBooking } from "../context/BookingContext";
import styles from "./WagonSelector.module.css";

const typeIcons = {
  "Люкс": "🛏️",
  "Купе": "🚪",
  "Плацкарт": "🛋️",
};

export default function WagonSelector({ wagons }) {
  const { selectedWagon, setSelectedWagon, clearSelection } = useBooking();

  const handleSelect = (wagon) => {
    clearSelection();
    setSelectedWagon(wagon);
  };

  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>Оберіть вагон</h3>
      <div className={styles.list}>
        {wagons.map((wagon) => {
          const free = wagon.seats.filter((s) => !s.isBooked).length;
          const isActive = selectedWagon?.id === wagon.id;
          return (
            <button
              key={wagon.id}
              className={`${styles.wagonBtn} ${isActive ? styles.active : ""}`}
              onClick={() => handleSelect(wagon)}
            >
              <span className={styles.icon}>{typeIcons[wagon.type] || "🚃"}</span>
              <span className={styles.wagonNum}>Вагон {wagon.number}</span>
              <span className={styles.wagonType}>{wagon.type}</span>
              <span className={styles.free}>{free} місць</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
