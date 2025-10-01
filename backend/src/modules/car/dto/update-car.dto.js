// Data Transfer Object for Updating Car
class UpdateCarDto {
  constructor({ color, mileage, status, location, description }) {
    this.color = color;
    this.mileage = mileage;
    this.status = status;
    this.location = location;
    this.description = description;
  }
}
module.exports = UpdateCarDto;
