const express = require("express");
const request = require("supertest");

// ---- Mock Dependencies ----
jest.mock("../../../models", () => ({
  sequelize: { transaction: jest.fn().mockResolvedValue({ commit: jest.fn(), rollback: jest.fn() }) },
  Car: { scope: jest.fn(), findByPk: jest.fn() },
  Reservation: { findAndCountAll: jest.fn(), findOne: jest.fn(), findAll: jest.fn(), create: jest.fn(), update: jest.fn() },
  User: { findOrCreate: jest.fn(), findOne: jest.fn() },
  CarAvailability: {},
}));

jest.mock("../../../services/payment/payment.service", () => ({
  verifyPayment: jest.fn(),
}));

jest.mock("../../../services/notifications/notificationPublisher", () => ({
  publishGuestSoftReservation: jest.fn(),
  publishLoggedInUserReservation: jest.fn(),
  publishGuestReservationOverride: jest.fn(),
  buildReservationNotificationData: jest.fn().mockReturnValue({}),
  publishNotificationSafe: jest.fn(),
}));

jest.mock("../../../config/redisConfig", () => ({
  get: jest.fn(),
  set: jest.fn(),
  del: jest.fn(),
  keys: jest.fn(),
}));

jest.mock("../../../utils/calculateReservationCost", () => ({
  calculateReservationCost: jest.fn().mockReturnValue({ totalCost: 100, totalDays: 2 }),
}));

jest.mock("jsonwebtoken", () => ({
  sign: jest.fn().mockReturnValue("mocked.jwt.token"),
}));

// ---- Import after mocks ----
const reservationController = require("../reservation.controller");
const { Car, Reservation, User, sequelize } = require("../../../models");
const redisClient = require("../../../config/redisConfig");
const paymentService = require("../../../services/payment/payment.service");

// ---- Express setup ----
const app = express();
app.use(express.json());
app.get("/api/reservations/available", reservationController.getAvailableCars);
app.get("/api/reservations/car/:id", reservationController.getCarById);
app.post("/api/reservations", reservationController.createReservation);
app.get("/api/reservations/user", (req, res, next) => {
  req.userId = 1; // mock auth user
  next();
}, reservationController.getUserReservations);
app.post("/api/reservations/confirm", (req, res, next) => {
  req.user = { id: 1, email: "user@test.com" };
  next();
}, reservationController.confirmReservation);
app.put("/api/reservations/:id", (req, res, next) => {
  req.user = { id: 1, email: "user@test.com" };
  next();
}, reservationController.updateReservation);

describe("Reservation Controller", () => {
  afterEach(() => jest.clearAllMocks());

  // --- GET AVAILABLE CARS ---
  it("should return available cars", async () => {
    const mockCars = [{ id: 1, make: "Tesla", model: "S" }];
    Car.scope.mockReturnValue({
      findAndCountAll: jest.fn().mockResolvedValue({ rows: mockCars, count: 1 }),
    });

    const res = await request(app).get("/api/reservations/available?pickupLocation=Lagos&startDate=2025-10-10&endDate=2025-10-12");
    expect(res.statusCode).toBe(200);
    expect(res.body.cars.length).toBe(1);
  });

  it("should handle DB error in getAvailableCars", async () => {
    Car.scope.mockReturnValue({
      findAndCountAll: jest.fn().mockRejectedValue(new Error("DB error")),
    });

    const res = await request(app).get("/api/reservations/available");
    expect(res.statusCode).toBe(500);
    expect(res.body).toHaveProperty("error", "Error fetching available cars");
  });

  // --- GET CAR BY ID ---
  it("should return car details", async () => {
    Car.findByPk.mockResolvedValue({ id: 1, make: "Tesla" });
    const res = await request(app).get("/api/reservations/car/1");
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(1);
  });

  it("should return 404 if car not found", async () => {
    Car.findByPk.mockResolvedValue(null);
    const res = await request(app).get("/api/reservations/car/999");
    expect(res.statusCode).toBe(404);
  });

  // --- CREATE RESERVATION (Guest flow) ---
  it("should create soft reservation for guest", async () => {
    User.findOrCreate.mockResolvedValue([{ id: 1, email: "guest@test.com" }]);
    Car.findByPk.mockResolvedValue({ id: 1, dailyRate: 50 });
    Reservation.findOne.mockResolvedValue(null);
    Reservation.create.mockResolvedValue({ id: 10, carId: 1, userId: 1, status: "soft", toJSON: () => ({ id: 10 }) });

    const res = await request(app)
      .post("/api/reservations")
      .send({
        carId: 1,
        email: "guest@test.com",
        firstName: "John",
        lastName: "Doe",
        startDate: "2025-10-10",
        endDate: "2025-10-12",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toMatch(/Soft reservation created/);
  });

  it("should return 404 if car not found", async () => {
    User.findOrCreate.mockResolvedValue([{ id: 1 }]);
    Car.findByPk.mockResolvedValue(null);

    const res = await request(app).post("/api/reservations").send({ carId: 999, email: "guest@test.com" });
    expect(res.statusCode).toBe(404);
  });

  // --- GET USER RESERVATIONS ---
  it("should return cached reservations", async () => {
    redisClient.get.mockResolvedValue(JSON.stringify({ reservations: [] }));
    const res = await request(app).get("/api/reservations/user");
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("reservations");
  });

  // --- CONFIRM RESERVATION ---
  it("should confirm reservation successfully", async () => {
    Reservation.findOne.mockResolvedValue({
      id: 1,
      userId: 1,
      carId: 1,
      totalCost: 100,
      update: jest.fn(),
    });
    Car.findByPk.mockResolvedValue({ id: 1 });
    paymentService.verifyPayment.mockResolvedValue({ success: true });
    Reservation.findByPk = jest.fn().mockResolvedValue({ id: 1 });

    const res = await request(app)
      .post("/api/reservations/confirm")
      .send({ reservationId: 1, paystackReference: "ref123" });
    expect(res.statusCode).toBe(200);
  });

  // --- UPDATE RESERVATION ---
  it("should update reservation successfully", async () => {
  // First call (find existing reservation)
  const mockReservation = { id: 1, carId: 10, update: jest.fn() };
  
  // Mock both calls in sequence
  Reservation.findOne
    .mockResolvedValueOnce(mockReservation)  // for finding the user's reservation
    .mockResolvedValueOnce(null);            // for conflict check (no conflict)

  redisClient.keys.mockResolvedValue([]);
  redisClient.del.mockResolvedValue();

  const res = await request(app)
    .put("/api/reservations/1")
    .send({ startDate: "2025-10-15" });

  expect(res.statusCode).toBe(200);
  expect(res.body.message).toMatch(/updated successfully/i);
});

});
