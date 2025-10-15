// Data Transfer Object for Car Creation
class CreateCarDto {
  constructor({
    make,
    model,
    year,
    color,
    licensePlate,
    vin,
    mileage,
    transmission,
    fuelType,
    dailyRate,
    weeklyRate,
    monthlyRate,
    carType,
    location,
    description,
    status,
    tag,
    photos = [],
  }) {
    this.make = make;
    this.model = model;
    this.year = year;
    this.color = color;
    this.licensePlate = licensePlate;
    this.vin = vin;
    this.mileage = mileage;
    this.transmission = transmission;
    this.fuelType = fuelType;
    this.dailyRate = dailyRate;
    this.weeklyRate = weeklyRate;
    this.monthlyRate = monthlyRate;
    this.carType = carType;
    this.location = location;
    this.description = description;
    this.status = status;
    this.tag = tag;
    this.photos = photos;
  }
}
module.exports = CreateCarDto;
