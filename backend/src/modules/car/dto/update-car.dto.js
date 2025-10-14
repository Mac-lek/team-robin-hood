const { patch } = require("../car.route");

// Data Transfer Object for Updating Car
class UpdateCarDto {
  constructor({
  make, 
  model, 
  year,
  rules,
  color, 
  licensePlate, 
  vin, 
  transmission, 
  fuelType, 
  dailyRate, 
  weeklyRate, 
  monthlyRate, 
  mileage, 
  status, 
  location, 
  description, 
  photos = [] 
}) {
    this.make = make;
    this.model = model;
    this.year = year;
    this.rules = data.rules; // Include rules
    this.color = color;
    this.licensePlate = licensePlate;
    this.vin = vin;
    this.transmission = transmission;
    this.fuelType = fuelType;
    this.dailyRate = dailyRate;
    this.weeklyRate = weeklyRate;
    this.monthlyRate = monthlyRate;
    this.mileage = mileage;
    this.status = status;
    this.location = location;
    this.description = description;
    this.photos = photos;
  }
}
module.exports = UpdateCarDto;
