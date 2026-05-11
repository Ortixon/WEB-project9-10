export const trains = [
  {
    id: "001",
    number: "№ 001/002",
    from: "Київ",
    to: "Львів",
    departureTime: "2025-06-15T08:30:00",
    arrivalTime: "2025-06-15T14:45:00",
    duration: "6г 15хв",
    type: "Інтерсіті",
    wagons: [
      {
        id: "w1",
        number: 1,
        type: "Люкс",
        seats: generateSeats(1, 18, ["1", "3", "5", "9", "12"]),
      },
      {
        id: "w2",
        number: 2,
        type: "Купе",
        seats: generateSeats(2, 36, ["2", "4", "7", "14", "22", "30"]),
      },
      {
        id: "w3",
        number: 3,
        type: "Плацкарт",
        seats: generateSeats(3, 54, ["1", "5", "8", "13", "20", "27", "40"]),
      },
    ],
  },
  {
    id: "002",
    number: "№ 145/146",
    from: "Харків",
    to: "Одеса",
    departureTime: "2025-06-15T13:00:00",
    arrivalTime: "2025-06-16T01:20:00",
    duration: "12г 20хв",
    type: "Нічний",
    wagons: [
      {
        id: "w4",
        number: 1,
        type: "Купе",
        seats: generateSeats(4, 36, ["3", "11", "19", "25"]),
      },
      {
        id: "w5",
        number: 2,
        type: "Плацкарт",
        seats: generateSeats(5, 54, ["2", "6", "15", "33", "44", "50"]),
      },
    ],
  },
  {
    id: "003",
    number: "№ 057/058",
    from: "Дніпро",
    to: "Київ",
    departureTime: "2025-06-15T17:20:00",
    arrivalTime: "2025-06-15T22:50:00",
    duration: "5г 30хв",
    type: "Швидкий",
    wagons: [
      {
        id: "w6",
        number: 1,
        type: "Люкс",
        seats: generateSeats(6, 18, ["4", "8"]),
      },
      {
        id: "w7",
        number: 2,
        type: "Купе",
        seats: generateSeats(7, 36, ["1", "9", "17", "24"]),
      },
      {
        id: "w8",
        number: 3,
        type: "Купе",
        seats: generateSeats(8, 36, ["3", "12", "28"]),
      },
    ],
  },
  {
    id: "004",
    number: "№ 733/734",
    from: "Львів",
    to: "Запоріжжя",
    departureTime: "2025-06-15T21:45:00",
    arrivalTime: "2025-06-16T12:10:00",
    duration: "14г 25хв",
    type: "Пасажирський",
    wagons: [
      {
        id: "w9",
        number: 1,
        type: "Купе",
        seats: generateSeats(9, 36, ["5", "10", "20"]),
      },
      {
        id: "w10",
        number: 2,
        type: "Плацкарт",
        seats: generateSeats(10, 54, ["1", "8", "16", "37", "48"]),
      },
      {
        id: "w11",
        number: 3,
        type: "Плацкарт",
        seats: generateSeats(11, 54, ["3", "7", "22", "41"]),
      },
    ],
  },
  {
    id: "005",
    number: "№ 207/208",
    from: "Одеса",
    to: "Харків",
    departureTime: "2025-06-16T06:15:00",
    arrivalTime: "2025-06-16T18:40:00",
    duration: "12г 25хв",
    type: "Швидкий",
    wagons: [
      {
        id: "w12",
        number: 1,
        type: "Люкс",
        seats: generateSeats(12, 18, ["2", "6", "14"]),
      },
      {
        id: "w13",
        number: 2,
        type: "Купе",
        seats: generateSeats(13, 36, ["4", "12", "20", "30"]),
      },
    ],
  },
  {
    id: "006",
    number: "№ 099/100",
    from: "Київ",
    to: "Запоріжжя",
    departureTime: "2025-06-16T09:00:00",
    arrivalTime: "2025-06-16T14:55:00",
    duration: "5г 55хв",
    type: "Інтерсіті+",
    wagons: [
      {
        id: "w14",
        number: 1,
        type: "Люкс",
        seats: generateSeats(14, 18, ["1", "7"]),
      },
      {
        id: "w15",
        number: 2,
        type: "Купе",
        seats: generateSeats(15, 36, ["2", "11", "22", "33"]),
      },
    ],
  },
];

function generateSeats(wagonId, count, bookedNumbers) {
  return Array.from({ length: count }, (_, i) => ({
    id: `${wagonId}-seat-${i + 1}`,
    number: String(i + 1),
    isBooked: bookedNumbers.includes(String(i + 1)),
  }));
}
