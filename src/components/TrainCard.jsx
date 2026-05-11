import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import styles from "./TrainCard.module.css";

const typeColors = {
  "Інтерсіті": "#1a56db",
  "Інтерсіті+": "#0e9f6e",
  "Швидкий": "#ff6b35",
  "Нічний": "#7e3af2",
  "Пасажирський": "#9ca3af",
};

export default function TrainCard({ train }) {
  const navigate = useNavigate();
  const { setSelectedTrain } = useBooking();

  const dep = new Date(train.departureTime);
  const arr = new Date(train.arrivalTime);
  const depTime = dep.toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" });
  const arrTime = arr.toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" });
  const depDate = dep.toLocaleDateString("uk-UA", { day: "numeric", month: "short" });

  const totalSeats = train.wagons.reduce((sum, w) => sum + w.seats.length, 0);
  const freeSeats = train.wagons.reduce(
    (sum, w) => sum + w.seats.filter((s) => !s.isBooked).length,
    0
  );

  const handleBook = () => {
    setSelectedTrain(train);
    navigate(`/booking/${train.id}`);
  };

  const color = typeColors[train.type] || "#6b7280";

  return (
    <div className={styles.card}>
      <div className={styles.stripe} style={{ background: color }} />
      <div className={styles.header}>
        <div className={styles.trainNumber}>{train.number}</div>
        <span className={styles.badge} style={{ background: color + "22", color }}>
          {train.type}
        </span>
      </div>

      <div className={styles.route}>
        <div className={styles.city}>
          <span className={styles.time}>{depTime}</span>
          <span className={styles.cityName}>{train.from}</span>
          <span className={styles.date}>{depDate}</span>
        </div>

        <div className={styles.connector}>
          <div className={styles.line} />
          <span className={styles.duration}>🕐 {train.duration}</span>
          <div className={styles.line} />
          <div className={styles.arrow}>→</div>
        </div>

        <div className={styles.city}>
          <span className={styles.time}>{arrTime}</span>
          <span className={styles.cityName}>{train.to}</span>
        </div>
      </div>

      <div className={styles.footer}>
        <div className={styles.seats}>
          <span className={styles.seatsCount}>{freeSeats}</span>
          <span className={styles.seatsLabel}>вільних з {totalSeats}</span>
        </div>
        <button className={styles.bookBtn} onClick={handleBook} style={{ background: color }}>
          Обрати місця
        </button>
      </div>
    </div>
  );
}
