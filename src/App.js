// src/App.js
import React from 'react';
import { useSimulation } from './hooks/useSimulation';
import AlgorithmSelector from './components/AlgorithmSelector';
import ControlPanel from './components/ControlPanel';
import MetricsPanel from './components/MetricsPanel';
import TrafficCanvas from './components/TrafficCanvas';
import SignalStatusPanel from './components/SignalStatusPanel';
import ComparisonTable from './components/ComparisonTable'; 
import { Zap, Activity } from 'lucide-react';

export default function App() {
    const { 
        intersections, 
        cars, 
        start, 
        stop, 
        reset, 
        algorithm, 
        setAlgorithm, 
        metrics, 
        isRunning,
        history,
        totalSimTime,
        showComparison,
        toggleComparison
    } = useSimulation();

    // Content for the right-hand side (Main Area)
    const MainContent = (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* 1. Live Traffic Simulation Panel */}
            <div className="panel" style={{ padding: '0px' }}>
                <div style={{ padding: '24px 24px 0 24px' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Activity size={20} /> Live Traffic Simulation
                    </h3>
                </div>
                {/* Traffic Canvas Component (Highly detailed rendering) */}
                <TrafficCanvas cars={cars} intersections={intersections} />
                
                <div style={{ 
                    padding: '16px 24px', 
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)' 
                }}>
                    <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>
                        Legend: <span style={{ color: '#ef4444' }}>Red = Stop</span> | <span style={{ color: '#10b981' }}>Green = Go</span> | Box = Queue Length
                    </p>
                </div>
            </div>

            {/* 2. Traffic Signal Status Panel */}
            <SignalStatusPanel intersections={intersections} />
        </div>
    );
    
    // Content for the comparison table view
    const ComparisonContent = (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <ComparisonTable history={history} />
        </div>
    );

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(to bottom right, #000428, #004e92)', 
            padding: '32px',
            color: 'white'
        }}>
            <div style={{ 
                maxWidth: '1600px', 
                margin: '0 auto', 
                padding: '16px',
                background: 'rgba(0, 0, 0, 0.2)',
                borderRadius: '20px'
            }}>
                {/* Header/Title Bar */}
                <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center' }}>
                    <Zap size={30} color="#ffeb3b" style={{ marginRight: '12px' }} />
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                        Smart City Traffic AI
                    </h1>
                </div>

                {/* Main Grid: Sidebar (300px) and Content (1fr) */}
                <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '24px' }}>
                    
                    {/* --- LEFT SIDEBAR --- */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        
                        <AlgorithmSelector 
                            algorithm={algorithm} 
                            setAlgorithm={setAlgorithm} 
                        />
                        
                        <ControlPanel 
                            start={start} 
                            stop={stop} 
                            reset={reset} 
                            isRunning={isRunning} 
                            totalSimTime={totalSimTime}
                            toggleComparison={toggleComparison}
                        />
                        
                        <MetricsPanel metrics={metrics} />

                    </div>

                    {/* --- RIGHT CONTENT AREA: Conditionally renders simulation or comparison --- */}
                    {showComparison ? ComparisonContent : MainContent}
                </div>

                {/* Footer */}
                <div style={{ 
                    marginTop: '32px', 
                    textAlign: 'center', 
                    color: '#9ca3af', 
                    fontSize: '0.875rem' 
                }}>
                    <p>Smart City Traffic AI - Artificial Intelligence Project Fall 2025</p>
                    <p style={{ marginTop: '4px' }}>
                        Built with React.js | Powered by Ali Hassan Durrani - Aleena Mazhar
                    </p>
                </div>
            </div>
        </div>
    );
}