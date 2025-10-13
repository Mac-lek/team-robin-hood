const CarResponseDto = require("./dto/view-car.dto");

class CarMapper {
  static toResponse(car) {
    return new CarResponseDto(car);
  }

  static toResponseList(cars) {
    return cars.map(car => new CarResponseDto(car));
  }
}

module.exports = CarMapper;
