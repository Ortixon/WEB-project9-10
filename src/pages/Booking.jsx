import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { useBooking } from "../context/BookingContext";
import { trains } from "../data/trains";
import WagonSelector from "../components/WagonSelector";
import SeatMap from "../components/SeatMap";
import BookingForm from "../components/BookingForm";
import styles from "./Booking.module.css";

export default function Booking() {
  const { trainId } = useParams();
  const navigate = useNavigate();
  const { selectedTrain, setSelectedTrain, selectedSeats } = useBooking();

  useEffect(() => {
    if (!selectedTrain) {
      const found = trains.find((t) => t.id === trainId);
      if (found) setSelectedTrain(found);
      else navigate("/");
    }
  }, [trainId]);

  const train = selectedTrain;
  if (!train) return null;

  const dep = new Date(train.departureTime);

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <button className={styles.backBtn} onClick={() => navigate("/")}>
          ← Назад до рейсів
        </button>
        <div className={styles.routeTitle}>
          {train.from} → {train.to}
          <span>{train.number}</span>
          <span className={styles.depTime}>
            {dep.toLocaleDateString("uk-UA", { day: "numeric", month: "long" })},{" "}
            {dep.toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>
      </div>

      <div className={styles.layout}>
        <div className={styles.left}>
          <WagonSelector wagons={train.wagons} />
          <SeatMap />
        </div>
        <div className={styles.right}>
          {selectedSeats.length > 0 ? (
            <BookingForm />
          ) : (
            <div className={styles.hint}>
              <span>👆</span>
              <p>Оберіть вагон та місця зліва, щоб перейти до бронювання</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
