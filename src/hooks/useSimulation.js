// src/hooks/useSimulation.js
import { useState, useRef, useCallback, useEffect } from 'react';
import { createCars, updateCarPosition, calculateMetrics } from '../utils/simulation';
import { useTrafficData } from './useTrafficData'; // External hook for backend communication

export function useSimulation() {
    const { fetchFromBackend } = useTrafficData();
    const [cars, setCars] = useState(() => createCars());
    const [algorithm, setAlgorithm] = useState('fuzzy');
    const [metrics, setMetrics] = useState({ avgSpeed: '0.00', congestion: 0 });
    const [isRunning, setIsRunning] = useState(false);
    const [history, setHistory] = useState([]);
    const [showComparison, setShowComparison] = useState(false); 

    const [intersections, setIntersections] = useState([
        { id: 1, timer: 30, queue: 8, isGreen: true },
        { id: 2, timer: 25, queue: 12, isGreen: false },
        { id: 3, timer: 20, queue: 6, isGreen: false },
        { id: 4, timer: 35, queue: 10, isGreen: false }
    ]);

    const timer = useRef(null);
    const totalSimTime = useRef(0); 

    const step = useCallback(async () => {
        const traffic = cars.length;
        let factor = await fetchFromBackend(algorithm, traffic);
        if (factor === null) {
            factor = 1.0; 
        }
        
        setCars(prevCars => prevCars.map(c => updateCarPosition(c, factor)));

        // Simple signal update logic
        setIntersections(prev => prev.map(signal => {
            let newTimer = signal.timer - 1;
            let newQueue = signal.queue + Math.floor(Math.random() * 3) - 1;
            newQueue = Math.max(0, Math.min(20, newQueue));
            
            if (newTimer <= 0) {
                return {
                    ...signal,
                    timer: 20 + Math.floor(Math.random() * 20),
                    isGreen: !signal.isGreen,
                    queue: newQueue
                };
            }
            
            return { ...signal, timer: newTimer, queue: newQueue };
        }));

        const newMetrics = calculateMetrics(cars);
        setMetrics(newMetrics);
        totalSimTime.current += 0.1; // 0.1s step for 100ms interval
    }, [cars, algorithm, fetchFromBackend]);

    useEffect(() => {
        if (!isRunning) {
            if (timer.current) clearInterval(timer.current);
            return;
        }
        
        const intervalId = setInterval(() => {
            step();
        }, 100); // 100ms interval for stable speed

        timer.current = intervalId;
        return () => {
            if (timer.current) clearInterval(timer.current);
        };
    }, [isRunning, step]);

    const start = useCallback(() => {
        setIsRunning(true);
        setShowComparison(false); 
    }, []);

    const stop = useCallback(() => {
        setIsRunning(false);
    }, []);
    
    const toggleComparison = useCallback(() => {
        setIsRunning(false); 
        setShowComparison(prev => !prev);
    }, []);

    const reset = useCallback(() => {
        if (totalSimTime.current > 0) {
            setHistory(prevHistory => [
                ...prevHistory,
                {
                    algorithm: algorithm,
                    avgSpeed: metrics.avgSpeed,
                    congestion: metrics.congestion,
                    simTime: totalSimTime.current.toFixed(1) + 's'
                }
            ]);
        }
        totalSimTime.current = 0;
        
        setIsRunning(false);
        setCars(createCars());
        setMetrics({ avgSpeed: '0.00', congestion: 0 });
        setIntersections([
            { id: 1, timer: 30, queue: 8, isGreen: true },
            { id: 2, timer: 25, queue: 12, isGreen: false },
            { id: 3, timer: 20, queue: 6, isGreen: false },
            { id: 4, timer: 35, queue: 10, isGreen: false }
        ]);
    }, [algorithm, metrics]);

    return {
        cars,
        intersections,
        start,
        stop,
        reset,
        algorithm,
        setAlgorithm,
        metrics,
        isRunning,
        history,
        totalSimTime: totalSimTime.current.toFixed(1),
        showComparison,
        toggleComparison
    };
}