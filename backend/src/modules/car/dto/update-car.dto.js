const { patch } = require("../car.route");

// Data Transfer Object for Updating Car
class UpdateCarDto {
  constructor({
  make, 
  model, 
  year, 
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
  tag,
  location, 
  description, 
  photos 
}) {
    this.make = make;
    this.model = model;
    this.year = year;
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
    this.tag = tag;
    this.location = location;
    this.description = description;
    if (photos !== undefined) {
      this.photos = photos;
    }
  }
}
module.exports = UpdateCarDto;
