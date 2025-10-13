// Data Transfer Object for Car Creation
class CreateCarDto {
  constructor({ make, model, year, color, licensePlate, vin, mileage, transmission, fuelType, dailyRate, carType, location, description, photos = [],
   }) {
    this.make = make;
    this.model = model;
    this.year = year;
    this.rules = data.rules; // Include rules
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
    this.photos = photos;
  }
}
module.exports = CreateCarDto;
