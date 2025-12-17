// src/components/TrafficCanvas.js
import React, { useRef, useEffect } from 'react';

// ==================== CANVAS CONSTANTS ====================
const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 550;
const ROAD_WIDTH = 50;
const HALF_ROAD = ROAD_WIDTH / 2;
const LANE_OFFSET = ROAD_WIDTH / 4; 
const VEHICLE_SIZE = 10;

// ==================== DRAWING HELPERS ====================

const drawDashedLine = (ctx, x1, y1, x2, y2, color, dash = [10, 10]) => {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.setLineDash(dash);
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]); 
}

const drawVehicle = (ctx, vehicle) => {
    // Car body
    ctx.fillStyle = vehicle.color;
    ctx.fillRect(vehicle.x - VEHICLE_SIZE / 2, vehicle.y - VEHICLE_SIZE / 2, VEHICLE_SIZE, VEHICLE_SIZE); 
    
    // Car windows (for the visual style)
    ctx.fillStyle = '#1a1a2e'; // Dark color for windows
    const windowSize = VEHICLE_SIZE / 2 - 2;
    ctx.fillRect(vehicle.x - VEHICLE_SIZE / 2 + 1, vehicle.y - VEHICLE_SIZE / 2 + 1, windowSize, windowSize);
    ctx.fillRect(vehicle.x + 1, vehicle.y - VEHICLE_SIZE / 2 + 1, windowSize, windowSize);
    ctx.fillRect(vehicle.x - VEHICLE_SIZE / 2 + 1, vehicle.y + 1, windowSize, windowSize);
    ctx.fillRect(vehicle.x + 1, vehicle.y + 1, windowSize, windowSize);
}

// ==================== MAIN COMPONENT ====================

export default function TrafficCanvas({ intersections, vehicles }) {
    const canvasRef = useRef(null);
    
    // The only logic here is the drawing based on the props
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;

        // 1. Background and Grid
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1;
        for (let i = 0; i < width; i += 25) {
            ctx.beginPath();
            ctx.moveTo(i, 0); ctx.lineTo(i, height);
            ctx.moveTo(0, i); ctx.lineTo(width, i);
            ctx.stroke();
        }

        // 2. Draw Roads (Horizontal roads at Y=150 and Y=400)
        ctx.fillStyle = '#3c3c3c'; 
        
        const horizontalYs = [150, 400];
        horizontalYs.forEach(y => {
            ctx.fillRect(0, y - HALF_ROAD, width, ROAD_WIDTH);
            drawDashedLine(ctx, 0, y - LANE_OFFSET, width, y - LANE_OFFSET, '#fbbf24'); 
            drawDashedLine(ctx, 0, y + LANE_OFFSET, width, y + LANE_OFFSET, '#fbbf24'); 
        });
        
        // Vertical Roads (at X=200 and X=600)
        const verticalXs = [200, 600];
        verticalXs.forEach(x => {
            ctx.fillRect(x - HALF_ROAD, 0, ROAD_WIDTH, height);
            drawDashedLine(ctx, x - LANE_OFFSET, 0, x - LANE_OFFSET, height, '#fbbf24'); 
            drawDashedLine(ctx, x + LANE_OFFSET, 0, x + LANE_OFFSET, height, '#fbbf24'); 
        });
        
        // 3. Draw Intersections, Lights, and Queues
        intersections.forEach(int => {
            const { x, y, greenLight, queues } = int;

            // Intersection box (Solid area)
            ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            ctx.fillRect(x - HALF_ROAD, y - HALF_ROAD, ROAD_WIDTH, ROAD_WIDTH);
            ctx.strokeStyle = '#60a5fa';
            ctx.lineWidth = 2;
            ctx.strokeRect(x - HALF_ROAD, y - HALF_ROAD, ROAD_WIDTH, ROAD_WIDTH);

            // Traffic signals and queue counts (0:N, 1:E, 2:S, 3:W)
            const signals = [
                { dir: 0, lightX: x + LANE_OFFSET, lightY: y - HALF_ROAD - 10, queueX: x + HALF_ROAD + 10, queueY: y - HALF_ROAD - 5, alignment: 'left' },
                { dir: 1, lightX: x + HALF_ROAD + 10, lightY: y - LANE_OFFSET, queueX: x + HALF_ROAD + 10, queueY: y + LANE_OFFSET + 5, alignment: 'left' }, 
                { dir: 2, lightX: x - LANE_OFFSET, lightY: y + HALF_ROAD + 10, queueX: x - HALF_ROAD - 10, queueY: y + HALF_ROAD + 5, alignment: 'right' }, 
                { dir: 3, lightX: x - HALF_ROAD - 10, lightY: y + LANE_OFFSET, queueX: x - HALF_ROAD - 10, queueY: y - LANE_OFFSET - 5, alignment: 'right' }  
            ];

            signals.forEach(s => {
                const isGreen = greenLight === s.dir;
                ctx.fillStyle = isGreen ? '#4ade80' : '#ef4444';
                
                // Light
                ctx.beginPath();
                ctx.arc(s.lightX, s.lightY, 5, 0, Math.PI * 2);
                ctx.fill();
                
                // Queue Count
                ctx.fillStyle = '#fff';
                ctx.font = 'bold 14px Arial';
                ctx.textAlign = s.alignment;
                ctx.fillText(queues[s.dir], s.queueX, s.queueY); 
            });

            // Timer Box (in the center)
            const boxW = 45;
            const boxH = 20;
            const boxX = x - boxW / 2;
            const boxY = y - boxH / 2;
            
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(boxX, boxY, boxW, boxH);
            ctx.strokeStyle = '#60a5fa';
            ctx.strokeRect(boxX, boxY, boxW, boxH);
            
            ctx.fillStyle = '#60a5fa';
            ctx.font = 'bold 14px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(int.timer + 's', x, y);
        });

        // 4. Draw vehicles
        vehicles.forEach(vehicle => drawVehicle(ctx, vehicle));

    }, [intersections, vehicles]); // Re-draw whenever intersections or vehicles change
    
    return (
        <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            className="w-full rounded-xl border-2 border-blue-400 border-opacity-30 shadow-2xl"
        />
    );
}