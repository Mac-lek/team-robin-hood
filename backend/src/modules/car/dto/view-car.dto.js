// Data Transfer Object for Viewing Car
class CarResponseDto {
  constructor(car) {
    this.id = car.id;
    this.make = car.make;
    this.model = car.model;
    this.year = car.year;
    this.color = car.color;
    this.dailyRate = car.dailyRate;
    this.weeklyRate = car.weeklyRate;
    this.monthlyRate = car.monthlyRate;
    this.mileage = car.mileage;
    this.transmission = car.transmission;
    this.fuelType = car.fuelType;
    this.carType = car.carType;
    this.status = car.status;
    this.tag = car.tag;
    this.location = car.location;
    this.photos = car.photos || [];
    this.description = car.description;
    this.createdAt = car.createdAt;
  }
}
module.exports = CarResponseDto;
