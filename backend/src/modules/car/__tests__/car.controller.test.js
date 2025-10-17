/**
 * @fileoverview Unit tests for car.controller.js using Jest + Supertest
 */
const express = require("express");
const request = require("supertest");

// Mock dependencies
jest.mock("../dto/create-car.dto", () => {
  return jest.fn().mockImplementation((body) => body);
});

jest.mock("../dto/update-car.dto", () => {
  return jest.fn().mockImplementation((body) => body);
});

jest.mock("../car.service");
jest.mock("../car.mapper");
jest.mock("../../../services/notifications/notificationPublisher", () => ({
    publishNotification: jest.fn(),
    buildNotification: jest.fn().mockReturnValue({}),
}));

const carController = require("../car.controller");
const carService = require("../car.service");
const CarMapper = require("../car.mapper");

// Setup express app
const app = express();
app.use(express.json());

// Routes
app.post("/api/cars", carController.createCar);
app.get("/api/cars", carController.getAllCars);
app.get("/api/cars/:id", carController.getCarById);
app.put("/api/cars/:id", carController.updateCar);
app.delete("/api/cars/:id", carController.deleteCar);

describe("Car Controller Endpoints", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  // CREATE
  it("POST /api/cars → should create a new car", async () => {
    const mockCar = { id: 1, name: "Tesla" };
    const mockResponse = { id: 1, name: "Tesla" };

    carService.createCar.mockResolvedValue(mockCar);
    CarMapper.toResponse.mockReturnValue(mockResponse);

    const res = await request(app)
      .post("/api/cars")
      .send({ name: "Tesla" });

    expect(res.statusCode).toBe(201);
    expect(res.body).toEqual(mockResponse);
    expect(carService.createCar).toHaveBeenCalled();
  });

  it("POST /api/cars → should return 400 if creation fails", async () => {
    carService.createCar.mockRejectedValue(new Error("Invalid data"));

    const res = await request(app).post("/api/cars").send({});

    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({ error: "Invalid data" });
  });

  // GET ALL
  it("GET /api/cars → should return all cars", async () => {
    const mockCars = [{ id: 1, name: "Tesla" }];
    const mockResponseList = [{ id: 1, name: "Tesla" }];

    carService.getAllCars.mockResolvedValue(mockCars);
    CarMapper.toResponseList.mockReturnValue(mockResponseList);

    const res = await request(app).get("/api/cars");

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual(mockResponseList);
  });

  it("GET /api/cars → should handle errors", async () => {
    carService.getAllCars.mockRejectedValue(new Error("DB error"));

    const res = await request(app).get("/api/cars");

    expect(res.statusCode).toBe(500);
    expect(res.body).toEqual({ error: "DB error" });
  });

  // GET BY ID
  it("GET /api/cars/:id → should return car by id", async () => {
    const mockCar = { id: 1, name: "Tesla" };
    const mockResponse = { id: 1, name: "Tesla" };

    carService.getCarById.mockResolvedValue(mockCar);
    CarMapper.toResponse.mockReturnValue(mockResponse);

    const res = await request(app).get("/api/cars/1");

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual(mockResponse);
    expect(carService.getCarById).toHaveBeenCalledWith("1");
  });

  it("GET /api/cars/:id → should return 404 if car not found", async () => {
    carService.getCarById.mockResolvedValue(null);

    const res = await request(app).get("/api/cars/999");

    expect(res.statusCode).toBe(404);
    expect(res.body).toEqual({ message: "Car not found" });
  });

  it("GET /api/cars/:id → should return 500 if error occurs", async () => {
    carService.getCarById.mockRejectedValue(new Error("DB error"));

    const res = await request(app).get("/api/cars/2");

    expect(res.statusCode).toBe(500);
    expect(res.body).toEqual({ error: "DB error" });
  });

  // UPDATE
  it("PUT /api/cars/:id → should update existing car", async () => {
    const mockUpdatedCar = { id: 1, name: "Updated Tesla" };
    const mockResponse = { id: 1, name: "Updated Tesla" };

    carService.updateCar.mockResolvedValue(mockUpdatedCar);
    CarMapper.toResponse.mockReturnValue(mockResponse);

    const res = await request(app)
      .put("/api/cars/1")
      .send({ name: "Updated Tesla" });

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({
      message: "Car updated successfully",
      car: mockResponse,
    });
    expect(carService.updateCar).toHaveBeenCalledWith("1", expect.anything(), undefined);
  });

  it("PUT /api/cars/:id → should return 404 if car not found", async () => {
    carService.updateCar.mockResolvedValue(null);

    const res = await request(app).put("/api/cars/99").send({ name: "X" });

    expect(res.statusCode).toBe(404);
    expect(res.body).toEqual({ message: "Car not found" });
  });

  it("PUT /api/cars/:id → should return 400 if error", async () => {
    carService.updateCar.mockRejectedValue(new Error("Validation error"));

    const res = await request(app).put("/api/cars/1").send({});

    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({ error: "Validation error" });
  });

  // DELETE
  it("DELETE /api/cars/:id → should delete car", async () => {
    carService.deleteCar.mockResolvedValue({ id: 1 });

    const res = await request(app).delete("/api/cars/1");

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: "Car deleted successfully" });
  });

  it("DELETE /api/cars/:id → should return 404 if not found", async () => {
    carService.deleteCar.mockResolvedValue(null);

    const res = await request(app).delete("/api/cars/999");

    expect(res.statusCode).toBe(404);
    expect(res.body).toEqual({ message: "Car not found" });
  });

  it("DELETE /api/cars/:id → should return 500 on error", async () => {
    carService.deleteCar.mockRejectedValue(new Error("Delete failed"));

    const res = await request(app).delete("/api/cars/2");

    expect(res.statusCode).toBe(500);
    expect(res.body).toEqual({ error: "Delete failed" });
  });
});
