import { useBooking } from "../context/BookingContext";
import styles from "./SeatMap.module.css";

export default function SeatMap() {
  const { selectedWagon, selectedSeats, toggleSeat } = useBooking();

  if (!selectedWagon) {
    return (
      <div className={styles.placeholder}>
        <span>🚃</span>
        <p>Оберіть вагон, щоб побачити схему місць</p>
      </div>
    );
  }

  const seats = selectedWagon.seats;
  const cols = selectedWagon.type === "Люкс" ? 2 : selectedWagon.type === "Купе" ? 4 : 6;

  const getSeatStatus = (seat) => {
    if (seat.isBooked) return "booked";
    if (selectedSeats.find((s) => s.id === seat.id)) return "selected";
    return "free";
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h3 className={styles.title}>
          Вагон {selectedWagon.number} · {selectedWagon.type}
        </h3>
        <div className={styles.legend}>
          <span className={`${styles.dot} ${styles.free}`} /> Вільне
          <span className={`${styles.dot} ${styles.selected}`} /> Обране
          <span className={`${styles.dot} ${styles.booked}`} /> Зайняте
        </div>
      </div>

      <div className={styles.trainShape}>
        <div className={styles.frontMark}>🚂</div>
        <div
          className={styles.grid}
          style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
        >
          {seats.map((seat) => {
            const status = getSeatStatus(seat);
            return (
              <button
                key={seat.id}
                disabled={seat.isBooked}
                className={`${styles.seat} ${styles[status]}`}
                onClick={() => !seat.isBooked && toggleSeat(seat)}
                title={`Місце ${seat.number}`}
              >
                {seat.number}
              </button>
            );
          })}
        </div>
      </div>

      {selectedSeats.length > 0 && (
        <div className={styles.selectedInfo}>
          Обрано: {selectedSeats.map((s) => `місце ${s.number}`).join(", ")}
        </div>
      )}
    </div>
  );
}
