const bookings = [
  {
    carId: "FCT200FC",
    clientName: "Adamu Iliya",
    carModel: "Camry 2023",
    bookingDate: "20/9/2025",
    reference: "...x5y",
    noOfDays: 4,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "FCT"
  },
  {
    carId: "ABI400AA",
    clientName: "Oyenka Obi",
    carModel: "Hilux 4x4",
    bookingDate: "20/9/2025",
    reference: "...x5y",
    noOfDays: 5,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "PH"
  },
  {
    carId: "FCT200FE",
    clientName: "Hassan Ali",
    carModel: "Sienna 2021",
    bookingDate: "20/9/2025",
    reference: "...x5y",
    noOfDays: 3,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "FCT"
  },
  {
    carId: "FCT200FA",
    clientName: "Adamu Abu",
    carModel: "Range Rover",
    bookingDate: "20/9/2025",
    reference: "...x5y",
    noOfDays: 3,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "OYO"
  },
  {
    carId: "FCT200FD",
    clientName: "Adamu Iliya",
    carModel: "Camry 2023",
    bookingDate: "28/9/2025",
    reference: "...x5y",
    noOfDays: 4,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "FCT"
  },
  {
    carId: "FCT200JC",
    clientName: "Johnson Mike",
    carModel: "HL. 2023",
    bookingDate: "30/9/2025",
    reference: "...x5y",
    noOfDays: 4,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "LAG"
  },
  {
    carId: "FCT200FC",
    clientName: "Adamu Iliya",
    carModel: "Camry 2023",
    bookingDate: "30/9/2025",
    reference: "...x5y",
    noOfDays: 2,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "FCT"
  },
  {
    carId: "ABI400AA",
    clientName: "Oyenka Obi",
    carModel: "Hilux 4x4",
    bookingDate: "30/9/2025",
    reference: "...x5y",
    noOfDays: 1,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "PH"
  },
  {
    carId: "FCT200FE",
    clientName: "Hassan Ali",
    carModel: "Sienna 2021",
    bookingDate: "30/9/2025",
    reference: "...x5y",
    noOfDays: 1,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "FCT"
  },
  {
    carId: "FCT200FA",
    clientName: "Adamu Abu",
    carModel: "Range Rover",
    bookingDate: "30/9/2025",
    reference: "...x5y",
    noOfDays: 3,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "FCT"
  },
  {
    carId: "FCT200FD",
    clientName: "Adamu Iliya",
    carModel: "Camry 2023",
    bookingDate: "30/9/2025",
    reference: "...x5y",
    noOfDays: 2,
    paymentStatus: "Unsuccessful",
    balance: "₦200",
    state: "EGU"
  },
  {
    carId: "EGU200JC",
    clientName: "Johnson Mike",
    carModel: "HL. 2023",
    bookingDate: "31/9/2025",
    reference: "...x5y",
    noOfDays: 2,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "LAG"
  },
  {
    carId: "FCT200FC",
    clientName: "Adamu Iliya",
    carModel: "Camry 2023",
    bookingDate: "31/9/2025",
    reference: "...x5y",
    noOfDays: 4,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "LAG"
  },
  {
    carId: "ABI400AA",
    clientName: "Oyenka Obi",
    carModel: "Hilux 4x4",
    bookingDate: "31/9/2025",
    reference: "...x5y",
    noOfDays: 3,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "PH"
  },
  {
    carId: "FCT200FE",
    clientName: "Hassan Ali",
    carModel: "Sienna 2021",
    bookingDate: "31/9/2025",
    reference: "...x5y",
    noOfDays: 5,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "KANO"
  },
  {
    carId: "FCT200FA",
    clientName: "Adamu Abu",
    carModel: "Range Rover",
    bookingDate: "01/10/2025",
    reference: "...x5y",
    noOfDays: 3,
    paymentStatus: "Pending",
    balance: "₦0.00",
    state: "FCT"
  },
  {
    carId: "FCT200FD",
    clientName: "Adamu Iliya",
    carModel: "Camry 2023",
    bookingDate: "01/10/2025",
    reference: "...x5y",
    noOfDays: 3,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "FCT"
  },
  {
    carId: "FCT200JC",
    clientName: "Johnson Mike",
    carModel: "HL. 2023",bookingDate: "01/10/2025",
    reference: "...x5y",
    noOfDays: 4,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "EGU"
  },
  {
    carId: "FCT200JC",
    clientName: "Johnson Mike",
    carModel: "HL. 2023",
    bookingDate: "01/10/2025",
    reference: "...x5y",
    noOfDays: 2,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "LAG"
  },
  {
    carId: "FCT200JC",
    clientName: "Johnson Mike",
    carModel: "HL. 2023",
    bookingDate: "30/10/2025",
    reference: "...x5y",
    noOfDays: 1,
    paymentStatus: "Successful",
    balance: "₦0.00",
    state: "KANO"
  }
];

export default bookings;
