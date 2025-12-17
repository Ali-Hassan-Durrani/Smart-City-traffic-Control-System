// src/utils/simulation.js
import { LANES, CANVAS_WIDTH, CANVAS_HEIGHT, STEP_SIZE, ROAD_WIDTH, HALF_ROAD } from './constants';

const carColors = ['red', 'blue', 'green', 'purple', 'yellow', 'teal'];

export const createCars = (count = 20) => {
    const cars = [];
    for (let i = 0; i < count; i++) {
        const direction = ['EAST', 'WEST', 'NORTH', 'SOUTH'][Math.floor(Math.random() * 4)];
        let x, y, lane;

        if (direction === 'EAST') {
            x = Math.random() * (CANVAS_WIDTH / 2 - 150);
            y = LANES.NORTH_LANE; 
            lane = LANES.NORTH_LANE;
        } else if (direction === 'WEST') {
            x = CANVAS_WIDTH - Math.random() * (CANVAS_WIDTH / 2 - 150);
            y = LANES.SOUTH_LANE; 
            lane = LANES.SOUTH_LANE;
        } else if (direction === 'SOUTH') {
            y = Math.random() * (CANVAS_HEIGHT / 2 - 150);
            x = LANES.EAST_LANE; 
            lane = LANES.EAST_LANE;
        } else { // NORTH
            y = CANVAS_HEIGHT - Math.random() * (CANVAS_HEIGHT / 2 - 150);
            x = LANES.WEST_LANE; 
            lane = LANES.WEST_LANE;
        }

        cars.push({
            id: i,
            x,
            y,
            direction,
            speed: 1, 
            color: carColors[i % carColors.length],
            lane 
        });
    }
    return cars;
};

export const updateCarPosition = (car, factor = 1.0) => {
    const speed = STEP_SIZE * car.speed * factor;
    const centerX = CANVAS_WIDTH / 2;
    const centerY = CANVAS_HEIGHT / 2;

    let newX = car.x;
    let newY = car.y;

    if (car.direction === 'EAST') {
        newX += speed;
        // Skip intersection area if car is traveling horizontally
        if (car.x < centerX - HALF_ROAD && newX >= centerX - HALF_ROAD) {
             newX = centerX + HALF_ROAD; // Jump across
        }
        if (newX > CANVAS_WIDTH) newX = 0; // Wrap around
    } else if (car.direction === 'WEST') {
        newX -= speed;
        if (car.x > centerX + HALF_ROAD && newX <= centerX + HALF_ROAD) {
             newX = centerX - HALF_ROAD;
        }
        if (newX < 0) newX = CANVAS_WIDTH; // Wrap around
    } else if (car.direction === 'SOUTH') {
        newY += speed;
        // Skip intersection area if car is traveling vertically
        if (car.y < centerY - HALF_ROAD && newY >= centerY - HALF_ROAD) {
             newY = centerY + HALF_ROAD;
        }
        if (newY > CANVAS_HEIGHT) newY = 0; // Wrap around
    } else if (car.direction === 'NORTH') {
        newY -= speed;
        if (car.y > centerY + HALF_ROAD && newY <= centerY + HALF_ROAD) {
             newY = centerY - HALF_ROAD;
        }
        if (newY < 0) newY = CANVAS_HEIGHT; // Wrap around
    }

    return { ...car, x: newX, y: newY };
};

// Placeholder for other simulation utilities
export const calculateMetrics = (cars) => {
    const avgSpeed = (Math.random() * 5 + 15).toFixed(2);
    const congestion = Math.floor(Math.random() * 80);
    return { avgSpeed, congestion };
};