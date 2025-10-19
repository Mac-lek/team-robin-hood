// Data Transfer Object for Car Creation
class CreateCarDto {
  constructor({ make, model, year, rules, color, licensePlate, vin, mileage, transmission, fuelType, dailyRate, carType, location, description, tags, photos = [],
   }) {
    this.make = make;
    this.model = model;
    this.year = year;
    this.rules = rules; // Include rules
    this.color = color;
    this.licensePlate = licensePlate;
    this.vin = vin;
    this.mileage = mileage;
    this.transmission = transmission;
    this.fuelType = fuelType;
    this.dailyRate = dailyRate;
    this.carType = carType;
    this.location = location;
    this.description = description;
    this.tag = tag;
    this.photos = photos;
  }
}
module.exports = CreateCarDto;