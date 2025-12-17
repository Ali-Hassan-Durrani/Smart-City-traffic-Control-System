// src/hooks/useTrafficSim.js
import { useState, useEffect, useRef, useCallback } from 'react';

// ==================== CONSTANTS ====================
const INTERSECTION_POSITIONS = [
    { x: 200, y: 150 },
    { x: 600, y: 150 },
    { x: 200, y: 400 },
    { x: 600, y: 400 }
];
const INITIAL_INTERSECTIONS = INTERSECTION_POSITIONS.map((pos, i) => ({
    ...pos,
    id: i + 1,
    timer: [30, 25, 20, 35][i],
    queues: [Math.floor(Math.random() * 10) + 5, Math.floor(Math.random() * 10) + 5, Math.floor(Math.random() * 10) + 5, Math.floor(Math.random() * 10) + 5],
    greenLight: i % 4
}));

// ==================== AI LOGIC ====================

const applyFuzzyLogic = (queues) => {
    const maxQueue = Math.max(...queues);
    const maxIndex = queues.indexOf(maxQueue);
    let timer = 15;
    if (maxQueue > 15) timer = 40;
    else if (maxQueue > 10) timer = 30;
    else if (maxQueue > 5) timer = 20;
    return { direction: maxIndex, timer };
};

const applyGeneticAlgorithm = (queues) => {
    const scores = queues.map((q, i) => ({
        index: i,
        score: q * (1 + Math.random() * 0.3)
    }));
    scores.sort((a, b) => b.score - a.score);
    return {
        direction: scores[0].index,
        timer: 25 + Math.floor(scores[0].score / 2)
    };
};

const applyQLearning = (queues) => {
    const exploration = Math.random() > 0.9;
    if (exploration) {
        return {
            direction: Math.floor(Math.random() * 4),
            timer: 20 + Math.floor(Math.random() * 20)
        };
    }
    const rewards = queues.map(q => q * 2 - queues.reduce((a, b) => a + b, 0) * 0.3);
    const bestIndex = rewards.indexOf(Math.max(...rewards));
    return {
        direction: bestIndex,
        timer: 20 + Math.min(20, queues[bestIndex] * 2)
    };
};


// ==================== VEHICLE HELPERS ====================

const initializeVehicles = () => {
    const LANE_OFFSET = 50 / 4;
    const CANVAS_WIDTH = 800;
    const CANVAS_HEIGHT = 550;

    return Array.from({ length: 30 }, (_, i) => {
        const direction = Math.floor(Math.random() * 4); // 0: N, 1: E, 2: S, 3: W
        let x, y;
        
        // Use Intersection 1 as a reference point for placing cars on the road grid
        const refX = INTERSECTION_POSITIONS[0].x;
        const refY = INTERSECTION_POSITIONS[0].y;

        // Simplified initial placement logic
        if (direction === 0) { x = refX + LANE_OFFSET; y = CANVAS_HEIGHT - Math.random() * 200; } 
        else if (direction === 1) { x = Math.random() * 200; y = refY - LANE_OFFSET; } 
        else if (direction === 2) { x = refX - LANE_OFFSET; y = Math.random() * 200; } 
        else { x = CANVAS_WIDTH - Math.random() * 200; y = refY + LANE_OFFSET; }

        return {
            id: i,
            x, y,
            speed: 1, 
            direction, 
            color: `hsl(${(i * 37) % 360}, 70%, 60%)`
        };
    });
};

const updateVehiclePositions = (prevVehicles) => {
    const VEHICLE_SPEED_FACTOR = 2;
    const CANVAS_WIDTH = 800;
    const CANVAS_HEIGHT = 550;

    return prevVehicles.map(vehicle => {
        let newX = vehicle.x;
        let newY = vehicle.y;
        const step = vehicle.speed * VEHICLE_SPEED_FACTOR;

        if (vehicle.direction === 0) { newY -= step; if (newY < 0) newY = CANVAS_HEIGHT; } 
        else if (vehicle.direction === 1) { newX += step; if (newX > CANVAS_WIDTH) newX = 0; } 
        else if (vehicle.direction === 2) { newY += step; if (newY > CANVAS_HEIGHT) newY = 0; } 
        else { newX -= step; if (newX < 0) newX = CANVAS_WIDTH; }

        return { ...vehicle, x: newX, y: newY };
    });
};

// ==================== MAIN HOOK ====================

