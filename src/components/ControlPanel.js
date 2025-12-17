// src/components/ControlPanel.js
import React from 'react';
import { Play, Pause, RotateCcw, BoxSelect, Gauge, Timer } from 'lucide-react';

export default function ControlPanel({ start, stop, reset, isRunning, totalSimTime, toggleComparison }) {
    
    const ControlIcon = isRunning ? Pause : Play; 
    const startPauseColor = isRunning ? '#ef4444' : '#10b981';

    return (
        <div className="panel">
            <h3>Controls</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                
                <button
                    onClick={isRunning ? stop : start}
                    style={{
                        background: startPauseColor,
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                    }}
                >
                    <ControlIcon size={18} /> {isRunning ? 'Pause' : 'Start'}
                </button>
                
                <button
                    onClick={reset}
                    style={{
                        background: '#3b82f6', 
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                    }}
                >
                    <RotateCcw size={18} /> Reset
                </button>
                
                <button
                    onClick={toggleComparison} 
                    style={{
                        background: '#f97316', 
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                    }}
                >
                    <BoxSelect size={18} /> Compare All
                </button>
            </div>
            
            <div style={{ marginTop: '24px', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '16px' }}>
                <div style={{ marginBottom: '16px' }}>
                    <div style={{ color: '#9ca3af', fontSize: '0.875rem', marginBottom: '4px' }}>
                        Simulation Speed
                    </div>
                    <div style={{ 
                        fontSize: '1.25rem', 
                        fontWeight: 'bold', 
                        color: '#a78bfa',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                        <Gauge size={16} /> 1.0x 
                    </div>
                </div>
                
                <div>
                    <div style={{ color: '#9ca3af', fontSize: '0.875rem', marginBottom: '4px' }}>
                        Total Simulation Time
                    </div>
                    <div style={{ 
                        fontSize: '1.25rem', 
                        fontWeight: 'bold', 
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                         <Timer size={16} /> {totalSimTime}s
                    </div>
                </div>
            </div>
        </div>
    );
}