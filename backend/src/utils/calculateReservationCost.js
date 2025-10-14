const { differenceInCalendarDays } = require('date-fns');

// Helper function to calculate cost
const calculateReservationCost = (car, startDate, endDate) => {
    if (!car || !startDate || !endDate) {
        throw new Error("Invalid input for cost calculation.");
    }

    let days = differenceInCalendarDays(new Date(endDate), new Date(startDate)) + 1;
    const totalDays = days > 0 ? days : 0;
    let totalCost = 0;

    if (car.monthlyRate && days >= 30) {
        const months = Math.floor(days / 30);
        totalCost += months * parseFloat(car.monthlyRate);
        days -= months * 30;
    }

    if (car.weeklyRate && days >= 7) {
        const weeks = Math.floor(days / 7);
        totalCost += weeks * parseFloat(car.weeklyRate);
        days -= weeks * 7;
    }

    totalCost += days * parseFloat(car.dailyRate);

    return { totalCost: totalCost.toFixed(2), totalDays };
};

module.exports = { calculateReservationCost };