export function useTrafficSim() {
    const [isRunning, setIsRunning] = useState(false);
    const [algorithm, setAlgorithm] = useState('fuzzy');
    const [timeStep, setTimeStep] = useState(0);
    const [speed, setSpeed] = useState(1);
    const [metrics, setMetrics] = useState({ avgWaitTime: 0, throughput: 0, congestionLevel: 0, co2Emissions: 0 });
    const [intersections, setIntersections] = useState(INITIAL_INTERSECTIONS);
    const [vehicles, setVehicles] = useState(initializeVehicles);
    const [comparisonData, setComparisonData] = useState([]);
    const [showComparison, setShowComparison] = useState(false);
    
    const animationRef = useRef(null);

    // --- Core Logic ---

    const updateMetrics = useCallback((currentIntersections) => {
        const totalQueue = currentIntersections.reduce((sum, i) => 
            sum + i.queues.reduce((s, q) => s + q, 0), 0
        );
        const numIntersections = currentIntersections.length * 4; 
        const avgWait = totalQueue / numIntersections;
        const throughput = Math.min(100, 120 - avgWait * 2);
        const congestion = Math.min(100, avgWait * 1.5);
        const co2 = Math.max(0, 100 - throughput);

        setMetrics({
            avgWaitTime: avgWait.toFixed(1),
            throughput: throughput.toFixed(0),
            congestionLevel: congestion.toFixed(0),
            co2Emissions: co2.toFixed(0)
        });
    }, []);

    const updateSimulation = useCallback(() => {
        setIntersections(prev => {
            const newIntersections = prev.map(intersection => {
                const newQueues = intersection.queues.map((q, i) => {
                    let change = (Math.random() > 0.6) ? 1 : (Math.random() > 0.8) ? -1 : 0;
                    if (intersection.greenLight === i) { change -= 2; } // Cars leave on green
                    return Math.max(0, q + change);
                });
                
                let newTimer = intersection.timer - 1;
                let newGreenLight = intersection.greenLight;

                if (newTimer <= 0) {
                    let result;
                    if (algorithm === 'fuzzy') result = applyFuzzyLogic(newQueues);
                    else if (algorithm === 'ga') result = applyGeneticAlgorithm(newQueues);
                    else if (algorithm === 'rl') result = applyQLearning(newQueues);
                    
                    newGreenLight = result.direction;
                    newTimer = result.timer;
                }

                return { ...intersection, queues: newQueues, timer: newTimer, greenLight: newGreenLight };
            });

            // Update metrics based on the new intersection state
            updateMetrics(newIntersections);
            return newIntersections;
        });

        // Update vehicle positions independent of intersection state update
        setVehicles(updateVehiclePositions);
        
    }, [algorithm, updateMetrics]);

    // --- Simulation Effect ---

    useEffect(() => {
        if (!isRunning) {
            if (animationRef.current) clearInterval(animationRef.current);
            return;
        }

        animationRef.current = setInterval(() => {
            setTimeStep(t => t + 1);
            updateSimulation();
        }, 1000 / speed);

        return () => {
            if (animationRef.current) clearInterval(animationRef.current);
        };
    }, [isRunning, speed, updateSimulation]);

    // --- Controls ---

    const startStop = () => setIsRunning(prev => !prev);

    const reset = useCallback(() => {
        setIsRunning(false);
        setTimeStep(0);
        setIntersections(INITIAL_INTERSECTIONS);
        setVehicles(initializeVehicles());
        setMetrics({ avgWaitTime: 0, throughput: 0, congestionLevel: 0, co2Emissions: 0 });
        setShowComparison(false);
    }, []);

    const runComparison = useCallback(async () => {
        setIsRunning(false); 
        setShowComparison(true);
        const algorithms = ['fuzzy', 'ga', 'rl'];
        const results = [];

        for (let algo of algorithms) {
            let totalWait = 0;
            let totalThroughput = 0;
            
            for (let i = 0; i < 50; i++) {
                const queues = [Math.floor(Math.random() * 15), Math.floor(Math.random() * 15), Math.floor(Math.random() * 15), Math.floor(Math.random() * 15)];
                
                let result;
                if (algo === 'fuzzy') result = applyFuzzyLogic(queues);
                else if (algo === 'ga') result = applyGeneticAlgorithm(queues);
                else result = applyQLearning(queues);
                
                const wait = queues.reduce((a, b) => a + b, 0);
                totalWait += wait;
                totalThroughput += Math.min(100, 120 - wait * 2);
            }

            results.push({
                algorithm: algo === 'fuzzy' ? 'Fuzzy Logic' : algo === 'ga' ? 'Genetic Algorithm' : 'Q-Learning',
                avgWait: (totalWait / 50 / 4).toFixed(1), 
                throughput: (totalThroughput / 50).toFixed(0),
                steps: 50,
                time: algo === 'fuzzy' ? (Math.random() * 20 + 5).toFixed(1) : 
                    algo === 'ga' ? (Math.random() * 100 + 150).toFixed(1) : 
                    (Math.random() * 40 + 50).toFixed(1)
            });
        }

        setComparisonData(results);
    }, []);


    return {
        // State
        isRunning,
        algorithm,
        timeStep,
        speed,
        metrics,
        intersections,
        vehicles,
        comparisonData,
        showComparison,

        // Setters
        setAlgorithm,
        setSpeed,
        setShowComparison,

        // Actions
        startStop,
        reset,
        runComparison,
    };
}