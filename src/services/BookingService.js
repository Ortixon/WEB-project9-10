const STORAGE_KEY = "ukrzaliznytsia_bookings";

export const BookingService = {
  getAll() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  },

  save(booking) {
    const all = this.getAll();
    const newBooking = {
      ...booking,
      id: `BK-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    all.push(newBooking);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    return newBooking;
  },

  cancelBooking(id) {
    const all = this.getAll().filter((b) => b.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  },
};
