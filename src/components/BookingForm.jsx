import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useBooking } from "../context/BookingContext";
import { BookingService } from "../services/BookingService";
import styles from "./BookingForm.module.css";

export default function BookingForm() {
  const navigate = useNavigate();
  const { selectedTrain, selectedWagon, selectedSeats, clearSelection } = useBooking();

  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      errs.name = "Введіть повне ім'я (мінімум 2 символи)";
    if (!/^\+?[\d\s\-()]{10,}$/.test(form.phone))
      errs.phone = "Введіть коректний номер телефону";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Введіть коректний email";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    if (!selectedSeats.length) {
      toast.error("Оберіть хоча б одне місце");
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    BookingService.save({
      trainId: selectedTrain.id,
      trainNumber: selectedTrain.number,
      route: `${selectedTrain.from} → ${selectedTrain.to}`,
      departure: selectedTrain.departureTime,
      wagon: selectedWagon.number,
      wagonType: selectedWagon.type,
      seats: selectedSeats.map((s) => s.number),
      passenger: form,
    });

    setLoading(false);
    toast.success(`🎉 Квиток заброньовано! Місця: ${selectedSeats.map((s) => s.number).join(", ")}`);
    clearSelection();
    navigate("/");
  };

  if (!selectedTrain || !selectedWagon || selectedSeats.length === 0) return null;

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h3 className={styles.title}>Дані пасажира</h3>

      <div className={styles.summary}>
        <div className={styles.summaryRow}>
          <span>Рейс</span>
          <strong>{selectedTrain.from} → {selectedTrain.to}</strong>
        </div>
        <div className={styles.summaryRow}>
          <span>Потяг</span>
          <strong>{selectedTrain.number}</strong>
        </div>
        <div className={styles.summaryRow}>
          <span>Вагон</span>
          <strong>{selectedWagon.number} ({selectedWagon.type})</strong>
        </div>
        <div className={styles.summaryRow}>
          <span>Місця</span>
          <strong>{selectedSeats.map((s) => s.number).join(", ")}</strong>
        </div>
      </div>

      <div className={styles.field}>
        <label>Ім'я та прізвище</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Іван Петренко"
          className={errors.name ? styles.inputError : ""}
        />
        {errors.name && <span className={styles.error}>{errors.name}</span>}
      </div>

      <div className={styles.field}>
        <label>Телефон</label>
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="+380 67 123 45 67"
          className={errors.phone ? styles.inputError : ""}
        />
        {errors.phone && <span className={styles.error}>{errors.phone}</span>}
      </div>

      <div className={styles.field}>
        <label>Email</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="ivan@example.com"
          className={errors.email ? styles.inputError : ""}
        />
        {errors.email && <span className={styles.error}>{errors.email}</span>}
      </div>

      <button type="submit" className={styles.submitBtn} disabled={loading}>
        {loading ? "Бронювання..." : "Забронювати квиток →"}
      </button>
    </form>
  );
}
