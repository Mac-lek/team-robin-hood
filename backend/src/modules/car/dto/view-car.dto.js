// Data Transfer Object for Viewing Car
class CarResponseDto {
  constructor(car) {
    this.id = car.id;
    this.make = car.make;
    this.model = car.model;
    this.year = car.year;
    this.rules = car.rules;
    this.color = car.color;
    this.dailyRate = car.dailyRate;
    this.carType = car.carType;
    this.status = car.status;
    this.location = car.location;
    this.createdAt = car.createdAt;
    this.tag = car.tag;
    this.photos = car.photos;
  }
}
module.exports = CarResponseDto;