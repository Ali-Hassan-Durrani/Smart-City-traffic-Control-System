export function calculateMetrics(cars) {
    if (!cars || cars.length === 0) {
        return { avgSpeed: '0.00', congestion: 0 };
    }

    const avgSpeed = cars.reduce((sum, car) => sum + car.speed, 0) / cars.length;

    return {
        avgSpeed: avgSpeed.toFixed(2),
        congestion: cars.length
    };
}