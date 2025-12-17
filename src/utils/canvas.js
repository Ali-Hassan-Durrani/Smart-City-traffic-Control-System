// src/utils/constants.js

export const CANVAS_WIDTH = 800;
export const CANVAS_HEIGHT = 800;
export const ROAD_WIDTH = 100;

// Intersection Coordinates (Center of the canvas)
export const CENTER_X = CANVAS_WIDTH / 2;
export const CENTER_Y = CANVAS_HEIGHT / 2;
export const HALF_ROAD = ROAD_WIDTH / 2;
export const LANE_OFFSET = ROAD_WIDTH / 4; // Center of each lane

// Define the lane centers for movement (X or Y coordinates)
export const LANES = {
    // Horizontal lanes
    NORTH_LANE: CENTER_Y - LANE_OFFSET, // Y position for cars moving horizontally in the upper lane
    SOUTH_LANE: CENTER_Y + LANE_OFFSET, // Y position for cars moving horizontally in the lower lane
    // Vertical lanes
    WEST_LANE: CENTER_X - LANE_OFFSET, // X position for cars moving vertically in the left lane
    EAST_LANE: CENTER_X + LANE_OFFSET  // X position for cars moving vertically in the right lane
};

// Car dimensions and speed settings
export const CAR_SIZE = 10;
export const STEP_SIZE = 5;